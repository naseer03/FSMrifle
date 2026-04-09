"use client";

import { Button } from "@/components/ui/button";
import { Award, Users, Clock, Shield } from "lucide-react";

const features = [
  {
    icon: Award,
    title: "Expert Coaches",
    description: "Learn from national-level champions and certified instructors",
  },
  {
    icon: Users,
    title: "All Skill Levels",
    description: "Programs tailored for beginners to advanced shooters",
  },
  {
    icon: Clock,
    title: "Flexible Timing",
    description: "Morning, evening, and weekend slots available",
  },
  {
    icon: Shield,
    title: "Safety First",
    description: "State-of-the-art safety measures and equipment",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            About FSA Rifle Shooting Academy
          </h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Established with a vision to nurture world-class shooting talent, FSA Rifle Shooting Academy is Nellore&apos;s premier destination for professional firearms 
            training. Our state-of-the-art facility, combined with experienced coaches, 
            creates the perfect environment for both recreational shooters and competitive athletes.
          </p>
        </div>

        {/* Features Grid */}
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-card rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="bg-primary/10 rounded-lg p-3 w-fit">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mt-4 font-semibold text-foreground">{feature.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button size="lg" asChild>
            <a href="#contact">Book Your Slot</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
