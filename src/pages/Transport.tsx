import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Ambulance, Bike, Car, Train, Plane, ArrowRight, Clock, MapPin, Thermometer, Zap } from "lucide-react";

const TransportPage = () => {
  const transportModes = [
    {
      icon: Ambulance,
      name: "Ambulance Delivery",
      tagline: "For Critical Care on Wheels",
      description: "Equipped with medical support and priority road access. Best for short-distance critical cases where immediate medical attention is also needed.",
      range: "0 - 10 km",
      eta: "5 - 15 minutes",
      features: [
        "Onboard medical support",
        "Traffic priority access",
        "GPS tracking",
        "Temperature-controlled storage",
        "Emergency sirens enabled",
      ],
      useCases: [
        "Critical trauma patients",
        "Surgical emergencies",
        "ICU requirements",
      ],
      color: "bg-primary",
      textColor: "text-primary",
    },
    {
      icon: Bike,
      name: "Bike Courier",
      tagline: "Navigate City Traffic Fast",
      description: "Our trained bike couriers can weave through traffic congestion to deliver blood units in the shortest time within city limits.",
      range: "0 - 15 km",
      eta: "10 - 20 minutes",
      features: [
        "Traffic-proof delivery",
        "Portable cooling box",
        "Real-time tracking app",
        "Two-way communication",
        "Quick city navigation",
      ],
      useCases: [
        "City hospital requests",
        "Traffic jam situations",
        "Regular transfusions",
      ],
      color: "bg-warning",
      textColor: "text-warning",
    },
    {
      icon: Car,
      name: "Car / Van Delivery",
      tagline: "Medium Distance Excellence",
      description: "For medium-range deliveries, our fleet of cars and vans provides reliable transport with larger capacity and better temperature control.",
      range: "10 - 50 km",
      eta: "20 - 45 minutes",
      features: [
        "Larger storage capacity",
        "Advanced cooling system",
        "Highway capable",
        "Multiple unit transport",
        "Professional drivers",
      ],
      useCases: [
        "Suburban hospitals",
        "Bulk blood transport",
        "Scheduled deliveries",
      ],
      color: "bg-secondary",
      textColor: "text-secondary",
    },
    {
      icon: Train,
      name: "Train Network",
      tagline: "Inter-City Rail Corridors",
      description: "Leveraging India's extensive railway network for inter-city blood transport. Fast, reliable, and cost-effective for longer distances.",
      range: "50 - 500 km",
      eta: "1 - 4 hours",
      features: [
        "Railway network access",
        "Special medical cargo handling",
        "Multiple city coverage",
        "Weather independent",
        "Cost-effective long distance",
      ],
      useCases: [
        "Inter-city transfers",
        "Rare blood type sourcing",
        "Disaster relief support",
      ],
      color: "bg-success",
      textColor: "text-success",
    },
    {
      icon: Plane,
      name: "Air Transport",
      tagline: "When Distance Is No Barrier",
      description: "For extremely urgent cases or remote locations, our air transport network ensures blood reaches even the most inaccessible areas.",
      range: "500+ km",
      eta: "1 - 3 hours",
      features: [
        "Drone & helicopter support",
        "Remote area access",
        "Disaster zone deployment",
        "Fastest long-distance option",
        "24/7 emergency dispatch",
      ],
      useCases: [
        "Disaster emergency response",
        "Remote hospital supply",
        "Cross-country transport",
      ],
      color: "bg-medical-blue",
      textColor: "text-medical-blue",
    },
  ];

  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-accent to-background">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block px-4 py-2 bg-secondary/10 text-secondary rounded-full text-sm font-semibold mb-6">
              Multi-Modal Transport
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Smart Transport
              <span className="text-primary"> Selection</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our AI automatically selects the optimal transport mode based on distance, urgency, traffic, and availability. From bikes to aircraft, we've got every scenario covered.
            </p>
          </div>
        </div>
      </section>

      {/* Transport Modes */}
      <section className="py-24">
        <div className="container-custom space-y-20">
          {transportModes.map((mode, index) => (
            <div
              key={mode.name}
              className={`flex flex-col lg:flex-row gap-12 ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Info Card */}
              <div className="flex-1">
                <div className="glass-card p-8 h-full">
                  <div className="flex items-start gap-4 mb-6">
                    <div className={`w-16 h-16 ${mode.color} rounded-2xl flex items-center justify-center shrink-0`}>
                      <mode.icon className="w-8 h-8 text-primary-foreground" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-foreground">{mode.name}</h2>
                      <p className={`${mode.textColor} font-medium`}>{mode.tagline}</p>
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {mode.description}
                  </p>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="p-4 bg-muted/50 rounded-xl">
                      <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
                        <MapPin className="w-4 h-4" />
                        Range
                      </div>
                      <div className="font-bold text-foreground">{mode.range}</div>
                    </div>
                    <div className="p-4 bg-muted/50 rounded-xl">
                      <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
                        <Clock className="w-4 h-4" />
                        ETA
                      </div>
                      <div className="font-bold text-foreground">{mode.eta}</div>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-foreground mb-3">Key Features</h4>
                    <div className="flex flex-wrap gap-2">
                      {mode.features.map((feature, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-accent text-accent-foreground text-sm rounded-full"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Use Cases */}
              <div className="flex-1 flex flex-col justify-center">
                <h3 className="text-xl font-bold text-foreground mb-6">Best For</h3>
                <div className="space-y-4">
                  {mode.useCases.map((useCase, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-4 p-4 bg-muted/30 rounded-xl hover:bg-muted/50 transition-colors"
                    >
                      <div className={`w-10 h-10 ${mode.color}/10 rounded-xl flex items-center justify-center`}>
                        <Zap className={`w-5 h-5 ${mode.textColor}`} />
                      </div>
                      <span className="font-medium text-foreground">{useCase}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How Selection Works */}
      <section className="py-20 bg-muted/30">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              How We Select Transport Mode
            </h2>
            <p className="text-muted-foreground">
              Our AI considers multiple factors to ensure fastest possible delivery
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: MapPin, label: "Distance", value: "To destination" },
              { icon: Clock, label: "Urgency Level", value: "Critical/High/Normal" },
              { icon: Thermometer, label: "Weather", value: "Real-time conditions" },
              { icon: Zap, label: "Availability", value: "Live fleet status" },
            ].map((factor) => (
              <div key={factor.label} className="glass-card p-6 text-center">
                <div className="w-12 h-12 mx-auto bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <factor.icon className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-semibold text-foreground mb-1">{factor.label}</h4>
                <p className="text-sm text-muted-foreground">{factor.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary">
        <div className="container-custom text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary-foreground mb-4">
            Need Urgent Blood Delivery?
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Our system will automatically select the fastest transport mode for your emergency.
          </p>
          <Link to="/contact">
            <Button variant="hero" size="xl" className="group">
              Request Blood Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default TransportPage;
