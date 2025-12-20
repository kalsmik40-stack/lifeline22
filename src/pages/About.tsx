import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Target,
  Lightbulb,
  Users,
  Award,
  ArrowRight,
  Heart,
  Cpu,
  Globe,
  Clock,
} from "lucide-react";

const AboutPage = () => {
  const teamMembers = [
    { name: "Vaibhav Dade", usn: "1TD24AI179", role: "Project Lead" },
    { name: "Bhimashankar", usn: "1BY24AI028", role: "Backend Developer" },
    { name: "Basava Prasad", usn: "1BY24AI025", role: "AI/ML Engineer" },
    { name: "Rahul", usn: "1BY24AI120", role: "Frontend Developer" },
  ];

  const objectives = [
    "To design a multi-modal delivery system for medical emergencies",
    "To develop a software platform for hospitals to request blood",
    "To use AI for route planning and shortest path optimization",
    "To monitor temperature, location, and delivery status in real time",
    "To ensure safe and autonomous delivery within minutes",
  ];

  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-accent to-background">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-6">
              About the Project
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Smart Emergency
              <span className="text-primary"> Blood Delivery</span> System
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              An AI-powered multi-modal logistics platform designed to revolutionize emergency blood delivery and save lives.
            </p>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="py-24">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-6">
                The Problem
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
                Why We Built LifeLine
              </h2>
              <div className="space-y-6 text-muted-foreground">
                <p className="text-lg">
                  Emergency medical services often face critical delays in transporting blood, plasma, and organs, especially to remote or traffic-congested areas.
                </p>
                <div className="glass-card p-6 border-l-4 border-primary">
                  <h4 className="font-semibold text-foreground mb-2">Delayed Blood Delivery</h4>
                  <p className="text-sm">
                    Critical patients often face life-threatening delays due to traffic congestion, long distances, or lack of rapid transportation systems.
                  </p>
                </div>
                <div className="glass-card p-6 border-l-4 border-warning">
                  <h4 className="font-semibold text-foreground mb-2">Limited Accessibility</h4>
                  <p className="text-sm">
                    Remote and rural healthcare centers struggle to maintain adequate blood supply due to poor road infrastructure and distance from urban blood banks.
                  </p>
                </div>
              </div>
            </div>
            <div className="glass-card p-8 bg-gradient-to-br from-primary/5 to-secondary/5">
              <div className="text-center">
                <div className="text-6xl font-bold text-primary mb-2">3-4 hrs</div>
                <p className="text-muted-foreground mb-8">Average blood delivery time in current systems</p>
                <div className="w-full h-1 bg-muted rounded-full mb-8">
                  <div className="w-1/4 h-full bg-success rounded-full" />
                </div>
                <div className="text-6xl font-bold text-success mb-2">15 min</div>
                <p className="text-muted-foreground">Our target delivery time</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solution */}
      <section className="py-24 bg-muted/30">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="inline-block px-4 py-2 bg-success/10 text-success rounded-full text-sm font-semibold mb-6">
              Our Solution
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
              AI-Powered Smart Logistics
            </h2>
            <p className="text-lg text-muted-foreground">
              A centralized digital platform that combines multiple transport modes with artificial intelligence for optimal blood delivery.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Cpu,
                title: "AI Decision Making",
                description: "Machine learning algorithms select optimal transport mode based on urgency and distance",
              },
              {
                icon: Globe,
                title: "Multi-Modal Transport",
                description: "Ambulances, bikes, cars, trains, and air transport working together",
              },
              {
                icon: Clock,
                title: "Real-Time Tracking",
                description: "Live GPS tracking with temperature monitoring throughout transit",
              },
              {
                icon: Heart,
                title: "Life-Saving Impact",
                description: "Reducing delivery time from hours to minutes saves countless lives",
              },
            ].map((item) => (
              <div key={item.title} className="glass-card p-6 text-center hover-lift">
                <div className="w-14 h-14 mx-auto bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
                  <item.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Objectives */}
      <section className="py-24">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-4 py-2 bg-secondary/10 text-secondary rounded-full text-sm font-semibold mb-6">
                Project Objectives
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-8">
                What We Aim to Achieve
              </h2>
              <div className="space-y-4">
                {objectives.map((objective, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-4 bg-muted/30 rounded-xl"
                  >
                    <div className="w-8 h-8 bg-secondary text-secondary-foreground rounded-lg flex items-center justify-center font-bold shrink-0">
                      {index + 1}
                    </div>
                    <p className="text-foreground">{objective}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Target, label: "Reduce Delivery Time", value: "85%" },
                { icon: Lightbulb, label: "AI Optimization", value: "24/7" },
                { icon: Users, label: "Hospitals Connected", value: "500+" },
                { icon: Award, label: "Success Rate", value: "99.9%" },
              ].map((stat) => (
                <div key={stat.label} className="glass-card p-6 text-center">
                  <stat.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                  <div className="text-2xl font-bold text-foreground mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-foreground text-background">
        <div className="container-custom">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-primary/20 text-primary rounded-full text-sm font-semibold mb-6">
              Our Team
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Meet the Developers
            </h2>
            <p className="text-background/70">
              Department of AI & ML, BMS Institute of Technology and Management
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member) => (
              <div
                key={member.usn}
                className="p-6 rounded-2xl bg-background/5 border border-background/10 text-center hover:bg-background/10 transition-colors"
              >
                <div className="w-20 h-20 mx-auto bg-primary/20 rounded-full flex items-center justify-center mb-4">
                  <span className="text-2xl font-bold text-primary">
                    {member.name.charAt(0)}
                  </span>
                </div>
                <h4 className="font-bold text-lg mb-1">{member.name}</h4>
                <p className="text-primary text-sm mb-1">{member.role}</p>
                <p className="text-background/50 text-xs">{member.usn}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-background/60 text-sm">
              SCR Project Presentation • Review 1 • 2024-25
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary">
        <div className="container-custom text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary-foreground mb-4">
            Be Part of the Revolution
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Join hospitals and blood banks already saving lives with faster blood delivery.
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

export default AboutPage;
