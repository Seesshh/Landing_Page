"use client"; // Ensure this is a client component

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Navigation items
  const navItems = [
    {
      name: "Services",
      hasDropdown: false,
      href: "#services", // Directly goes to Services page
    },
    {
      name: "Insights",
      hasDropdown: false,
      href: "#services", // Scroll to Services section
    },
    {
      name: "About EY",
      hasDropdown: false,
      href: "#success-stories", // Scroll to Success Stories section
    },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-primary/95 backdrop-blur-sm border-b border-ey-yellow/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="text-2xl font-bold">
              <span className="text-ey-yellow">EY</span>
              <span className="text-primary-foreground ml-2 text-sm">
                Shape the future with confidence
              </span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="flex items-center space-x-1 text-primary-foreground hover:text-ey-yellow transition-colors duration-200"
              >
                <span>{item.name}</span>
              </a>
            ))}

            {/* Contact Us Button */}
            <Button
              asChild
              variant="outline"
              className="border-ey-yellow text-ey-yellow hover:bg-ey-yellow hover:text-primary"
            >
              <a href="#contact">Contact us</a>
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-primary-foreground hover:text-ey-yellow transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-ey-yellow/20">
            <div className="py-4 space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="block w-full text-left text-primary-foreground hover:text-ey-yellow transition-colors py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}

              {/* Mobile Contact Button */}
              <Button
                asChild
                variant="outline"
                className="w-full border-ey-yellow text-ey-yellow hover:bg-ey-yellow hover:text-primary mt-4"
              >
                <a href="#contact" onClick={() => setIsMenuOpen(false)}>
                  Contact us
                </a>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
