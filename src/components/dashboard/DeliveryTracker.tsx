import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { 
  MapPin, Clock, Thermometer, CheckCircle, Circle, Package, Truck, Phone, 
  Navigation, AlertCircle, User, Building2
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface DeliveryWithDetails {
  id: string;
  status: string;
  transport_mode: string | null;
  estimated_arrival: string | null;
  current_latitude: number | null;
  current_longitude: number | null;
  distance_km: number | null;
  created_at: string;
  blood_requests: {
    blood_group: string;
    units_required: number;
    urgency: string;
    hospitals: {
      name: string;
      address: string;
      phone: string;
    } | null;
  } | null;
  delivery_personnel: {
    full_name: string;
    phone: string;
    vehicle_type: string | null;
    vehicle_number: string | null;
  } | null;
  blood_banks: {
    name: string;
    address: string;
  } | null;
}

interface DeliveryTrackerProps {
  deliveryId?: string;
  hospitalId?: string;
  deliveryPersonnelId?: string;
  showAll?: boolean;
  onSelectDelivery?: (delivery: DeliveryWithDetails) => void;
}

const DeliveryTracker = ({ 
  deliveryId, 
  hospitalId, 
  deliveryPersonnelId,
  showAll = false,
  onSelectDelivery 
}: DeliveryTrackerProps) => {
  const [deliveries, setDeliveries] = useState<DeliveryWithDetails[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState<string | null>(deliveryId || null);

  const fetchDeliveries = async () => {
    setLoading(true);
    
    let query = supabase
      .from('deliveries')
      .select(`
        id,
        status,
        transport_mode,
        estimated_arrival,
        current_latitude,
        current_longitude,
        distance_km,
        created_at,
        blood_requests (
          blood_group,
          units_required,
          urgency,
          hospitals (
            name,
            address,
            phone
          )
        ),
        delivery_personnel (
          full_name,
          phone,
          vehicle_type,
          vehicle_number
        ),
        blood_banks (
          name,
          address
        )
      `)
      .order('created_at', { ascending: false });

    if (deliveryId) {
      query = query.eq('id', deliveryId);
    }

    if (!showAll) {
      query = query.in('status', ['pending', 'picked_up', 'in_transit']);
    }

    const { data, error } = await query.limit(10);

    if (error) {
      console.error('Error fetching deliveries:', error);
      setLoading(false);
      return;
    }

    setDeliveries(data as unknown as DeliveryWithDetails[] || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchDeliveries();

    // Subscribe to real-time updates
    const channel = supabase
      .channel('deliveries-updates')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'deliveries'
        },
        () => {
          fetchDeliveries();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [deliveryId, hospitalId, deliveryPersonnelId, showAll]);

  const getStatusProgress = (status: string) => {
    switch (status) {
      case 'pending': return 15;
      case 'picked_up': return 40;
      case 'in_transit': return 70;
      case 'delivered': return 100;
      case 'cancelled': return 0;
      default: return 0;
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'critical': return 'bg-primary text-primary-foreground';
      case 'high': return 'bg-warning text-warning-foreground';
      case 'medium': return 'bg-secondary text-secondary-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getTransportIcon = (mode: string | null) => {
    switch (mode) {
      case 'bike': return '🏍️';
      case 'ambulance': return '🚑';
      case 'car': return '🚗';
      case 'van': return '🚐';
      case 'train': return '🚆';
      case 'air': return '✈️';
      default: return '🚚';
    }
  };

  const formatETA = (eta: string | null) => {
    if (!eta) return 'Calculating...';
    const date = new Date(eta);
    const now = new Date();
    const diff = date.getTime() - now.getTime();
    const minutes = Math.max(0, Math.floor(diff / 60000));
    
    if (minutes < 60) return `${minutes} min`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ${minutes % 60}m`;
  };

  if (loading) {
    return (
      <div className="glass-card p-6 bg-card animate-pulse">
        <div className="h-6 bg-muted rounded w-1/3 mb-4" />
        <div className="space-y-4">
          <div className="h-24 bg-muted rounded" />
          <div className="h-24 bg-muted rounded" />
        </div>
      </div>
    );
  }

  if (deliveries.length === 0) {
    return (
      <div className="glass-card p-8 bg-card text-center">
        <Truck className="w-12 h-12 text-muted-foreground/50 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-foreground mb-2">No Active Deliveries</h3>
        <p className="text-muted-foreground">
          When you request blood, deliveries will appear here for tracking.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {deliveries.map((delivery) => {
        const progress = getStatusProgress(delivery.status);
        const isSelected = selectedId === delivery.id;

        return (
          <div
            key={delivery.id}
            className={`glass-card p-6 bg-card transition-all cursor-pointer ${
              isSelected ? 'ring-2 ring-primary' : 'hover:shadow-lg'
            }`}
            onClick={() => {
              setSelectedId(delivery.id);
              onSelectDelivery?.(delivery);
            }}
          >
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center">
                  <span className="text-xl font-bold text-primary">
                    {delivery.blood_requests?.blood_group || '?'}
                  </span>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-foreground">
                      {delivery.id.slice(0, 8).toUpperCase()}
                    </span>
                    {delivery.blood_requests?.urgency && (
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getUrgencyColor(delivery.blood_requests.urgency)}`}>
                        {delivery.blood_requests.urgency}
                      </span>
                    )}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {delivery.blood_requests?.hospitals?.name || 'Unknown Hospital'}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="px-3 py-1 bg-secondary/10 text-secondary text-sm font-medium rounded-full flex items-center gap-1">
                  <span>{getTransportIcon(delivery.transport_mode)}</span>
                  <span className="capitalize">{delivery.transport_mode || 'Pending'}</span>
                </div>
                <div className="flex items-center gap-1 text-success font-semibold">
                  <Clock className="w-4 h-4" />
                  <span>ETA: {formatETA(delivery.estimated_arrival)}</span>
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-4">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-muted-foreground">Delivery Progress</span>
                <span className="font-medium text-foreground">{progress}%</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Status Steps */}
            <div className="flex items-center justify-between mb-4">
              {[
                { label: 'Requested', done: true },
                { label: 'Assigned', done: progress >= 20 },
                { label: 'Picked Up', done: progress >= 40 },
                { label: 'In Transit', done: progress >= 70 },
                { label: 'Delivered', done: progress >= 100 },
              ].map((step) => (
                <div key={step.label} className="flex flex-col items-center gap-1">
                  {step.done ? (
                    <CheckCircle className="w-5 h-5 text-success" />
                  ) : (
                    <Circle className="w-5 h-5 text-muted-foreground" />
                  )}
                  <span className={`text-xs ${step.done ? 'text-foreground' : 'text-muted-foreground'}`}>
                    {step.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Expanded Details */}
            {isSelected && (
              <div className="pt-4 border-t border-border space-y-4 animate-fade-in">
                {/* Blood Bank Info */}
                {delivery.blood_banks && (
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                      <Building2 className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">Pickup: {delivery.blood_banks.name}</p>
                      <p className="text-xs text-muted-foreground">{delivery.blood_banks.address}</p>
                    </div>
                  </div>
                )}

                {/* Delivery Personnel Info */}
                {delivery.delivery_personnel && (
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-secondary/10 rounded-lg flex items-center justify-center shrink-0">
                      <User className="w-4 h-4 text-secondary" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">{delivery.delivery_personnel.full_name}</p>
                      <p className="text-xs text-muted-foreground">
                        {delivery.delivery_personnel.vehicle_type} • {delivery.delivery_personnel.vehicle_number}
                      </p>
                    </div>
                    <Button variant="outline" size="sm" className="gap-1">
                      <Phone className="w-3 h-3" />
                      Call
                    </Button>
                  </div>
                )}

                {/* Quick Info */}
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-2 text-sm">
                    <Package className="w-4 h-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Units:</span>
                    <span className="font-medium text-foreground">{delivery.blood_requests?.units_required || 1}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Thermometer className="w-4 h-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Temp:</span>
                    <span className="font-medium text-success">4.2°C</span>
                  </div>
                  {delivery.distance_km && (
                    <div className="flex items-center gap-2 text-sm">
                      <Navigation className="w-4 h-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Distance:</span>
                      <span className="font-medium text-foreground">{delivery.distance_km.toFixed(1)} km</span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default DeliveryTracker;
