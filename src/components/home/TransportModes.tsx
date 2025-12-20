import { Ambulance, Bike, Car, Train, Plane } from "lucide-react";

const TransportModes = () => {
  const modes = [
    {
      icon: Ambulance,
      name: "Ambulance",
      description: "Short distance, critical cases with medical support",
      range: "0-10 km",
      time: "5-15 min",
      color: "bg-primary",
    },
    {
      icon: Bike,
      name: "Bike Courier",
      description: "City traffic emergencies, quick navigation",
      range: "0-15 km",
      time: "10-20 min",
      color: "bg-warning",
    },
    {
      icon: Car,
      name: "Car / Van",
      description: "Medium distance with temperature control",
      range: "10-50 km",
      time: "20-45 min",
      color: "bg-secondary",
    },
    {
      icon: Train,
      name: "Train Network",
      description: "Inter-city delivery via rail corridors",
      range: "50-500 km",
      time: "1-4 hours",
      color: "bg-success",
    },
    {
      icon: Plane,
      name: "Air Transport",
      description: "Long distance & disaster emergency response",
      range: "500+ km",
      time: "1-3 hours",
      color: "bg-medical-blue",
    },
  ];

  return (
    <section className="py-24 bg-muted/30">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 bg-secondary/10 text-secondary rounded-full text-sm font-semibold mb-4">
            Multi-Modal Transport
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Smart Transport
            <span className="text-primary"> Selection</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Our AI-powered system automatically selects the optimal transport mode based on distance, urgency, and availability.
          </p>
        </div>

        {/* Transport Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modes.map((mode, index) => (
            <div
              key={mode.name}
              className="group glass-card p-6 hover-lift cursor-pointer"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className={`w-14 h-14 ${mode.color} rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <mode.icon className="w-7 h-7 text-primary-foreground" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-foreground mb-2">{mode.name}</h3>
              <p className="text-muted-foreground text-sm mb-5">{mode.description}</p>

              {/* Stats */}
              <div className="flex items-center gap-4 pt-4 border-t border-border">
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wide">Range</div>
                  <div className="font-semibold text-foreground">{mode.range}</div>
                </div>
                <div className="w-px h-8 bg-border" />
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wide">ETA</div>
                  <div className="font-semibold text-foreground">{mode.time}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Info */}
        <div className="mt-12 text-center">
          <p className="text-muted-foreground text-sm">
            Transport mode is automatically selected based on emergency priority, distance, and real-time availability.
          </p>
        </div>
      </div>
    </section>
  );
};

export default TransportModes;
