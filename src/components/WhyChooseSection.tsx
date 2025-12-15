import { Leaf, IndianRupee, Users, MapPin, CheckCircle2 } from "lucide-react";

const reasons = [
  {
    icon: Leaf,
    title: "Organic & Healthy Plants",
    description:
      "All our plants are grown using organic methods, ensuring they're healthy, pest-free, and safe for your family.",
    highlights: ["Chemical-free", "Pest-resistant", "Long-lasting"],
  },
  {
    icon: IndianRupee,
    title: "Affordable Pricing",
    description:
      "Quality doesn't have to be expensive. We offer competitive prices without compromising on plant health.",
    highlights: ["Best rates", "Bulk discounts", "Flexible packages"],
  },
  {
    icon: Users,
    title: "Expert Gardeners",
    description:
      "Our team of experienced horticulturists and gardeners bring expertise and passion to every project.",
    highlights: ["15+ years experience", "Trained professionals", "Dedicated support"],
  },
  {
    icon: MapPin,
    title: "Local Trusted Nursery",
    description:
      "As a local business, we understand the climate and soil conditions of Telangana, ensuring plants thrive here.",
    highlights: ["Local expertise", "Quick delivery", "Community trust"],
  },
];

const WhyChooseSection = () => {
  return (
    <section className="section-padding bg-primary text-primary-foreground">
      <div className="section-container">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block text-secondary font-semibold text-sm uppercase tracking-wider mb-4">
            Why Choose Us
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            The Ganga Nursery <span className="text-secondary">Advantage</span>
          </h2>
          <p className="text-primary-foreground/80 text-lg">
            Here's what sets us apart from the rest and makes us the preferred
            choice for plant lovers.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid sm:grid-cols-2 gap-6 lg:gap-8">
          {reasons.map((reason, index) => (
            <div
              key={reason.title}
              className="group bg-primary-foreground/5 backdrop-blur-sm rounded-2xl p-6 lg:p-8 border border-primary-foreground/10 hover:bg-primary-foreground/10 transition-all duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className="flex-shrink-0 inline-flex items-center justify-center w-12 h-12 bg-secondary/20 rounded-xl group-hover:scale-110 transition-transform">
                  <reason.icon className="h-6 w-6 text-secondary" />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="font-display text-xl lg:text-2xl font-bold mb-2">
                    {reason.title}
                  </h3>
                  <p className="text-primary-foreground/75 mb-4 leading-relaxed">
                    {reason.description}
                  </p>

                  {/* Highlights */}
                  <div className="flex flex-wrap gap-2">
                    {reason.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="inline-flex items-center gap-1.5 text-sm text-secondary bg-secondary/10 px-3 py-1 rounded-full"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
