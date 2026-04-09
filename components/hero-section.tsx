"use client";

import { Button } from "@/components/ui/button";
import { ImageCarousel } from "@/components/image-carousel";

const heroImages = [
  { src: "/images/hero-s1.jpeg", alt: "Professional shooting range facility" },
  { src: "/images/hero-s2.jpeg", alt: "Training session at the academy" },
  { src: "/images/hero-s3.jpeg", alt: "Achievement wall with trophies" },
];

export function HeroSection() {
  return (
    <section id="home" className="py-12 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Content */}
          <div className="order-2 lg:order-1">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
              Master the Art of Precision Shooting
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-xl">
              Join our professional training program and develop world-class shooting skills 
              under expert guidance. Whether you&apos;re a beginner or an aspiring champion, 
              we provide the perfect environment to achieve your goals.
            </p>
            <div className="mt-8">
              <Button size="lg" asChild className="px-8">
                <a href="#contact">Book Your Slot</a>
              </Button>
            </div>
          </div>

          {/* Carousel */}
          <div className="order-1 lg:order-2">
            <ImageCarousel images={heroImages} />
          </div>
        </div>
      </div>
    </section>
  );
}
