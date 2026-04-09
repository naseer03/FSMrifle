"use client";

import { Phone, Mail, MapPin } from "lucide-react";

export function TopBar() {
  return (
    <div className="bg-top-bar text-top-bar-foreground py-2 text-sm">
      <div className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-4 sm:gap-6">
            <a 
              href="tel:+919876543210" 
              className="flex items-center gap-2 hover:text-primary transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span>+91 94902 52821</span>
            </a>
            <a 
              href="mailto:info@fsarifle.com" 
              className="flex items-center gap-2 hover:text-primary transition-colors"
            >
              <Mail className="h-4 w-4" />
              <span className="hidden md:inline">info@fsarifle.com</span>
              <span className="md:hidden">Email Us</span>
            </a>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            <span>Nellore, India</span>
          </div>
        </div>
      </div>
    </div>
  );
}
