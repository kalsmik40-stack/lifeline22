import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ClipboardList, Cpu, MapPin, CheckCircle, ArrowRight, Phone, FileSearch, Truck, HeartPulse } from "lucide-react";

const HowItWorksPage = () => {
  const mainSteps = [
    {
      icon: ClipboardList,
      step: "01",
      title: "Hospital Submits Request",
      description: "Authorized hospital staff logs into the platform and submits an emergency blood request with patient details, blood group, and urgency level.",
      details: [
        "Secure login with role-based access",
        "Patient information and blood group",
        "Urgency classification (Critical/High/Normal)",
        "Quantity required",
      ],
    },
    {
      icon: FileSearch,
      step: "02",
      title: "System Finds Best Match",
      description: "Our AI-powered system instantly searches nearby blood banks for availability and matches the request with the closest compatible supply.",
      details: [
        "Real-time inventory check across blood banks",
        "Compatibility verification",
        "Distance and availability calculation",
        "Automatic blood bank notification",
      ],
    },
    {
      icon: Cpu,
      step: "03",
      title: "Smart Transport Selection",
      description: "Based on distance, urgency, traffic conditions, and weather, the system selects the optimal transport mode for fastest delivery.",
      details: [
        "Distance-based mode selection",
        "Traffic and weather analysis",
        "Urgency-based priority routing",
        "Multi-modal optimization",
      ],
    },
    {
      icon: Truck,
      step: "04",
      title: "Pickup & Transit",
      description: "Assigned transport partner picks up the blood unit from the blood bank. Temperature-controlled containers ensure safe transit.",
      details: [
        "GPS-enabled pickup confirmation",
        "Temperature monitoring starts",
        "Real-time location tracking",
        "ETA updates to hospital",
      ],
    },
    {
      icon: MapPin,
      step: "05",
      title: "Live Tracking",
      description: "Hospital staff can track the delivery in real-time on the dashboard, similar to food delivery apps. Get instant updates and ETA.",
      details: [
        "Live map tracking",
        "Push notifications",
        "Temperature status display",
        "Direct communication channel",
      ],
    },
    {
      icon: CheckCircle,
      step: "06",
      title: "Safe Delivery & Verification",
      description: "Blood arrives at the hospital, temperature is verified, and delivery is confirmed. The unit is ready for immediate transfusion.",
      details: [
        "Digital delivery confirmation",
        "Temperature log verification",
        "Chain of custody maintained",
        "Feedback and rating system",
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-accent to-background">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-6">
              How It Works
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Life-Saving Delivery
              <span className="text-primary"> Made Simple</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our streamlined 6-step process ensures blood reaches patients as quickly as possible, with complete transparency, temperature control, and real-time tracking.
            </p>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-24">
        <div className="container-custom">
          <div className="space-y-16">
            {mainSteps.map((item, index) => (
              <div
                key={item.step}
                className={`flex flex-col lg:flex-row gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center">
                      <item.icon className="w-8 h-8 text-primary-foreground" />
                    </div>
                    <span className="text-6xl font-bold text-muted/30">{item.step}</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-lg mb-6">
                    {item.description}
                  </p>
                  <ul className="space-y-3">
                    {item.details.map((detail, i) => (
                      <li key={i} className="flex items-center gap-3 text-muted-foreground">
                        <div className="w-2 h-2 bg-primary rounded-full" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Visual */}
                <div className="flex-1">
                  <div className="glass-card p-8 aspect-video flex items-center justify-center bg-gradient-to-br from-accent to-muted/30">
                    <item.icon className="w-24 h-24 text-primary/20" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary">
        <div className="container-custom text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <HeartPulse className="w-6 h-6 text-primary-foreground animate-pulse" />
            <span className="text-primary-foreground/80 font-medium">Ready to save lives?</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-primary-foreground mb-8">
            Join the LifeLine Network Today
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/contact">
              <Button variant="hero" size="xl" className="group">
                Request Blood Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="hero-outline" size="xl">
                <Phone className="w-5 h-5" />
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default HowItWorksPage;
