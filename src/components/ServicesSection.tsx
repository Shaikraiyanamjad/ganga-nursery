import { Trees, Wrench, Truck, Flower2, Home, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Trees,
    title: "Landscape Gardening",
    description:
      "Complete landscape design and installation for homes, offices, and commercial spaces. We create stunning outdoor environments.",
  },
  {
    icon: Wrench,
    title: "Garden Maintenance",
    description:
      "Regular maintenance services including pruning, fertilizing, pest control, and seasonal care to keep your garden thriving.",
  },
  {
    icon: Truck,
    title: "Plant Supply",
    description:
      "Bulk plant supply for projects of all sizes. We deliver healthy plants directly to your location with care.",
  },
  {
    icon: Flower2,
    title: "Lawn Development",
    description:
      "Professional lawn installation and renovation services. We create lush, green lawns that enhance your outdoor space.",
  },
  {
    icon: Home,
    title: "Home Gardening",
    description:
      "Personalized gardening solutions for residential spaces. From balcony gardens to backyard oases, we do it all.",
  },
  {
    icon: Building2,
    title: "Commercial Gardening",
    description:
      "Large-scale gardening services for hotels, resorts, corporate campuses, and public spaces.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="section-padding bg-secondary/30">
      <div className="section-container">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-4">
            What We Offer
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Our <span className="text-primary">Services</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Professional gardening and landscaping services tailored to your
            needs and budget.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group bg-card rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 border border-border/50 hover:border-primary/30 card-hover"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className="inline-flex items-center justify-center w-14 h-14 bg-secondary rounded-xl mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <service.icon className="h-7 w-7 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>

              {/* Content */}
              <h3 className="font-display text-xl font-bold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button variant="default" size="lg" asChild>
            <a href="#contact">Get Free Consultation</a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
