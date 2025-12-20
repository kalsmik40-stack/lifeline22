import { MapPin, Route, Thermometer, AlertTriangle, Lock, BarChart3 } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: MapPin,
      title: "Real-Time Tracking",
      description: "Track blood delivery live on map, just like food delivery apps. Know exactly where your delivery is at all times.",
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      icon: Route,
      title: "Smart Route Optimization",
      description: "AI-powered routing considers traffic, weather, and urgency to find the fastest path to the destination.",
      color: "text-secondary",
      bgColor: "bg-secondary/10",
    },
    {
      icon: Thermometer,
      title: "Temperature Control",
      description: "Continuous temperature monitoring ensures blood remains safe during transport with real-time alerts.",
      color: "text-success",
      bgColor: "bg-success/10",
    },
    {
      icon: AlertTriangle,
      title: "Emergency Priority",
      description: "Critical cases receive automatic priority. System escalates transport mode for life-threatening emergencies.",
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      icon: Lock,
      title: "Secure Hospital Login",
      description: "Role-based access ensures only authorized personnel can request blood and access sensitive information.",
      color: "text-medical-blue",
      bgColor: "bg-medical-blue/10",
    },
    {
      icon: BarChart3,
      title: "Analytics Dashboard",
      description: "Comprehensive analytics on delivery times, blood usage, and system performance for better planning.",
      color: "text-warning",
      bgColor: "bg-warning/10",
    },
  ];

  return (
    <section className="py-24 bg-foreground text-background">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 bg-primary/20 text-primary rounded-full text-sm font-semibold mb-4">
            Platform Features
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Powerful Features for
            <span className="text-primary"> Life-Saving</span> Delivery
          </h2>
          <p className="text-lg text-background/70">
            Built with the latest technology to ensure every blood delivery is fast, safe, and trackable.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group p-8 rounded-2xl bg-background/5 border border-background/10 hover:bg-background/10 transition-all duration-300"
            >
              {/* Icon */}
              <div className={`w-14 h-14 ${feature.bgColor} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className={`w-7 h-7 ${feature.color}`} />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-background/70 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
