import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import LiveMap from "@/components/dashboard/LiveMap";
import BloodInventory from "@/components/dashboard/BloodInventory";
import DeliveryTracker from "@/components/dashboard/DeliveryTracker";
import AnalyticsChart from "@/components/dashboard/AnalyticsChart";
import BloodRequestForm from "@/components/dashboard/BloodRequestForm";
import DeliveryPersonnelDashboard from "@/components/dashboard/DeliveryPersonnelDashboard";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Droplets, Truck, BarChart3, Package, LogOut, User } from "lucide-react";

const DashboardPage = () => {
  const navigate = useNavigate();
  const { user, userRole, signOut, loading } = useAuth();
  const [requestDialogOpen, setRequestDialogOpen] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/30">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!user) {
    return (
      <main className="min-h-screen bg-muted/30">
        <Header />
        <section className="pt-32 pb-16">
          <div className="container-custom text-center">
            <h1 className="text-3xl font-bold text-foreground mb-4">Access Dashboard</h1>
            <p className="text-muted-foreground mb-8">Please login to access the dashboard</p>
            <Button onClick={() => navigate("/auth")} size="lg">
              Login / Sign Up
            </Button>
          </div>
        </section>
        <Footer />
      </main>
    );
  }

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  return (
    <main className="min-h-screen bg-muted/30">
      <Header />

      {/* Dashboard Header */}
      <section className="pt-32 pb-6 bg-background border-b border-border">
        <div className="container-custom">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <User className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">
                  {userRole === 'delivery_personnel' ? 'Delivery Dashboard' : 'Hospital Dashboard'}
                </h1>
                <p className="text-sm text-muted-foreground">{user.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {userRole === 'hospital' && (
                <Dialog open={requestDialogOpen} onOpenChange={setRequestDialogOpen}>
                  <DialogTrigger asChild>
                    <Button variant="emergency" className="gap-2">
                      <Droplets className="w-4 h-4" />
                      Request Blood
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    <DialogHeader>
                      <DialogTitle>Request Blood</DialogTitle>
                    </DialogHeader>
                    <BloodRequestForm 
                      onSuccess={() => setRequestDialogOpen(false)}
                      onCancel={() => setRequestDialogOpen(false)}
                    />
                  </DialogContent>
                </Dialog>
              )}
              <Button variant="outline" onClick={handleSignOut} className="gap-2">
                <LogOut className="w-4 h-4" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard Content */}
      <section className="py-8">
        <div className="container-custom">
          {userRole === 'delivery_personnel' ? (
            <DeliveryPersonnelDashboard />
          ) : (
            <Tabs defaultValue="overview" className="space-y-6">
              <TabsList>
                <TabsTrigger value="overview" className="gap-2">
                  <Package className="w-4 h-4" />
                  Overview
                </TabsTrigger>
                <TabsTrigger value="tracking" className="gap-2">
                  <Truck className="w-4 h-4" />
                  Tracking
                </TabsTrigger>
                <TabsTrigger value="analytics" className="gap-2">
                  <BarChart3 className="w-4 h-4" />
                  Analytics
                </TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2 space-y-6">
                    <DeliveryTracker />
                    <LiveMap 
                      deliveries={[]}
                      showUserLocation
                      className="h-80"
                    />
                  </div>
                  <div className="space-y-6">
                    <BloodInventory compact />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="tracking" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <DeliveryTracker showAll />
                  <LiveMap 
                    deliveries={[]}
                    showUserLocation
                    className="h-[500px]"
                  />
                </div>
              </TabsContent>

              <TabsContent value="analytics" className="space-y-6">
                <AnalyticsChart />
                <BloodInventory showBloodBankFilter />
              </TabsContent>
            </Tabs>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default DashboardPage;
