import { Leaf, Heart, Award, Users } from "lucide-react";

const features = [
  {
    icon: Leaf,
    title: "100% Organic",
    description: "All our plants are grown organically without harmful chemicals",
  },
  {
    icon: Heart,
    title: "Passion for Plants",
    description: "We love what we do and it shows in every plant we nurture",
  },
  {
    icon: Award,
    title: "Quality Assured",
    description: "Every plant passes our strict quality checks before sale",
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "Our skilled gardeners bring years of expertise to your projects",
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="section-padding bg-card leaf-pattern">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div>
            <span className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-4">
              About Us
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Growing Green Dreams Since{" "}
              <span className="text-primary">2008</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Ganga Nursery has been serving Sangareddy and surrounding areas
              with premium quality organic plants and professional gardening
              services for over 15 years. Our commitment to sustainable
              practices and customer satisfaction has made us a trusted name in
              the industry.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Whether you're looking to add a touch of green to your home,
              transform your office space, or create a beautiful landscape for
              your commercial property, our expert team is here to help you
              every step of the way.
            </p>

            {/* Feature Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div
                  key={feature.title}
                  className="flex items-start gap-3 p-4 bg-background rounded-xl shadow-sm hover:shadow-md transition-shadow"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex-shrink-0 bg-secondary rounded-lg p-2">
                    <feature.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">
                      {feature.title}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image Grid */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src="a4.jpeg"
                    alt="Indoor plants at nursery"
                    className="w-full h-48 object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src="a1.jpeg"
                    alt="Garden landscaping"
                    className="w-full h-64 object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src="a5.jpeg"
                    alt="Potted plants"
                    className="w-full h-64 object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src="a3.jpeg"
                    alt="Flowering plants"
                    className="w-full h-48 object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-4 -left-4 bg-primary text-primary-foreground rounded-2xl p-4 shadow-lg">
              <div className="text-3xl font-display font-bold">15+</div>
              <div className="text-sm opacity-90">Years of Trust</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
