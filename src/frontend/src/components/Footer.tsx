import { Link } from "@tanstack/react-router";
import { SiFacebook, SiInstagram, SiPinterest, SiYoutube } from "react-icons/si";
import { MessageCircle, MapPin, Heart } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-heading font-bold mb-2">Krystal Decors</h3>
            <p className="text-xs tracking-[0.3em] text-accent uppercase mb-4">
              Live Magnificent
            </p>
            <p className="text-sm text-primary-foreground/80 leading-relaxed">
              Transforming spaces into timeless luxury experiences through custom furniture and exquisite interior design.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-heading font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="text-sm text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-sm text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="text-sm text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  to="/portfolio"
                  className="text-sm text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  to="/furniture"
                  className="text-sm text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  Furniture
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-sm text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-heading font-semibold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://www.google.com/maps/place/28%C2%B038'59.6%22N+77%C2%B008'39.3%22E/@28.64989,77.144248,15z/data=!4m4!3m3!8m2!3d28.6498904!4d77.1442479?hl=en-US&entry=ttu&g_ep=EgoyMDI2MDIxOC4wIKXMDSoASAFQAw%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 text-sm text-primary-foreground/80 hover:text-accent transition-colors group"
                >
                  <MapPin className="h-4 w-4 mt-0.5 shrink-0 group-hover:text-accent" />
                  <span>28°38'59.6"N 77°08'39.3"E<br />Kirti Nagar Industrial Area, New Delhi, India</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+919876543210"
                  className="text-sm text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  +91 98765 43210
                </a>
              </li>
              <li>
                <a
                  href="https://whatsapp.com/channel/0029VbBNxDvEfExqSjOSh93R"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-primary-foreground/80 hover:text-accent transition-colors group"
                >
                  <MessageCircle className="h-4 w-4 group-hover:text-accent" />
                  <span>WhatsApp Channel</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="text-lg font-heading font-semibold mb-4">Follow Us</h4>
            <div className="flex items-center gap-4">
              <a
                href="https://www.instagram.com/krystaldecors"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-foreground/80 hover:text-accent transition-colors"
                aria-label="Instagram"
              >
                <SiInstagram className="h-6 w-6" />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61560503348183"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-foreground/80 hover:text-accent transition-colors"
                aria-label="Facebook"
              >
                <SiFacebook className="h-6 w-6" />
              </a>
              <a
                href="https://www.pinterest.com/krystaldecors"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-foreground/80 hover:text-accent transition-colors"
                aria-label="Pinterest"
              >
                <SiPinterest className="h-6 w-6" />
              </a>
              <a
                href="https://www.youtube.com/@KrystalDecors"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-foreground/80 hover:text-accent transition-colors"
                aria-label="YouTube"
              >
                <SiYoutube className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/20 text-center">
          <p className="text-sm text-primary-foreground/60">
            © {currentYear}. Built with <Heart className="inline h-4 w-4 text-accent" /> using{" "}
            <a
              href="https://caffeine.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
