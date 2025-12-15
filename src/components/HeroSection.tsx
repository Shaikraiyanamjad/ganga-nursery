import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import heroImage from "@/assets/hero-nursery.jpg";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Beautiful plant nursery with lush green plants"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/30 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="section-container relative z-10 py-20 md:py-32">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="animate-fade-in-up inline-flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-full px-4 py-2 mb-6">
            <Sparkles className="h-4 w-4 text-secondary" />
            <span className="text-primary-foreground/90 text-sm font-medium">
              Trusted by 1000+ Happy Customers
            </span>
          </div>

          {/* Heading */}
          <h1 className="animate-fade-in-up animation-delay-100 font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-primary-foreground leading-tight mb-6">
            Organic Plants &{" "}
            <span className="text-secondary">Professional</span> Gardening
            Services
          </h1>

          {/* Subheading */}
          <p className="animate-fade-in-up animation-delay-200 text-lg md:text-xl text-primary-foreground/85 leading-relaxed mb-8 max-w-2xl">
            Transform your space with our premium organic plants and expert
            landscaping services. From indoor greenery to complete garden
            makeovers, we bring nature to your doorstep.
          </p>

          {/* CTA Buttons */}
          <div className="animate-fade-in-up animation-delay-300 flex flex-wrap gap-4">
            <Button variant="hero" size="xl" asChild>
              <a href="#plants" className="group">
                Explore Plants
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
            <Button variant="heroOutline" size="xl" asChild>
              <a href="#contact">Contact Us</a>
            </Button>
          </div>

          {/* Stats */}
          <div className="animate-fade-in-up animation-delay-400 flex flex-wrap gap-8 md:gap-12 mt-12 pt-8 border-t border-primary-foreground/20">
            <div>
              <div className="text-3xl md:text-4xl font-display font-bold text-primary-foreground">
                15+
              </div>
              <div className="text-primary-foreground/70 text-sm">
                Years Experience
              </div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-display font-bold text-primary-foreground">
                500+
              </div>
              <div className="text-primary-foreground/70 text-sm">
                Plant Varieties
              </div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-display font-bold text-primary-foreground">
                1000+
              </div>
              <div className="text-primary-foreground/70 text-sm">
                Happy Customers
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
