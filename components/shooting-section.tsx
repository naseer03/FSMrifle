"use client";

import { Button } from "@/components/ui/button";
import { ImageCarousel } from "@/components/image-carousel";

const rifleImages = [
  { src: "/images/rifle-s2.jpeg", alt: "Rifle shooting training" },
  { src: "/images/rifle-s1.jpeg", alt: "Precision rifle equipment" },
];

const pistolImages = [
  { src: "/images/pistol-s1.jpeg", alt: "Pistol shooting training" },
  { src: "/images/pistol-s2.jpeg", alt: "Precision pistol equipment" },
  { src: "/images/pistol-s3.jpeg", alt: "Precision pistol equipment" }
];

export function ShootingSection() {
  return (
    <section id="shooting" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Our Shooting Programs
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose from our specialized training programs designed to develop 
            precision, focus, and competitive excellence.
          </p>
        </div>

        {/* Rifle Shooting */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-16 lg:mb-24">
          <div className="order-2 lg:order-1">
            <span className="text-primary font-semibold uppercase tracking-wider text-sm">
              Program 1
            </span>
            <h3 className="mt-2 text-2xl md:text-3xl font-bold text-foreground">
              Rifle Shooting
            </h3>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Our rifle shooting program covers air rifle (10m) and small-bore rifle 
              (50m) training. You&apos;ll learn proper stance, breathing techniques, trigger 
              control, and mental focus. Our courses are designed to meet international 
              standards and prepare athletes for competitive events.
            </p>
            <ul className="mt-4 space-y-2 text-muted-foreground">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                10m Air Rifle Training
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                50m Small-bore Rifle
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                International Competition Preparation
              </li>
            </ul>
            <div className="mt-6">
              <Button asChild>
                <a href="#contact">Book Your Slot</a>
              </Button>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <ImageCarousel images={rifleImages} autoPlay={false} />
          </div>
        </div>

        {/* Pistol Shooting */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div>
            <ImageCarousel images={pistolImages} autoPlay={false} />
          </div>
          <div>
            <span className="text-primary font-semibold uppercase tracking-wider text-sm">
              Program 2
            </span>
            <h3 className="mt-2 text-2xl md:text-3xl font-bold text-foreground">
              Pistol Shooting
            </h3>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Master the art of pistol shooting with our comprehensive training program. 
              From air pistol precision to rapid-fire techniques, our courses cater to all 
              levels. Develop steady hands, quick reflexes, and the mental discipline 
              required for competitive shooting.
            </p>
            <ul className="mt-4 space-y-2 text-muted-foreground">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                10m Air Pistol Training
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                25m Rapid Fire Pistol
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                Standard Pistol Techniques
              </li>
            </ul>
            <div className="mt-6">
              <Button asChild>
                <a href="#contact">Book Your Slot</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
