import { ClipboardList, Cpu, MapPin, CheckCircle } from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      icon: ClipboardList,
      step: "01",
      title: "Request Blood",
      description: "Hospital submits emergency blood request via platform with patient details and blood group requirements.",
    },
    {
      icon: Cpu,
      step: "02",
      title: "Smart Selection",
      description: "AI system analyzes urgency, distance, and availability to select the optimal transport mode.",
    },
    {
      icon: MapPin,
      step: "03",
      title: "Real-Time Tracking",
      description: "Track delivery live on map with ETA updates, temperature monitoring, and delivery status.",
    },
    {
      icon: CheckCircle,
      step: "04",
      title: "Safe Delivery",
      description: "Blood arrives within minutes, temperature-verified and ready for transfusion.",
    },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
            Simple Process
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            How It
            <span className="text-primary"> Works</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Our streamlined process ensures blood reaches patients as quickly as possible, with complete transparency at every step.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary/20 via-primary/40 to-primary/20 -translate-y-1/2" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((item, index) => (
              <div
                key={item.step}
                className="relative group"
              >
                {/* Card */}
                <div className="glass-card p-8 text-center hover-lift h-full">
                  {/* Step Number */}
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-sm font-bold px-4 py-1 rounded-full">
                    Step {item.step}
                  </div>

                  {/* Icon */}
                  <div className="w-20 h-20 mx-auto bg-accent rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors duration-300">
                    <item.icon className="w-10 h-10 text-primary" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-foreground mb-3">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                </div>

                {/* Arrow (hidden on last item) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:flex absolute top-1/2 -right-4 z-10 w-8 h-8 bg-primary rounded-full items-center justify-center -translate-y-1/2">
                    <svg className="w-4 h-4 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
