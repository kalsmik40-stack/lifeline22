import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  MapPin,
  Clock,
  Thermometer,
  CheckCircle,
  Circle,
  Package,
  Truck,
  Phone,
  ArrowRight,
  Droplets,
  AlertCircle,
} from "lucide-react";

const DashboardPage = () => {
  // Mock data
  const activeDeliveries = [
    {
      id: "DEL-2024-001",
      bloodGroup: "O+",
      units: 2,
      hospital: "City General Hospital",
      status: "in_transit",
      eta: "8 min",
      temperature: "4.2°C",
      transportMode: "Bike",
      progress: 65,
    },
    {
      id: "DEL-2024-002",
      bloodGroup: "A-",
      units: 1,
      hospital: "Metro Medical Center",
      status: "picked_up",
      eta: "22 min",
      temperature: "4.0°C",
      transportMode: "Car",
      progress: 35,
    },
  ];

  const bloodInventory = [
    { group: "A+", units: 24, status: "good" },
    { group: "A-", units: 8, status: "good" },
    { group: "B+", units: 18, status: "good" },
    { group: "B-", units: 4, status: "low" },
    { group: "O+", units: 32, status: "good" },
    { group: "O-", units: 6, status: "low" },
    { group: "AB+", units: 12, status: "good" },
    { group: "AB-", units: 3, status: "critical" },
  ];

  const recentActivity = [
    { time: "2 min ago", event: "Delivery DEL-2024-001 picked up from Central Blood Bank" },
    { time: "5 min ago", event: "New request received from City General Hospital" },
    { time: "12 min ago", event: "Delivery DEL-2023-998 completed successfully" },
    { time: "18 min ago", event: "Temperature alert resolved for delivery DEL-2023-997" },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "good": return "bg-success text-success";
      case "low": return "bg-warning text-warning";
      case "critical": return "bg-primary text-primary";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <main className="min-h-screen bg-muted/30">
      <Header />

      {/* Dashboard Header */}
      <section className="pt-32 pb-8 bg-background">
        <div className="container-custom">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">
                Hospital Dashboard
              </h1>
              <p className="text-muted-foreground">
                Real-time overview of blood deliveries and inventory
              </p>
            </div>
            <Link to="/contact">
              <Button variant="emergency" className="gap-2">
                <Droplets className="w-4 h-4" />
                New Request
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-8">
        <div className="container-custom">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "Active Deliveries", value: "2", icon: Truck, color: "text-secondary" },
              { label: "Avg. Delivery Time", value: "14 min", icon: Clock, color: "text-success" },
              { label: "Today's Requests", value: "8", icon: Package, color: "text-primary" },
              { label: "Success Rate", value: "99.8%", icon: CheckCircle, color: "text-success" },
            ].map((stat) => (
              <div key={stat.label} className="glass-card p-6 bg-background">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl bg-muted flex items-center justify-center`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Dashboard Content */}
      <section className="py-8">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Active Deliveries */}
            <div className="lg:col-span-2 space-y-6">
              <h2 className="text-xl font-bold text-foreground">Active Deliveries</h2>
              
              {activeDeliveries.map((delivery) => (
                <div key={delivery.id} className="glass-card p-6 bg-background">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center">
                        <span className="text-xl font-bold text-primary">{delivery.bloodGroup}</span>
                      </div>
                      <div>
                        <div className="font-semibold text-foreground">{delivery.id}</div>
                        <div className="text-sm text-muted-foreground">{delivery.hospital}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="px-3 py-1 bg-secondary/10 text-secondary text-sm font-medium rounded-full">
                        {delivery.transportMode}
                      </div>
                      <div className="flex items-center gap-1 text-success font-semibold">
                        <Clock className="w-4 h-4" />
                        ETA: {delivery.eta}
                      </div>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-6">
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-muted-foreground">Delivery Progress</span>
                      <span className="font-medium text-foreground">{delivery.progress}%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-500"
                        style={{ width: `${delivery.progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Status Steps */}
                  <div className="flex items-center justify-between mb-6">
                    {[
                      { label: "Requested", done: true },
                      { label: "Assigned", done: true },
                      { label: "Picked Up", done: delivery.progress >= 35 },
                      { label: "In Transit", done: delivery.progress >= 50 },
                      { label: "Delivered", done: delivery.progress >= 100 },
                    ].map((step, i) => (
                      <div key={step.label} className="flex flex-col items-center gap-1">
                        {step.done ? (
                          <CheckCircle className="w-6 h-6 text-success" />
                        ) : (
                          <Circle className="w-6 h-6 text-muted-foreground" />
                        )}
                        <span className={`text-xs ${step.done ? 'text-foreground' : 'text-muted-foreground'}`}>
                          {step.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Info Row */}
                  <div className="flex flex-wrap gap-4 pt-4 border-t border-border">
                    <div className="flex items-center gap-2 text-sm">
                      <Package className="w-4 h-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Units:</span>
                      <span className="font-medium text-foreground">{delivery.units}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Thermometer className="w-4 h-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Temp:</span>
                      <span className="font-medium text-success">{delivery.temperature}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="w-4 h-4 text-muted-foreground" />
                      <span className="text-secondary cursor-pointer hover:underline">Track on Map</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Phone className="w-4 h-4 text-muted-foreground" />
                      <span className="text-secondary cursor-pointer hover:underline">Contact Driver</span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Map Placeholder */}
              <div className="glass-card p-6 bg-background">
                <h3 className="font-semibold text-foreground mb-4">Live Tracking Map</h3>
                <div className="aspect-video bg-muted rounded-xl flex items-center justify-center">
                  <div className="text-center text-muted-foreground">
                    <MapPin className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p>Interactive Map View</p>
                    <p className="text-sm">(Google Maps Integration)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
              {/* Blood Inventory */}
              <div className="glass-card p-6 bg-background">
                <h3 className="font-semibold text-foreground mb-4">Blood Availability</h3>
                <div className="grid grid-cols-4 gap-3">
                  {bloodInventory.map((item) => (
                    <div
                      key={item.group}
                      className={`p-3 rounded-xl text-center ${
                        item.status === 'critical' ? 'bg-primary/10' :
                        item.status === 'low' ? 'bg-warning/10' : 'bg-muted/50'
                      }`}
                    >
                      <div className="font-bold text-foreground">{item.group}</div>
                      <div className={`text-sm ${getStatusColor(item.status)}`}>
                        {item.units} units
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-border">
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-success rounded-full" /> Good
                    </span>
                    <span className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-warning rounded-full" /> Low
                    </span>
                    <span className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-primary rounded-full" /> Critical
                    </span>
                  </div>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="glass-card p-6 bg-background">
                <h3 className="font-semibold text-foreground mb-4">Recent Activity</h3>
                <div className="space-y-4">
                  {recentActivity.map((item, index) => (
                    <div key={index} className="flex gap-3">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0" />
                      <div>
                        <p className="text-sm text-foreground">{item.event}</p>
                        <p className="text-xs text-muted-foreground">{item.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="glass-card p-6 bg-background">
                <h3 className="font-semibold text-foreground mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <Link to="/contact" className="block">
                    <Button variant="outline" className="w-full justify-start gap-2">
                      <Droplets className="w-4 h-4" />
                      Request Blood
                    </Button>
                  </Link>
                  <Button variant="outline" className="w-full justify-start gap-2">
                    <AlertCircle className="w-4 h-4" />
                    Report Emergency
                  </Button>
                  <Button variant="outline" className="w-full justify-start gap-2">
                    <Phone className="w-4 h-4" />
                    Contact Support
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Note */}
      <section className="py-8">
        <div className="container-custom">
          <div className="bg-secondary/10 border border-secondary/20 rounded-xl p-6 text-center">
            <p className="text-secondary font-medium">
              This is a UI concept demonstration. In production, this dashboard would connect to real-time backend services.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default DashboardPage;
