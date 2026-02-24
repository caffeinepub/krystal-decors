import { useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "Furniture", path: "/furniture" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-primary/95 backdrop-blur-lg shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            {/* Circular Logo Icon */}
            <div className="shrink-0 w-14 h-14 rounded-full overflow-hidden bg-white shadow-md ring-2 ring-accent/20 group-hover:ring-accent/40 transition-all">
              <img
                src="/assets/Qhwp62P7.webp"
                alt="Krystal Decors Logo"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Brand Text */}
            <div className="flex flex-col">
              <span className={`text-2xl lg:text-3xl font-heading font-bold group-hover:text-accent transition-colors tracking-wide ${
                isScrolled ? "text-primary-foreground" : "text-primary"
              }`}>
                Krystal Decors
              </span>
              <span className="text-xs lg:text-sm font-body tracking-[0.3em] text-accent uppercase">
                Live Magnificent
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-body font-medium transition-colors relative group ${
                  isScrolled
                    ? "text-primary-foreground hover:text-accent"
                    : "text-foreground hover:text-accent"
                }`}
                activeProps={{
                  className: "text-accent",
                }}
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all group-hover:w-full" />
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className={`lg:hidden ${
              isScrolled ? "text-primary-foreground" : "text-primary"
            }`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="lg:hidden pb-6 animate-fade-in">
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-base font-body font-medium transition-colors py-2 ${
                    isScrolled
                      ? "text-primary-foreground hover:text-accent"
                      : "text-foreground hover:text-accent"
                  }`}
                  activeProps={{
                    className: "text-accent",
                  }}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
