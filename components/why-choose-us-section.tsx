"use client";

import { Award, Shield, Users, Trophy, Brain } from "lucide-react";

const features = [
  {
    icon: Award,
    title: "Certified Coaching",
    description:
      "Learn from nationally certified coaches with years of competitive experience and proven track records in training champions.",
  },
  {
    icon: Shield,
    title: "Safe & Disciplined Environment",
    description:
      "Train in a controlled, safety-first facility with strict protocols and professional supervision at all times.",
  },
  {
    icon: Users,
    title: "Individual Attention",
    description:
      "Personalized training programs tailored to your skill level, goals, and pace of learning for optimal progress.",
  },
  {
    icon: Trophy,
    title: "Competition Preparation",
    description:
      "Comprehensive preparation for state, national, and international competitions with mock events and strategy sessions.",
  },
  {
    icon: Brain,
    title: "Focus & Confidence Development",
    description:
      "Mental conditioning and mindfulness techniques to build unwavering focus, composure, and self-confidence.",
  },
];

export function WhyChooseUsSection() {
  return (
    <section id="why-choose-us" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Why Choose Us
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover what sets FSA Rifle Shooting Academy apart and why we are the preferred choice for aspiring shooters.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-card rounded-xl p-6 md:p-8 shadow-sm border border-border hover:shadow-lg hover:border-primary/30 transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <feature.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
