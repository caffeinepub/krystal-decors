import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, Sofa, Building2, Palette, Home, ArrowRight, Quote } from "lucide-react";

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in");
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll(".scroll-animate").forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      icon: <Sofa className="h-8 w-8" />,
      title: "Custom Furniture",
      description: "Bespoke furniture crafted to perfection, tailored to your unique style and space requirements.",
    },
    {
      icon: <Palette className="h-8 w-8" />,
      title: "Interior Design",
      description: "Complete interior design consultation and execution that transforms your vision into reality.",
    },
    {
      icon: <Building2 className="h-8 w-8" />,
      title: "Turnkey Projects",
      description: "End-to-end project management from concept to completion, ensuring a seamless experience.",
    },
    {
      icon: <Home className="h-8 w-8" />,
      title: "Residential & Commercial",
      description: "Versatile design solutions for both residential homes and commercial spaces.",
    },
  ];

  const featuredProjects = [
    {
      image: "/assets/generated/portfolio-living-room-1.dim_800x600.jpg",
      title: "Elegant Living Space",
      category: "Living Room",
    },
    {
      image: "/assets/generated/portfolio-dining-1.dim_800x600.jpg",
      title: "Luxury Dining Room",
      category: "Dining",
    },
    {
      image: "/assets/generated/portfolio-bedroom-1.dim_800x600.jpg",
      title: "Serene Bedroom Retreat",
      category: "Bedroom",
    },
    {
      image: "/assets/generated/portfolio-commercial-1.dim_800x600.jpg",
      title: "Modern Commercial Space",
      category: "Commercial",
    },
  ];

  const testimonials = [
    {
      quote: "Krystal Decors transformed our home into a luxurious sanctuary. Their attention to detail and craftsmanship is unparalleled.",
      author: "Priya Sharma",
      role: "Homeowner, South Delhi",
    },
    {
      quote: "The custom furniture pieces are not just functional but works of art. Every element speaks of quality and elegance.",
      author: "Rajesh Kumar",
      role: "Business Owner",
    },
    {
      quote: "From concept to completion, the team delivered beyond our expectations. A truly magnificent transformation.",
      author: "Anjali Mehta",
      role: "Interior Enthusiast",
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative h-[90vh] flex items-center justify-center overflow-hidden"
      >
        {/* Background Image with Parallax Effect */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/assets/generated/hero-luxury-interior.dim_1920x1080.jpg')",
            transform: "scale(1.1)",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/60 to-primary/90" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto space-y-6 animate-slide-up">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold text-primary-foreground tracking-tight">
              Live Magnificent
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl text-primary-foreground/90 font-light max-w-2xl mx-auto leading-relaxed">
              Transforming spaces into timeless luxury experiences through exquisite craftsmanship and visionary design.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <Link to="/contact">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all hover:scale-105">
                  Get Consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/portfolio">
                <Button size="lg" variant="outline" className="border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 font-semibold px-8 py-6 text-lg backdrop-blur-sm">
                  View Projects
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 lg:py-32 bg-background scroll-animate">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block">
                <Sparkles className="h-8 w-8 text-accent mb-4" />
              </div>
              <h2 className="text-4xl lg:text-5xl font-heading font-bold text-primary">
                Crafting Excellence Since Years
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                At Krystal Decors, we believe in the transformative power of thoughtful design and meticulous craftsmanship. Based in the heart of Kirti Nagar Industrial Area, New Delhi, we specialize in creating bespoke interiors and custom furniture that reflect your unique personality and lifestyle.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Every project is a journey of collaboration, where your vision meets our expertise to create spaces that inspire, comfort, and elevate everyday living.
              </p>
              <Link to="/about">
                <Button variant="outline" size="lg" className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground font-semibold">
                  Learn More About Us
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
            <div className="relative h-[400px] lg:h-[500px] rounded-lg overflow-hidden shadow-2xl">
              <img
                src="/assets/generated/about-craftsmanship.dim_800x600.jpg"
                alt="Craftsmanship"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 lg:py-32 bg-primary text-primary-foreground scroll-animate">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl lg:text-5xl font-heading font-bold text-primary-foreground mb-6">
              Our Services
            </h2>
            <p className="text-lg text-primary-foreground/80 leading-relaxed">
              From custom furniture to complete interior transformations, we offer comprehensive solutions tailored to your needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 hover:border-accent bg-card/95 backdrop-blur-sm"
              >
                <CardContent className="p-8 text-center space-y-4">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-heading font-semibold text-card-foreground">
                    {service.title}
                  </h3>
                  <p className="text-card-foreground/80 leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/services">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold shadow-lg">
                View All Services
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 lg:py-32 bg-background scroll-animate">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl lg:text-5xl font-heading font-bold text-primary mb-6">
              Featured Projects
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Explore our portfolio of luxurious spaces that showcase our commitment to excellence and attention to detail.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProjects.map((project, index) => (
              <div
                key={index}
                className="group relative h-80 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-primary-foreground translate-y-4 group-hover:translate-y-0 transition-transform">
                  <p className="text-sm font-semibold text-accent mb-1">
                    {project.category}
                  </p>
                  <h3 className="text-xl font-heading font-semibold">
                    {project.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/portfolio">
              <Button size="lg" variant="outline" className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground font-semibold">
                View Full Portfolio
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 lg:py-32 bg-background text-foreground scroll-animate">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl lg:text-5xl font-heading font-bold mb-6 text-primary">
              Client Stories
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Hear what our clients have to say about their experience with Krystal Decors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-card border-border hover:border-accent transition-all hover:shadow-xl">
                <CardContent className="p-8 space-y-4">
                  <Quote className="h-10 w-10 text-accent" />
                  <p className="text-foreground leading-relaxed italic">
                    "{testimonial.quote}"
                  </p>
                  <div className="pt-4 border-t border-border">
                    <p className="font-semibold text-accent">{testimonial.author}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 bg-background scroll-animate">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-4xl lg:text-5xl font-heading font-bold text-primary">
              Ready to Transform Your Space?
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Let's create something magnificent together. Schedule a consultation with our design experts and begin your journey to a luxurious living experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <Link to="/contact">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all hover:scale-105">
                  Schedule Consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <a href="tel:+919876543210">
                <Button size="lg" variant="outline" className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground font-semibold px-8 py-6 text-lg">
                  Call Now
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
