import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  MapPin,
  Route,
  Thermometer,
  AlertTriangle,
  Lock,
  BarChart3,
  Bell,
  Clock,
  Shield,
  Cpu,
  Smartphone,
  Globe,
  ArrowRight,
} from "lucide-react";

const FeaturesPage = () => {
  const mainFeatures = [
    {
      icon: MapPin,
      title: "Real-Time GPS Tracking",
      description: "Track every delivery live on an interactive map. Know exactly where your blood unit is at every moment, just like tracking food delivery.",
      highlights: [
        "Live location updates every 10 seconds",
        "Interactive map with route visualization",
        "Delivery milestone notifications",
        "Historical route replay",
      ],
    },
    {
      icon: Route,
      title: "AI Route Optimization",
      description: "Our machine learning algorithms analyze traffic, weather, road conditions, and historical data to find the absolute fastest route.",
      highlights: [
        "Real-time traffic integration",
        "Weather-aware routing",
        "Construction & road closure updates",
        "Multi-stop optimization",
      ],
    },
    {
      icon: Thermometer,
      title: "Temperature Monitoring",
      description: "Continuous IoT-based temperature monitoring ensures blood remains within safe limits throughout transit. Automatic alerts if thresholds are breached.",
      highlights: [
        "Real-time temperature display",
        "Threshold breach alerts",
        "Historical temperature logs",
        "Compliance reporting",
      ],
    },
    {
      icon: AlertTriangle,
      title: "Emergency Priority System",
      description: "Critical cases receive automatic priority. System escalates transport mode, alerts all parties, and ensures fastest possible response.",
      highlights: [
        "3-tier urgency classification",
        "Automatic mode escalation",
        "Priority dashboard alerts",
        "Emergency contact notification",
      ],
    },
    {
      icon: Lock,
      title: "Secure Access Control",
      description: "Role-based authentication ensures only authorized hospital and blood bank personnel can access the platform and request blood.",
      highlights: [
        "Multi-factor authentication",
        "Role-based permissions",
        "Audit trail logging",
        "Session management",
      ],
    },
    {
      icon: BarChart3,
      title: "Analytics Dashboard",
      description: "Comprehensive analytics on delivery times, blood usage patterns, and system performance to enable better planning and resource allocation.",
      highlights: [
        "Delivery performance metrics",
        "Blood type usage trends",
        "Response time analysis",
        "Custom report generation",
      ],
    },
  ];

  const additionalFeatures = [
    { icon: Bell, title: "Push Notifications", description: "Instant alerts on all delivery milestones" },
    { icon: Clock, title: "24/7 Availability", description: "Round-the-clock emergency support" },
    { icon: Shield, title: "Data Encryption", description: "End-to-end encrypted communications" },
    { icon: Cpu, title: "AI Decision Making", description: "Smart transport mode selection" },
    { icon: Smartphone, title: "Mobile App", description: "Request & track on the go" },
    { icon: Globe, title: "Multi-City Network", description: "Pan-India coverage" },
  ];

  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-accent to-background">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-6">
              Platform Features
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Powerful Features for
              <span className="text-primary"> Life-Saving</span> Delivery
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Built with cutting-edge technology to ensure every blood delivery is fast, safe, transparent, and trackable in real-time.
            </p>
          </div>
        </div>
      </section>

      {/* Main Features */}
      <section className="py-24">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {mainFeatures.map((feature, index) => (
              <div
                key={feature.title}
                className="glass-card p-8 hover-lift"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center shrink-0">
                    <feature.icon className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {feature.description}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {feature.highlights.map((highlight, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                      {highlight}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Features */}
      <section className="py-20 bg-muted/30">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              And Much More...
            </h2>
            <p className="text-muted-foreground">
              Additional features that make LifeLine the complete blood delivery solution
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {additionalFeatures.map((feature) => (
              <div
                key={feature.title}
                className="glass-card p-6 text-center hover-lift"
              >
                <div className="w-12 h-12 mx-auto bg-secondary/10 rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-secondary" />
                </div>
                <h4 className="font-semibold text-foreground text-sm mb-1">
                  {feature.title}
                </h4>
                <p className="text-xs text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-20 bg-foreground text-background">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Built with Modern Technology</h2>
            <p className="text-background/70">
              Our platform leverages the latest technologies for reliability and performance
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: "React", category: "Frontend" },
              { name: "Node.js", category: "Backend" },
              { name: "PostgreSQL", category: "Database" },
              { name: "TensorFlow", category: "AI/ML" },
              { name: "Google Maps", category: "Mapping" },
              { name: "IoT Sensors", category: "Temperature" },
              { name: "Firebase", category: "Real-time" },
              { name: "AWS", category: "Cloud" },
            ].map((tech) => (
              <div
                key={tech.name}
                className="p-6 rounded-xl bg-background/5 border border-background/10 text-center"
              >
                <div className="font-bold mb-1">{tech.name}</div>
                <div className="text-sm text-background/60">{tech.category}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary">
        <div className="container-custom text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary-foreground mb-4">
            Experience the Future of Blood Delivery
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Join hospitals and blood banks already using LifeLine to save lives faster.
          </p>
          <Link to="/contact">
            <Button variant="hero" size="xl" className="group">
              Get Started
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default FeaturesPage;
