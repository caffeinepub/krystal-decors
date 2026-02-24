import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

interface FurnitureItem {
  id: number;
  image: string;
  title: string;
  category: string;
  description: string;
}

export default function FurniturePage() {
  const furnitureCategories = [
    {
      title: "Sofas & Seating",
      description: "Luxurious sofas, sectionals, and accent chairs crafted for comfort and style.",
    },
    {
      title: "Dining Tables",
      description: "Elegant dining tables in various sizes and styles to suit your space.",
    },
    {
      title: "Chairs",
      description: "Statement chairs that combine ergonomic design with aesthetic appeal.",
    },
    {
      title: "Consoles & Storage",
      description: "Functional and beautiful storage solutions for every room.",
    },
    {
      title: "Bedroom Furniture",
      description: "Custom beds, wardrobes, and nightstands for your perfect retreat.",
    },
    {
      title: "Décor Accessories",
      description: "Finishing touches that complete your interior design vision.",
    },
  ];

  const featuredFurniture: FurnitureItem[] = [
    {
      id: 1,
      image: "/assets/generated/furniture-sofa-1.dim_800x600.jpg",
      title: "Luxury Velvet Sofa",
      category: "Sofas",
      description: "Handcrafted sofa with premium velvet upholstery and solid wood frame.",
    },
    {
      id: 2,
      image: "/assets/generated/furniture-dining-table-1.dim_800x600.jpg",
      title: "Designer Dining Table",
      category: "Dining",
      description: "Contemporary dining table perfect for hosting memorable gatherings.",
    },
    {
      id: 3,
      image: "/assets/generated/furniture-chair-1.dim_800x600.jpg",
      title: "Elegant Accent Chair",
      category: "Seating",
      description: "Statement chair featuring unique design and superior craftsmanship.",
    },
    {
      id: 4,
      image: "/assets/generated/furniture-console-1.dim_800x600.jpg",
      title: "Modern Console Table",
      category: "Consoles",
      description: "Sleek console with clean lines and functional design.",
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-5xl lg:text-6xl font-heading font-bold">
              Custom Furniture Collection
            </h1>
            <p className="text-xl lg:text-2xl font-light leading-relaxed">
              Bespoke furniture pieces crafted with precision and designed to elevate your living spaces.
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="text-4xl font-heading font-bold text-primary">
              Where Art Meets Function
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Every piece of furniture we create is a unique work of art, meticulously crafted in our workshop in Kirti Nagar. We combine traditional woodworking techniques with modern design sensibilities to create furniture that stands the test of time.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              From the selection of premium materials to the final finishing touches, we ensure that each piece meets the highest standards of quality and craftsmanship. Our custom furniture is not just functional—it is an investment in beauty, comfort, and lasting value.
            </p>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl lg:text-5xl font-heading font-bold text-primary mb-6">
              Furniture Categories
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Explore our diverse range of custom furniture options for every room and style.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {furnitureCategories.map((category, index) => (
              <Card
                key={index}
                className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 hover:border-accent cursor-pointer"
              >
                <CardContent className="p-8 space-y-4">
                  <h3 className="text-2xl font-heading font-semibold text-primary group-hover:text-accent transition-colors">
                    {category.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {category.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Furniture */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl lg:text-5xl font-heading font-bold text-primary mb-6">
              Featured Pieces
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              A curated selection of our custom furniture showcasing exceptional design and craftsmanship.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredFurniture.map((item) => (
              <Card
                key={item.id}
                className="group overflow-hidden hover:shadow-2xl transition-all duration-300 border-2 hover:border-accent"
              >
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-4 py-2 rounded-full text-sm font-semibold">
                    {item.category}
                  </div>
                </div>
                <CardContent className="p-8 space-y-3">
                  <h3 className="text-2xl font-heading font-semibold text-primary">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Customization Options */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-heading font-bold mb-6">
                Endless Customization
              </h2>
              <p className="text-xl text-primary-foreground/80 leading-relaxed">
                Your furniture, your way. We offer complete customization to match your vision.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: "Materials",
                  items: ["Solid wood", "Premium veneers", "Metal accents", "Glass elements", "Leather & fabrics"],
                },
                {
                  title: "Finishes",
                  items: ["Natural wood", "Lacquer", "Matte & gloss", "Custom colors", "Distressed effects"],
                },
                {
                  title: "Dimensions",
                  items: ["Custom sizing", "Space-specific", "Modular options", "Height adjustments", "Expandable designs"],
                },
              ].map((option, index) => (
                <Card key={index} className="bg-card/10 backdrop-blur-sm border-primary-foreground/20 hover:border-accent transition-all">
                  <CardContent className="p-6 space-y-4">
                    <h3 className="text-2xl font-heading font-semibold text-accent">
                      {option.title}
                    </h3>
                    <ul className="space-y-2">
                      {option.items.map((item, i) => (
                        <li key={i} className="text-primary-foreground/90 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-12">
            <div className="space-y-6">
              <h2 className="text-4xl lg:text-5xl font-heading font-bold text-primary">
                Our Furniture Creation Process
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                From concept to completion, we ensure excellence at every step.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              {[
                { num: "1", title: "Consultation", desc: "Discuss your needs and preferences" },
                { num: "2", title: "Design", desc: "Create detailed sketches and specs" },
                { num: "3", title: "Material Selection", desc: "Choose premium materials" },
                { num: "4", title: "Crafting", desc: "Expert artisans build your piece" },
                { num: "5", title: "Delivery", desc: "Installation and finishing" },
              ].map((step, index) => (
                <div key={index} className="relative text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent text-accent-foreground text-2xl font-heading font-bold mb-4">
                    {step.num}
                  </div>
                  <h3 className="text-lg font-heading font-semibold text-primary mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 bg-muted">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-4xl lg:text-5xl font-heading font-bold text-primary">
              Ready to Create Your Custom Furniture?
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Let's bring your vision to life with furniture that is uniquely yours.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <Link to="/contact">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all hover:scale-105">
                  Request a Quote
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/portfolio">
                <Button size="lg" variant="outline" className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground font-semibold px-8 py-6 text-lg">
                  View Portfolio
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
