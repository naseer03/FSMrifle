"use client";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-top-bar text-top-bar-foreground py-6">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Copyright */}
          <span className="text-sm">
            &copy; {currentYear} FSA Rifle Shooting Academy. All rights reserved.
          </span>

          {/* Credits */}
          <p className="text-sm text-top-bar-foreground/70">
            Design and Developed by{" "}
            <a 
              href="https://w3tec.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              W3 Technologies
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
