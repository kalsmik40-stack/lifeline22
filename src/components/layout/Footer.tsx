import { Link } from "react-router-dom";
import { Droplets, Mail, Phone, MapPin, Heart } from "lucide-react";

const Footer = () => {
  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "How It Works", path: "/how-it-works" },
    { name: "Transport Modes", path: "/transport" },
    { name: "Features", path: "/features" },
  ];

  const resources = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "About Project", path: "/about" },
    { name: "Contact", path: "/contact" },
    { name: "Emergency Request", path: "/contact" },
  ];

  return (
    <footer className="bg-foreground text-background">
      {/* Main Footer */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                <Droplets className="w-7 h-7 text-primary-foreground" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tight">LifeLine</span>
                <span className="text-xs text-background/60">Blood Delivery</span>
              </div>
            </Link>
            <p className="text-background/70 text-sm leading-relaxed mb-6">
              Revolutionizing emergency blood delivery with smart logistics and multi-modal transport. Saving lives, one delivery at a time.
            </p>
            <div className="flex items-center gap-2 text-primary">
              <Heart className="w-5 h-5 animate-pulse" />
              <span className="text-sm font-medium">Saving Lives Together</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-background/70 hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Resources</h3>
            <ul className="space-y-3">
              {resources.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-background/70 hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary mt-0.5" />
                <span className="text-background/70 text-sm">
                  BMS Institute of Technology,
                  <br />
                  Bangalore, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary" />
                <span className="text-background/70 text-sm">
                  +91 1800-XXX-XXXX
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary" />
                <span className="text-background/70 text-sm">
                  emergency@lifeline.in
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/10">
        <div className="container-custom py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-background/50 text-sm text-center sm:text-left">
            © 2024 LifeLine Blood Delivery. Department of AI & ML, BMSIT.
          </p>
          <p className="text-background/50 text-sm">
            Made with <Heart className="w-4 h-4 text-primary inline-block mx-1" /> for saving lives
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
