import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, MapPin, Clock, Shield, Droplets } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/95 to-primary/90" />
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-foreground/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-foreground/5 rounded-full blur-3xl" />
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />

      <div className="container-custom relative z-10 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-primary-foreground">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-full px-4 py-2 mb-8 animate-fade-in">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
              <span className="text-sm font-medium">Emergency Response Active</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
              Fast. Reliable.
              <br />
              <span className="text-primary-foreground/90">Life-Saving</span>
              <br />
              Blood Delivery.
            </h1>

            {/* Subheadline */}
            <p className="text-lg sm:text-xl text-primary-foreground/80 mb-8 max-w-lg leading-relaxed animate-fade-in" style={{ animationDelay: '0.2s' }}>
              Connecting blood banks, hospitals, and emergency responders through smart multi-modal transport. When every second counts, we deliver.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <Link to="/contact">
                <Button variant="hero" size="xl" className="group w-full sm:w-auto">
                  Request Blood
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button variant="hero-outline" size="xl" className="w-full sm:w-auto">
                  <MapPin className="w-5 h-5" />
                  Track Delivery
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <div>
                <div className="text-3xl sm:text-4xl font-bold mb-1">15min</div>
                <div className="text-sm text-primary-foreground/60">Avg. Delivery</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-bold mb-1">5+</div>
                <div className="text-sm text-primary-foreground/60">Transport Modes</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-bold mb-1">24/7</div>
                <div className="text-sm text-primary-foreground/60">Always Active</div>
              </div>
            </div>
          </div>

          {/* Right Content - Feature Cards */}
          <div className="relative lg:pl-12 animate-fade-in" style={{ animationDelay: '0.5s' }}>
            {/* Main Card */}
            <div className="glass-card p-8 shadow-elevated relative z-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center">
                  <Droplets className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">Smart Logistics</h3>
                  <p className="text-muted-foreground">AI-Powered Routing</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-xl">
                  <Clock className="w-6 h-6 text-secondary" />
                  <div>
                    <div className="font-semibold text-foreground">Real-Time Tracking</div>
                    <div className="text-sm text-muted-foreground">Track every delivery live</div>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-xl">
                  <Shield className="w-6 h-6 text-success" />
                  <div>
                    <div className="font-semibold text-foreground">Temperature Control</div>
                    <div className="text-sm text-muted-foreground">Safe blood transport</div>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-accent rounded-xl border-2 border-secondary/30">
                  <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center">
                    <span className="text-xl font-bold text-secondary-foreground">A+</span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">Blood Available</div>
                    <div className="text-sm text-accent-foreground">12 units in stock</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-secondary/20 rounded-2xl blur-xl" />
            <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-primary/20 rounded-2xl blur-xl" />
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-primary-foreground/60 animate-bounce-slow">
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <div className="w-6 h-10 border-2 border-primary-foreground/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-primary-foreground/60 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
