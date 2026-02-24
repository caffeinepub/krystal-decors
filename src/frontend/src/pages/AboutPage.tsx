import { Target, Award, Users, Heart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function AboutPage() {
  const values = [
    {
      icon: <Award className="h-8 w-8" />,
      title: "Excellence",
      description: "We pursue perfection in every detail, ensuring the highest standards of quality and craftsmanship.",
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Passion",
      description: "Our love for design and creation drives us to deliver work that exceeds expectations.",
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Collaboration",
      description: "We work closely with our clients, turning their vision into reality through open communication.",
    },
    {
      icon: <Target className="h-8 w-8" />,
      title: "Innovation",
      description: "We blend traditional craftsmanship with modern design trends to create timeless spaces.",
    },
  ];

  const reasons = [
    "20+ years of combined experience in interior design and furniture manufacturing",
    "In-house manufacturing facility ensuring quality control at every step",
    "Customized solutions tailored to your specific needs and preferences",
    "End-to-end project management from concept to completion",
    "Premium materials sourced from trusted suppliers",
    "Dedicated team of skilled craftsmen and designers",
    "On-time delivery and transparent communication",
    "Post-installation support and maintenance services",
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-5xl lg:text-6xl font-heading font-bold">
              About Krystal Decors
            </h1>
            <p className="text-xl lg:text-2xl font-light leading-relaxed">
              Where craftsmanship meets creativity to transform spaces into magnificent living experiences.
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 lg:py-32 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl lg:text-5xl font-heading font-bold text-primary">
                Our Story
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Founded in the heart of New Delhi's furniture district, Krystal Decors has grown from a small workshop into a full-service interior design and custom furniture manufacturing company trusted by discerning clients across India.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                What sets us apart is our unwavering commitment to quality and our belief that every space tells a story. We don't just design rooms—we create environments that reflect your personality, enhance your lifestyle, and inspire magnificence in everyday living.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Located in Kirti Nagar Industrial Area, we have the unique advantage of being at the epicenter of India's furniture industry, giving us access to the finest materials and skilled artisans while maintaining complete control over our manufacturing process.
              </p>
            </div>
            <div className="relative h-96 lg:h-[500px] rounded-lg overflow-hidden shadow-2xl">
              <img
                src="/assets/generated/about-craftsmanship.dim_800x600.jpg"
                alt="Our craftsmanship"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 lg:py-32 bg-muted">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Card className="border-2 hover:border-accent transition-all hover:shadow-xl">
              <CardContent className="p-8 lg:p-12 space-y-4">
                <Target className="h-12 w-12 text-accent" />
                <h2 className="text-3xl font-heading font-bold text-primary">
                  Our Mission
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  To transform living and working spaces through exceptional design, superior craftsmanship, and personalized service. We strive to create interiors that not only meet functional needs but also inspire and elevate the human experience.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-accent transition-all hover:shadow-xl">
              <CardContent className="p-8 lg:p-12 space-y-4">
                <Award className="h-12 w-12 text-accent" />
                <h2 className="text-3xl font-heading font-bold text-primary">
                  Our Vision
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  To be recognized as India's premier luxury interior design and furniture manufacturing company, known for our innovative designs, impeccable quality, and the ability to bring any vision to life with precision and artistry.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-32 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl lg:text-5xl font-heading font-bold text-primary mb-6">
              Our Values
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              The principles that guide every decision we make and every project we undertake.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card
                key={index}
                className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 hover:border-accent"
              >
                <CardContent className="p-8 text-center space-y-4">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-heading font-semibold text-primary">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 lg:py-32 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-heading font-bold mb-6">
                Why Choose Krystal Decors?
              </h2>
              <p className="text-lg text-primary-foreground/80 leading-relaxed">
                We offer more than just furniture and design—we deliver experiences that last a lifetime.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {reasons.map((reason, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-6 bg-card/10 backdrop-blur-sm rounded-lg hover:bg-card/20 transition-all"
                >
                  <div className="shrink-0 w-8 h-8 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold">
                    {index + 1}
                  </div>
                  <p className="text-primary-foreground/90 leading-relaxed pt-0.5">
                    {reason}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Craftsmanship Philosophy */}
      <section className="py-20 lg:py-32 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl lg:text-5xl font-heading font-bold text-primary mb-12 text-center">
              Our Craftsmanship Philosophy
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="relative h-96 lg:h-[500px] rounded-lg overflow-hidden shadow-2xl">
                <img
                  src="/assets/generated/about-craftsmanship.dim_800x600.jpg"
                  alt="Craftsmanship"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="space-y-6">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  At Krystal Decors, craftsmanship is more than a skill. It is a philosophy that guides every decision we make. We believe that true luxury lies in the details: the perfect joint, the flawless finish, the harmonious proportion.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Our craftsmen are artists in their own right, bringing years of experience and a deep respect for materials and techniques. They understand that furniture and interiors are not just objects, but companions in daily life that should inspire joy and comfort for generations.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  This commitment to excellence extends to every aspect of our work. From the selection of premium materials to the final quality inspection, we take pride in creating pieces that stand the test of time in both durability and design.
                </p>
                <p className="text-lg text-accent font-semibold italic">
                  Excellence is not a skill, it is an attitude that permeates everything we create.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
