import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Menu, X, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Vehicles", href: "#vehicles" },
    { name: "Process", href: "#process" },
    { name: "Why Us", href: "#why-us" },
    { name: "About", href: "/about" },
    { name: "For Agents", href: "/travel-agents" },
    { name: "Blog", href: "/blogs" },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out px-6 md:px-12 py-4",
        isScrolled
          ? "bg-background/95 backdrop-blur-md border-b shadow-sm py-3"
          : "bg-transparent text-white py-6"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/">
          <span className={cn("font-serif text-2xl font-bold tracking-tight cursor-pointer", isScrolled ? "text-primary" : "text-white")}>
            AA Japan Tours
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary/80",
                isScrolled ? "text-foreground" : "text-white/90 hover:text-white"
              )}
            >
              {link.name}
            </a>
          ))}
          <a
            href="https://www.instagram.com/aa_japantours/"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "transition-colors hover:text-pink-500",
              isScrolled ? "text-foreground" : "text-white/90 hover:text-pink-400"
            )}
            data-testid="link-instagram-header"
          >
            <Instagram className="w-5 h-5" />
          </a>
          <a
            href="https://x.com/aa_japantours"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "transition-colors hover:text-gray-600",
              isScrolled ? "text-foreground" : "text-white/90 hover:text-white"
            )}
            data-testid="link-twitter-header"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          </a>
          <Button 
            className={cn(
              "rounded-full px-6",
              !isScrolled && "bg-white text-primary hover:bg-white/90"
            )}
            asChild
          >
            <a href="#planner">Plan My Trip</a>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className={cn("w-6 h-6", isScrolled ? "text-foreground" : "text-white")} />
          ) : (
            <Menu className={cn("w-6 h-6", isScrolled ? "text-foreground" : "text-white")} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-background border-b p-6 md:hidden flex flex-col gap-4 shadow-xl animate-in slide-in-from-top-5">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-lg font-medium text-foreground py-2 border-b border-border/50"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a
            href="https://www.instagram.com/aa_japantours/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-lg font-medium text-foreground py-2 border-b border-border/50"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <Instagram className="w-5 h-5 text-pink-500" />
            Instagram
          </a>
          <a
            href="https://x.com/aa_japantours"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-lg font-medium text-foreground py-2 border-b border-border/50"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
            X (Twitter)
          </a>
          <Button className="w-full mt-2" asChild onClick={() => setIsMobileMenuOpen(false)}>
            <a href="#planner">Plan My Trip</a>
          </Button>
        </div>
      )}
    </nav>
  );
}
