import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Sofa, Palette, Building2, Home, Warehouse, Sparkles, ArrowRight, Check } from "lucide-react";

export default function ServicesPage() {
  const services = [
    {
      icon: <Sofa className="h-12 w-12" />,
      title: "Custom Furniture Manufacturing",
      description: "Every piece of furniture we create is a testament to our dedication to quality and customization. From concept sketches to the final polish, we work closely with you to design and build furniture that perfectly fits your space and style.",
      features: [
        "Bespoke design tailored to your specifications",
        "Premium materials: solid wood, veneers, metals, glass",
        "In-house manufacturing for quality control",
        "Wide range of styles: modern, classic, contemporary, traditional",
        "Custom finishes and upholstery options",
        "Furniture for every room: living, dining, bedroom, office",
      ],
    },
    {
      icon: <Palette className="h-12 w-12" />,
      title: "Interior Design Consultation",
      description: "Our design consultants bring expertise, creativity, and a keen eye for detail to every project. We help you envision possibilities, make informed decisions, and create cohesive spaces that reflect your personality and lifestyle.",
      features: [
        "Initial consultation and space assessment",
        "Concept development and mood boards",
        "3D visualization and rendering",
        "Color palette and material selection",
        "Space planning and furniture layout",
        "Lighting design and fixture selection",
      ],
    },
    {
      icon: <Building2 className="h-12 w-12" />,
      title: "Turnkey Interior Projects",
      description: "Experience hassle-free interior transformation with our comprehensive turnkey solutions. We manage every aspect of your project from planning to execution, ensuring a seamless process and stunning results.",
      features: [
        "Complete project management",
        "Design, procurement, and installation",
        "Coordination with contractors and vendors",
        "Timeline and budget management",
        "Quality assurance at every stage",
        "Post-completion support and warranty",
      ],
    },
    {
      icon: <Home className="h-12 w-12" />,
      title: "Residential Interiors",
      description: "Transform your house into a home that truly reflects who you are. Our residential interior services cover everything from single-room makeovers to complete home renovations, creating spaces that are as functional as they are beautiful.",
      features: [
        "Living room and family room design",
        "Kitchen and dining area transformation",
        "Master bedroom and guest room styling",
        "Home office and study room setup",
        "Bathroom renovation and design",
        "Outdoor and balcony spaces",
      ],
    },
    {
      icon: <Warehouse className="h-12 w-12" />,
      title: "Commercial Interiors",
      description: "Create inspiring workspaces that enhance productivity and reflect your brand identity. We specialize in designing commercial interiors that are professional, functional, and aesthetically impressive.",
      features: [
        "Office interior design and planning",
        "Retail space and showroom design",
        "Restaurant and hospitality interiors",
        "Corporate reception and meeting rooms",
        "Co-working space design",
        "Brand-aligned aesthetic and functionality",
      ],
    },
    {
      icon: <Sparkles className="h-12 w-12" />,
      title: "Designer Partitions & Décor Solutions",
      description: "Add character and functionality to your space with our custom partition systems and décor elements. From decorative screens to functional room dividers, we create pieces that serve as both art and utility.",
      features: [
        "Custom partition designs: glass, wood, metal",
        "Decorative wall panels and screens",
        "Acoustic partitions for noise control",
        "Modular and flexible solutions",
        "Lighting-integrated partitions",
        "Complementary décor accessories",
      ],
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-5xl lg:text-6xl font-heading font-bold">
              Our Services
            </h1>
            <p className="text-xl lg:text-2xl font-light leading-relaxed">
              Comprehensive interior design and furniture solutions tailored to transform your vision into reality.
            </p>
          </div>
        </div>
      </section>

      {/* Services Detail */}
      <section className="py-20 lg:py-32 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="space-y-20">
            {services.map((service, index) => (
              <div
                key={index}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <Card
                  className={`border-2 hover:border-accent transition-all hover:shadow-xl ${
                    index % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <CardContent className="p-8 lg:p-12 space-y-6">
                    <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-accent/10 text-accent">
                      {service.icon}
                    </div>
                    <h2 className="text-3xl lg:text-4xl font-heading font-bold text-primary">
                      {service.title}
                    </h2>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>

                <div
                  className={`space-y-4 ${index % 2 === 1 ? "lg:order-1" : ""}`}
                >
                  <h3 className="text-2xl font-heading font-semibold text-primary mb-6">
                    What We Offer:
                  </h3>
                  <ul className="space-y-3">
                    {service.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-start gap-3">
                        <Check className="h-6 w-6 text-accent shrink-0 mt-0.5" />
                        <span className="text-lg text-muted-foreground leading-relaxed">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Overview */}
      <section className="py-20 lg:py-32 bg-muted">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-12">
            <div className="space-y-6">
              <h2 className="text-4xl lg:text-5xl font-heading font-bold text-primary">
                Our Process
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                A seamless journey from initial consultation to project completion and beyond.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { step: "01", title: "Consultation", desc: "Understand your vision and requirements" },
                { step: "02", title: "Design", desc: "Create concepts and 3D visualizations" },
                { step: "03", title: "Execution", desc: "Manufacturing and installation" },
                { step: "04", title: "Delivery", desc: "Final touches and handover" },
              ].map((phase, index) => (
                <Card key={index} className="hover:shadow-xl transition-all border-2 hover:border-accent">
                  <CardContent className="p-6 text-center space-y-3">
                    <div className="text-5xl font-heading font-bold text-accent">
                      {phase.step}
                    </div>
                    <h3 className="text-xl font-heading font-semibold text-primary">
                      {phase.title}
                    </h3>
                    <p className="text-muted-foreground">{phase.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-4xl lg:text-5xl font-heading font-bold">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-primary-foreground/80 leading-relaxed">
              Let's discuss your project and create a customized plan that brings your vision to life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <Link to="/contact">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all hover:scale-105">
                  Schedule Consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/portfolio">
                <Button size="lg" variant="outline" className="border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 font-semibold px-8 py-6 text-lg backdrop-blur-sm">
                  View Our Work
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
