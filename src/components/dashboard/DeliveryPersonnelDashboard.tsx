import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import { 
  MapPin, Navigation, Clock, Package, Phone, Building2, 
  CheckCircle, Play, Pause, RefreshCw, Thermometer
} from "lucide-react";
import LiveMap from "./LiveMap";

interface AssignedDelivery {
  id: string;
  status: string;
  transport_mode: string | null;
  estimated_arrival: string | null;
  pickup_latitude: number | null;
  pickup_longitude: number | null;
  destination_latitude: number | null;
  destination_longitude: number | null;
  blood_requests: {
    blood_group: string;
    units_required: number;
    urgency: string;
    hospitals: {
      name: string;
      address: string;
      phone: string;
      city: string;
    } | null;
  } | null;
  blood_banks: {
    name: string;
    address: string;
    city: string;
    phone: string;
  } | null;
}

const DeliveryPersonnelDashboard = () => {
  const { user, deliveryPersonnelId } = useAuth();
  const [deliveries, setDeliveries] = useState<AssignedDelivery[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentLocation, setCurrentLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [isTracking, setIsTracking] = useState(false);
  const [selectedDelivery, setSelectedDelivery] = useState<AssignedDelivery | null>(null);

  const fetchAssignedDeliveries = async () => {
    if (!deliveryPersonnelId) return;

    setLoading(true);
    const { data, error } = await supabase
      .from('deliveries')
      .select(`
        id,
        status,
        transport_mode,
        estimated_arrival,
        pickup_latitude,
        pickup_longitude,
        destination_latitude,
        destination_longitude,
        blood_requests (
          blood_group,
          units_required,
          urgency,
          hospitals (
            name,
            address,
            phone,
            city
          )
        ),
        blood_banks (
          name,
          address,
          city,
          phone
        )
      `)
      .eq('delivery_personnel_id', deliveryPersonnelId)
      .in('status', ['pending', 'picked_up', 'in_transit'])
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching deliveries:', error);
    } else {
      setDeliveries(data as unknown as AssignedDelivery[] || []);
      if (data && data.length > 0 && !selectedDelivery) {
        setSelectedDelivery(data[0] as unknown as AssignedDelivery);
      }
    }
    setLoading(false);
  };

  const updateDeliveryStatus = async (deliveryId: string, newStatus: string) => {
    const updateData: Record<string, unknown> = { status: newStatus };
    
    if (newStatus === 'picked_up') {
      updateData.actual_pickup_time = new Date().toISOString();
    } else if (newStatus === 'delivered') {
      updateData.actual_delivery_time = new Date().toISOString();
    }

    const { error } = await supabase
      .from('deliveries')
      .update(updateData)
      .eq('id', deliveryId);

    if (error) {
      toast({
        variant: "destructive",
        title: "Update failed",
        description: error.message
      });
      return;
    }

    // Also update the blood request status
    const delivery = deliveries.find(d => d.id === deliveryId);
    if (delivery) {
      const requestStatus = newStatus === 'delivered' ? 'delivered' : 
                           newStatus === 'in_transit' ? 'in_transit' :
                           newStatus === 'picked_up' ? 'picked_up' : 'assigned';
      
      await supabase
        .from('blood_requests')
        .update({ status: requestStatus })
        .eq('id', delivery.blood_requests?.blood_group ? deliveryId : null);
    }

    toast({
      title: "Status updated",
      description: `Delivery marked as ${newStatus.replace('_', ' ')}`
    });

    fetchAssignedDeliveries();
  };

  const startLocationTracking = () => {
    if (!navigator.geolocation) {
      toast({
        variant: "destructive",
        title: "Geolocation not supported",
        description: "Your browser doesn't support location tracking"
      });
      return;
    }

    setIsTracking(true);
    
    const watchId = navigator.geolocation.watchPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        setCurrentLocation({ lat: latitude, lng: longitude });

        // Update delivery personnel location
        if (deliveryPersonnelId) {
          await supabase
            .from('delivery_personnel')
            .update({
              current_latitude: latitude,
              current_longitude: longitude,
              last_location_update: new Date().toISOString()
            })
            .eq('id', deliveryPersonnelId);
        }

        // Update current delivery location
        if (selectedDelivery) {
          await supabase
            .from('deliveries')
            .update({
              current_latitude: latitude,
              current_longitude: longitude
            })
            .eq('id', selectedDelivery.id);

          // Insert tracking record
          await supabase
            .from('delivery_tracking')
            .insert({
              delivery_id: selectedDelivery.id,
              latitude,
              longitude,
              speed: position.coords.speed,
              heading: position.coords.heading
            });
        }
      },
      (error) => {
        console.error('Location error:', error);
        toast({
          variant: "destructive",
          title: "Location error",
          description: "Unable to get your location"
        });
        setIsTracking(false);
      },
      {
        enableHighAccuracy: true,
        maximumAge: 10000,
        timeout: 5000
      }
    );

    return () => navigator.geolocation.clearWatch(watchId);
  };

  const stopLocationTracking = () => {
    setIsTracking(false);
  };

  useEffect(() => {
    fetchAssignedDeliveries();

    // Subscribe to updates
    const channel = supabase
      .channel('delivery-updates')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'deliveries'
        },
        () => {
          fetchAssignedDeliveries();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [deliveryPersonnelId]);

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'critical': return 'bg-primary text-primary-foreground';
      case 'high': return 'bg-warning text-warning-foreground';
      case 'medium': return 'bg-secondary text-secondary-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getNextAction = (status: string) => {
    switch (status) {
      case 'pending': return { label: 'Mark Picked Up', nextStatus: 'picked_up' };
      case 'picked_up': return { label: 'Start Delivery', nextStatus: 'in_transit' };
      case 'in_transit': return { label: 'Mark Delivered', nextStatus: 'delivered' };
      default: return null;
    }
  };

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-64 bg-muted rounded-xl" />
        <div className="h-48 bg-muted rounded-xl" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Location Tracking Control */}
      <div className="glass-card p-4 bg-card flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
            isTracking ? 'bg-success/10' : 'bg-muted'
          }`}>
            <Navigation className={`w-5 h-5 ${isTracking ? 'text-success' : 'text-muted-foreground'}`} />
          </div>
          <div>
            <p className="font-medium text-foreground">Location Tracking</p>
            <p className="text-sm text-muted-foreground">
              {isTracking ? 'Active - Sharing location' : 'Inactive - Start to share location'}
            </p>
          </div>
        </div>
        <Button
          variant={isTracking ? "outline" : "default"}
          size="sm"
          onClick={isTracking ? stopLocationTracking : startLocationTracking}
          className="gap-2"
        >
          {isTracking ? (
            <>
              <Pause className="w-4 h-4" />
              Stop
            </>
          ) : (
            <>
              <Play className="w-4 h-4" />
              Start
            </>
          )}
        </Button>
      </div>

      {/* Map */}
      <LiveMap
        deliveries={deliveries.map(d => ({
          id: d.id,
          current_latitude: currentLocation?.lat || d.pickup_latitude,
          current_longitude: currentLocation?.lng || d.pickup_longitude,
          destination_latitude: d.destination_latitude,
          destination_longitude: d.destination_longitude,
          status: d.status,
          transport_mode: d.transport_mode
        }))}
        selectedDeliveryId={selectedDelivery?.id}
        onSelectDelivery={(id) => {
          const delivery = deliveries.find(d => d.id === id);
          if (delivery) setSelectedDelivery(delivery);
        }}
        showUserLocation
        userLocation={currentLocation}
        className="h-64"
      />

      {/* Assigned Deliveries */}
      {deliveries.length === 0 ? (
        <div className="glass-card p-8 bg-card text-center">
          <Package className="w-12 h-12 text-muted-foreground/50 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">No Active Deliveries</h3>
          <p className="text-muted-foreground">
            New delivery assignments will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-foreground">Assigned Deliveries ({deliveries.length})</h3>
            <Button variant="ghost" size="sm" onClick={fetchAssignedDeliveries} className="gap-2">
              <RefreshCw className="w-4 h-4" />
              Refresh
            </Button>
          </div>

          {deliveries.map((delivery) => {
            const action = getNextAction(delivery.status);
            
            return (
              <div
                key={delivery.id}
                className={`glass-card p-5 bg-card transition-all cursor-pointer ${
                  selectedDelivery?.id === delivery.id ? 'ring-2 ring-primary' : ''
                }`}
                onClick={() => setSelectedDelivery(delivery)}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                      <span className="text-lg font-bold text-primary">
                        {delivery.blood_requests?.blood_group}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">
                        {delivery.blood_requests?.units_required} Unit(s)
                      </p>
                      <p className={`text-xs px-2 py-0.5 rounded-full inline-block ${
                        getUrgencyColor(delivery.blood_requests?.urgency || '')
                      }`}>
                        {delivery.blood_requests?.urgency?.toUpperCase()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Thermometer className="w-4 h-4 text-success" />
                    <span className="text-success">4.2°C</span>
                  </div>
                </div>

                {/* Pickup Info */}
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-8 h-8 bg-secondary/10 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                    <Building2 className="w-4 h-4 text-secondary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-muted-foreground">PICKUP</p>
                    <p className="text-sm font-medium text-foreground">{delivery.blood_banks?.name}</p>
                    <p className="text-xs text-muted-foreground">{delivery.blood_banks?.address}, {delivery.blood_banks?.city}</p>
                    {delivery.blood_banks?.phone && (
                      <a href={`tel:${delivery.blood_banks.phone}`} className="text-xs text-secondary hover:underline flex items-center gap-1 mt-1">
                        <Phone className="w-3 h-3" /> {delivery.blood_banks.phone}
                      </a>
                    )}
                  </div>
                </div>

                {/* Destination Info */}
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-muted-foreground">DELIVER TO</p>
                    <p className="text-sm font-medium text-foreground">{delivery.blood_requests?.hospitals?.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {delivery.blood_requests?.hospitals?.address}, {delivery.blood_requests?.hospitals?.city}
                    </p>
                    {delivery.blood_requests?.hospitals?.phone && (
                      <a href={`tel:${delivery.blood_requests.hospitals.phone}`} className="text-xs text-secondary hover:underline flex items-center gap-1 mt-1">
                        <Phone className="w-3 h-3" /> {delivery.blood_requests.hospitals.phone}
                      </a>
                    )}
                  </div>
                </div>

                {/* Action Button */}
                {action && (
                  <Button
                    variant={delivery.status === 'in_transit' ? 'emergency' : 'default'}
                    className="w-full gap-2"
                    onClick={(e) => {
                      e.stopPropagation();
                      updateDeliveryStatus(delivery.id, action.nextStatus);
                    }}
                  >
                    <CheckCircle className="w-4 h-4" />
                    {action.label}
                  </Button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default DeliveryPersonnelDashboard;
