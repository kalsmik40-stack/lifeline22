import { useState, useEffect, useRef } from "react";
import { MapPin, Navigation, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";

interface Delivery {
  id: string;
  current_latitude: number | null;
  current_longitude: number | null;
  destination_latitude: number | null;
  destination_longitude: number | null;
  status: string;
  transport_mode: string | null;
}

interface LiveMapProps {
  deliveries?: Delivery[];
  selectedDeliveryId?: string | null;
  onSelectDelivery?: (id: string) => void;
  userLocation?: { lat: number; lng: number } | null;
  showUserLocation?: boolean;
  className?: string;
}

const LiveMap = ({
  deliveries = [],
  selectedDeliveryId,
  onSelectDelivery,
  userLocation,
  showUserLocation = false,
  className = ""
}: LiveMapProps) => {
  const [isLoading, setIsLoading] = useState(true);
  const [currentUserLocation, setCurrentUserLocation] = useState<{ lat: number; lng: number } | null>(userLocation || null);
  const mapRef = useRef<HTMLDivElement>(null);

  // Get user's current location
  useEffect(() => {
    if (showUserLocation && !userLocation) {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            setCurrentUserLocation({
              lat: position.coords.latitude,
              lng: position.coords.longitude
            });
          },
          (error) => {
            console.log("Geolocation error:", error);
            // Default to Mumbai
            setCurrentUserLocation({ lat: 19.0760, lng: 72.8777 });
          }
        );
      }
    }
    setIsLoading(false);
  }, [showUserLocation, userLocation]);

  // Subscribe to real-time location updates
  useEffect(() => {
    const channel = supabase
      .channel('delivery-tracking')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'delivery_tracking'
        },
        (payload) => {
          console.log('Location update:', payload);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const getTransportIcon = (mode: string | null) => {
    switch (mode) {
      case 'bike': return '🏍️';
      case 'ambulance': return '🚑';
      case 'car': return '🚗';
      case 'van': return '🚐';
      case 'train': return '🚆';
      case 'air': return '✈️';
      default: return '📍';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'in_transit': return 'bg-secondary';
      case 'picked_up': return 'bg-warning';
      case 'delivered': return 'bg-success';
      default: return 'bg-muted';
    }
  };

  if (isLoading) {
    return (
      <div className={`flex items-center justify-center bg-muted/50 rounded-xl ${className}`}>
        <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className={`relative bg-muted/30 rounded-xl overflow-hidden ${className}`}>
      {/* Map Visualization (Placeholder - would integrate with real map API) */}
      <div 
        ref={mapRef}
        className="w-full h-full min-h-[300px] relative bg-gradient-to-br from-secondary/5 via-muted/20 to-primary/5"
      >
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(to right, hsl(var(--border)) 1px, transparent 1px),
              linear-gradient(to bottom, hsl(var(--border)) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px'
          }}
        />

        {/* City Outline (Stylized) */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet">
          {/* Roads */}
          <path d="M0,150 L400,150" stroke="hsl(var(--border))" strokeWidth="3" strokeDasharray="10,5" opacity="0.5" />
          <path d="M200,0 L200,300" stroke="hsl(var(--border))" strokeWidth="3" strokeDasharray="10,5" opacity="0.5" />
          <path d="M50,50 L350,250" stroke="hsl(var(--border))" strokeWidth="2" strokeDasharray="5,5" opacity="0.3" />
          <path d="M350,50 L50,250" stroke="hsl(var(--border))" strokeWidth="2" strokeDasharray="5,5" opacity="0.3" />
        </svg>

        {/* Delivery Markers */}
        {deliveries.map((delivery, index) => {
          const isSelected = delivery.id === selectedDeliveryId;
          const xPos = delivery.current_latitude ? ((delivery.current_longitude || 72.8777) - 72.5) * 200 + 100 : 100 + index * 80;
          const yPos = delivery.current_latitude ? ((19.5 - (delivery.current_latitude || 19.0760)) * 200) + 50 : 80 + index * 40;
          
          return (
            <div
              key={delivery.id}
              className={`absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${
                isSelected ? 'scale-125 z-20' : 'z-10 hover:scale-110'
              }`}
              style={{ left: `${Math.min(Math.max(xPos, 40), 360)}px`, top: `${Math.min(Math.max(yPos, 40), 260)}px` }}
              onClick={() => onSelectDelivery?.(delivery.id)}
            >
              <div className={`relative ${isSelected ? 'animate-bounce' : ''}`}>
                {/* Ripple effect for active deliveries */}
                {delivery.status === 'in_transit' && (
                  <div className="absolute inset-0 -m-2">
                    <div className="absolute inset-0 bg-secondary/30 rounded-full animate-ping" />
                  </div>
                )}
                
                {/* Marker */}
                <div className={`w-10 h-10 rounded-full ${getStatusColor(delivery.status)} flex items-center justify-center shadow-lg border-2 border-background`}>
                  <span className="text-lg">{getTransportIcon(delivery.transport_mode)}</span>
                </div>
                
                {/* Label */}
                {isSelected && (
                  <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-card border border-border rounded-lg px-2 py-1 shadow-md whitespace-nowrap">
                    <p className="text-xs font-medium text-foreground">{delivery.id.slice(0, 8)}</p>
                    <p className="text-xs text-muted-foreground capitalize">{delivery.status.replace('_', ' ')}</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {/* Destination Markers */}
        {deliveries.map((delivery, index) => {
          if (!delivery.destination_latitude) return null;
          const xPos = ((delivery.destination_longitude || 72.9) - 72.5) * 200 + 100;
          const yPos = ((19.5 - (delivery.destination_latitude || 19.1)) * 200) + 50;
          
          return (
            <div
              key={`dest-${delivery.id}`}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 z-5"
              style={{ left: `${Math.min(Math.max(xPos, 40), 360)}px`, top: `${Math.min(Math.max(yPos, 40), 260)}px` }}
            >
              <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center border-2 border-primary border-dashed">
                <MapPin className="w-3 h-3 text-primary" />
              </div>
            </div>
          );
        })}

        {/* User Location */}
        {showUserLocation && currentUserLocation && (
          <div
            className="absolute transform -translate-x-1/2 -translate-y-1/2 z-30"
            style={{ 
              left: `${((currentUserLocation.lng - 72.5) * 200 + 100)}px`, 
              top: `${((19.5 - currentUserLocation.lat) * 200) + 50}px` 
            }}
          >
            <div className="relative">
              <div className="absolute inset-0 -m-4 bg-secondary/20 rounded-full animate-pulse" />
              <div className="w-4 h-4 bg-secondary rounded-full border-2 border-background shadow-lg" />
            </div>
          </div>
        )}

        {/* No deliveries message */}
        {deliveries.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <Navigation className="w-12 h-12 text-muted-foreground/50 mx-auto mb-3" />
              <p className="text-muted-foreground">No active deliveries</p>
              <p className="text-sm text-muted-foreground/70">Deliveries will appear here in real-time</p>
            </div>
          </div>
        )}
      </div>

      {/* Map Controls */}
      <div className="absolute bottom-4 right-4 flex flex-col gap-2">
        <Button size="icon" variant="secondary" className="shadow-lg">
          <span className="text-lg">+</span>
        </Button>
        <Button size="icon" variant="secondary" className="shadow-lg">
          <span className="text-lg">−</span>
        </Button>
        {showUserLocation && (
          <Button 
            size="icon" 
            variant="secondary" 
            className="shadow-lg"
            onClick={() => {
              if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition((pos) => {
                  setCurrentUserLocation({
                    lat: pos.coords.latitude,
                    lng: pos.coords.longitude
                  });
                });
              }
            }}
          >
            <Navigation className="w-4 h-4" />
          </Button>
        )}
      </div>

      {/* Legend */}
      <div className="absolute top-4 left-4 bg-card/90 backdrop-blur-sm border border-border rounded-lg p-3 shadow-lg">
        <p className="text-xs font-medium text-foreground mb-2">Legend</p>
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <div className="w-3 h-3 rounded-full bg-secondary" />
            <span>In Transit</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <div className="w-3 h-3 rounded-full bg-warning" />
            <span>Picked Up</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <div className="w-3 h-3 rounded-full bg-success" />
            <span>Delivered</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveMap;
