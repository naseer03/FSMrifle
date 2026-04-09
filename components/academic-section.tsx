"use client";

import { Button } from "@/components/ui/button";
import { GraduationCap, BookOpen, Trophy, Calendar } from "lucide-react";

const courses = [
  {
    icon: GraduationCap,
    title: "Beginner Course",
    duration: "4 Weeks",
    description: "Perfect for those new to shooting sports. Learn safety, basics, and fundamentals.",
  },
  {
    icon: BookOpen,
    title: "Intermediate Program",
    duration: "12 Weeks",
    description: "Build on your skills with advanced techniques and competition preparation.",
  },
  {
    icon: Trophy,
    title: "Competition Level Training",
    duration: "1 Year",
    description: "Intensive program for serious athletes aiming for national competitions.",
  },
  {
    icon: Calendar,
    title: "Weekend Classes",
    duration: "Ongoing",
    description: "Flexible weekend sessions for working professionals and students.",
  },
];

export function AcademicSection() {
  return (
    <section id="academic" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Academic Programs
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Structured learning paths designed to take you from beginner to 
            competitive athlete with certified coaching and systematic training.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course, index) => (
            <div 
              key={index}
              className="bg-card rounded-xl p-6 shadow-sm border border-border hover:border-primary/50 hover:shadow-lg transition-all group"
            >
              <div className="bg-primary/10 group-hover:bg-primary/20 rounded-lg p-3 w-fit transition-colors">
                <course.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mt-4 font-semibold text-foreground text-lg">{course.title}</h3>
              <p className="text-primary text-sm font-medium mt-1">{course.duration}</p>
              <p className="mt-2 text-sm text-muted-foreground">{course.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button size="lg" asChild>
            <a href="#contact">Enroll Now</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
