import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const plantCategories = [
  {
    name: "Indoor Plants",
    description: "Perfect for homes & offices",
    image: "p3.jpeg",
    count: "50+ varieties",
  },
  {
    name: "Outdoor Plants",
    description: "Garden & landscape favorites",
    image: "p4.jpeg",
    count: "80+ varieties",
  },
  {
    name: "Flowering Plants",
    description: "Colorful blooms all year",
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=500&fit=crop",
    count: "100+ varieties",
  },
  {
    name: "Medicinal Plants",
    description: "Ayurvedic & herbal plants",
    image: "https://images.unsplash.com/photo-1515150144380-bca9f1650ed9?w=400&h=500&fit=crop",
    count: "40+ varieties",
  },
  {
    name: "Fruit Plants",
    description: "Grow your own fruits",
    image: "p1.jpeg",
    count: "60+ varieties",
  },
  {
    name: "Decorative Plants",
    description: "Statement pieces for any space",
    image: "p2.jpeg",
    count: "70+ varieties",
  },
];

const PlantsSection = () => {
  return (
    <section id="plants" className="section-padding bg-background">
      <div className="section-container">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-4">
            Our Collection
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Explore Our <span className="text-primary">Plants</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Discover our wide range of healthy, organic plants perfect for every
            space and purpose.
          </p>
        </div>

        {/* Plant Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {plantCategories.map((category, index) => (
            <div
              key={category.name}
              className="group relative overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-all duration-500 card-hover"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <span className="text-secondary/90 text-sm font-medium mb-1">
                  {category.count}
                </span>
                <h3 className="font-display text-2xl font-bold text-primary-foreground mb-2">
                  {category.name}
                </h3>
                <p className="text-primary-foreground/80 text-sm mb-4">
                  {category.description}
                </p>
                <Button
                  variant="heroOutline"
                  size="sm"
                  className="w-fit group/btn"
                  asChild
                >
                  <a href="#contact">
                    View Collection
                    <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                  </a>
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Can't find what you're looking for?
          </p>
          <Button variant="default" size="lg" asChild>
            <a href="#contact">Request Custom Plants</a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PlantsSection;
