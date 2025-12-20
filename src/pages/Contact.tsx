import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  AlertTriangle,
  Send,
  Droplets,
  Building,
  User,
} from "lucide-react";

const ContactPage = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleEmergencySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate submission
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Emergency Request Submitted",
        description: "Our team will contact you within 2 minutes.",
      });
    }, 1500);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent",
      description: "We'll get back to you within 24 hours.",
    });
  };

  const bloodGroups = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"];
  const urgencyLevels = ["Critical (Life-threatening)", "High (Within 1 hour)", "Normal (Within 4 hours)"];

  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-12 bg-gradient-to-b from-primary/5 to-background">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-6">
              Contact & Emergency Request
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
              Need Blood?
              <span className="text-primary"> We're Here</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Submit an emergency blood request or contact our team. Our 24/7 response team is always ready to help.
            </p>
          </div>
        </div>
      </section>

      {/* Emergency Form */}
      <section className="py-12">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="glass-card p-8 border-2 border-primary/20 mb-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-foreground">Emergency Blood Request</h2>
                  <p className="text-muted-foreground text-sm">For urgent medical requirements</p>
                </div>
              </div>

              <form onSubmit={handleEmergencySubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Hospital Name */}
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      <Building className="w-4 h-4 inline mr-2" />
                      Hospital Name *
                    </label>
                    <Input placeholder="Enter hospital name" required />
                  </div>

                  {/* Contact Person */}
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      <User className="w-4 h-4 inline mr-2" />
                      Contact Person *
                    </label>
                    <Input placeholder="Doctor/Staff name" required />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      <Phone className="w-4 h-4 inline mr-2" />
                      Phone Number *
                    </label>
                    <Input type="tel" placeholder="+91 XXXXX XXXXX" required />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      <Mail className="w-4 h-4 inline mr-2" />
                      Email Address
                    </label>
                    <Input type="email" placeholder="hospital@example.com" />
                  </div>

                  {/* Blood Group */}
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      <Droplets className="w-4 h-4 inline mr-2" />
                      Blood Group Required *
                    </label>
                    <select className="w-full h-11 px-4 rounded-xl border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" required>
                      <option value="">Select blood group</option>
                      {bloodGroups.map((group) => (
                        <option key={group} value={group}>{group}</option>
                      ))}
                    </select>
                  </div>

                  {/* Units */}
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Units Required *
                    </label>
                    <Input type="number" min="1" max="10" placeholder="Number of units" required />
                  </div>

                  {/* Urgency */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-foreground mb-2">
                      <AlertTriangle className="w-4 h-4 inline mr-2" />
                      Urgency Level *
                    </label>
                    <select className="w-full h-11 px-4 rounded-xl border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" required>
                      <option value="">Select urgency level</option>
                      {urgencyLevels.map((level) => (
                        <option key={level} value={level}>{level}</option>
                      ))}
                    </select>
                  </div>

                  {/* Additional Notes */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Additional Notes
                    </label>
                    <Textarea placeholder="Any special requirements or patient details..." rows={3} />
                  </div>
                </div>

                <Button 
                  type="submit" 
                  variant="emergency" 
                  size="xl" 
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>Processing...</>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Submit Emergency Request
                    </>
                  )}
                </Button>
              </form>
            </div>

            {/* Contact Info & General Form */}
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Contact Info */}
              <div className="glass-card p-8">
                <h3 className="text-xl font-bold text-foreground mb-6">Contact Information</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Emergency Hotline</h4>
                      <p className="text-primary text-lg font-bold">1800-XXX-XXXX</p>
                      <p className="text-sm text-muted-foreground">24/7 toll-free</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center shrink-0">
                      <Mail className="w-6 h-6 text-secondary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Email</h4>
                      <p className="text-foreground">emergency@lifeline.in</p>
                      <p className="text-sm text-muted-foreground">Response within 2 hours</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-success/10 rounded-xl flex items-center justify-center shrink-0">
                      <MapPin className="w-6 h-6 text-success" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Headquarters</h4>
                      <p className="text-foreground">BMS Institute of Technology</p>
                      <p className="text-sm text-muted-foreground">Bangalore, Karnataka, India</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-warning/10 rounded-xl flex items-center justify-center shrink-0">
                      <Clock className="w-6 h-6 text-warning" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Operating Hours</h4>
                      <p className="text-foreground">24 hours, 7 days a week</p>
                      <p className="text-sm text-muted-foreground">Always available for emergencies</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* General Contact Form */}
              <div className="glass-card p-8">
                <h3 className="text-xl font-bold text-foreground mb-6">General Inquiry</h3>
                
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Name</label>
                    <Input placeholder="Your name" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                    <Input type="email" placeholder="your@email.com" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Subject</label>
                    <Input placeholder="How can we help?" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Message</label>
                    <Textarea placeholder="Your message..." rows={4} required />
                  </div>
                  <Button type="submit" className="w-full">
                    <Send className="w-4 h-4 mr-2" />
                    Send Message
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default ContactPage;
