import { useState } from "react";
import { Button } from "@/components/ui/button";

type Category = "All" | "Living Room" | "Dining" | "Bedroom" | "Commercial" | "Custom Furniture" | "Decor & Partitions";

interface Project {
  id: number;
  image: string;
  title: string;
  category: Category;
  description: string;
}

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const categories: Category[] = [
    "All",
    "Living Room",
    "Dining",
    "Bedroom",
    "Commercial",
    "Custom Furniture",
    "Decor & Partitions",
  ];

  const projects: Project[] = [
    {
      id: 1,
      image: "/assets/generated/portfolio-living-room-1.dim_800x600.jpg",
      title: "Modern Luxury Living Room",
      category: "Living Room",
      description: "A sophisticated living space featuring custom furniture and elegant design elements.",
    },
    {
      id: 2,
      image: "/assets/generated/portfolio-living-room-2.dim_800x600.jpg",
      title: "Contemporary Living Space",
      category: "Living Room",
      description: "Clean lines and neutral tones create a timeless and inviting atmosphere.",
    },
    {
      id: 3,
      image: "/assets/generated/portfolio-dining-1.dim_800x600.jpg",
      title: "Elegant Dining Room",
      category: "Dining",
      description: "A stunning dining area designed for memorable gatherings and celebrations.",
    },
    {
      id: 4,
      image: "/assets/generated/portfolio-dining-2.dim_800x600.jpg",
      title: "Family Dining Space",
      category: "Dining",
      description: "Warm and welcoming dining room perfect for family meals and entertaining.",
    },
    {
      id: 5,
      image: "/assets/generated/portfolio-bedroom-1.dim_800x600.jpg",
      title: "Serene Master Bedroom",
      category: "Bedroom",
      description: "A tranquil retreat featuring custom-built furniture and luxurious finishes.",
    },
    {
      id: 6,
      image: "/assets/generated/portfolio-bedroom-2.dim_800x600.jpg",
      title: "Contemporary Bedroom Suite",
      category: "Bedroom",
      description: "Modern design meets comfort in this beautifully appointed bedroom.",
    },
    {
      id: 7,
      image: "/assets/generated/portfolio-commercial-1.dim_800x600.jpg",
      title: "Executive Office Design",
      category: "Commercial",
      description: "Professional workspace designed to inspire productivity and impress clients.",
    },
    {
      id: 8,
      image: "/assets/generated/portfolio-commercial-2.dim_800x600.jpg",
      title: "Modern Office Interior",
      category: "Commercial",
      description: "Sleek and functional commercial space with brand-aligned aesthetics.",
    },
    {
      id: 9,
      image: "/assets/generated/furniture-sofa-1.dim_800x600.jpg",
      title: "Custom Luxury Sofa",
      category: "Custom Furniture",
      description: "Handcrafted sofa with premium upholstery and attention to detail.",
    },
    {
      id: 10,
      image: "/assets/generated/furniture-dining-table-1.dim_800x600.jpg",
      title: "Designer Dining Table",
      category: "Custom Furniture",
      description: "Bespoke dining table crafted from premium materials.",
    },
    {
      id: 11,
      image: "/assets/generated/furniture-chair-1.dim_800x600.jpg",
      title: "Elegant Accent Chair",
      category: "Custom Furniture",
      description: "Statement piece combining comfort with artistic design.",
    },
    {
      id: 12,
      image: "/assets/generated/portfolio-partition-1.dim_800x600.jpg",
      title: "Decorative Room Partition",
      category: "Decor & Partitions",
      description: "Custom-designed partition that serves as both function and art.",
    },
  ];

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-5xl lg:text-6xl font-heading font-bold">
              Our Portfolio
            </h1>
            <p className="text-xl lg:text-2xl font-light leading-relaxed">
              Explore our collection of luxury interiors and custom furniture that showcase our commitment to excellence.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Buttons */}
      <section className="py-12 bg-muted sticky top-20 z-40 shadow-md">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? "default" : "outline"}
                onClick={() => setActiveCategory(category)}
                className={`font-semibold transition-all ${
                  activeCategory === category
                    ? "bg-accent text-accent-foreground hover:bg-accent/90"
                    : "border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                }`}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group relative h-96 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/70 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-primary-foreground translate-y-8 group-hover:translate-y-0 transition-transform">
                  <p className="text-sm font-semibold text-accent mb-2 uppercase tracking-wide">
                    {project.category}
                  </p>
                  <h3 className="text-xl lg:text-2xl font-heading font-semibold mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-primary-foreground/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {project.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-2xl text-muted-foreground">
                No projects found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-4xl lg:text-5xl font-heading font-bold">
              Let's Create Your Dream Space
            </h2>
            <p className="text-xl text-primary-foreground/80 leading-relaxed">
              Ready to start your own transformation? Contact us today for a personalized consultation.
            </p>
            <div className="pt-6">
              <a href="/contact">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all hover:scale-105">
                  Get Started
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
