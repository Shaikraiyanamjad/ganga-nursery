import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Rajesh Kumar",
    location: "Sangareddy",
    rating: 5,
    text: "Ganga Nursery transformed my backyard into a beautiful garden. Their team is professional, and the plants they provided are thriving even after a year. Highly recommended!",
    avatar: "RK",
  },
  {
    name: "Priya Sharma",
    location: "Hyderabad",
    rating: 5,
    text: "I bought indoor plants for my new apartment, and the quality is exceptional. The staff was very helpful in suggesting the right plants for my space. Will definitely buy again.",
    avatar: "PS",
  },
  {
    name: "Mohammed Ali",
    location: "Medak",
    rating: 5,
    text: "We hired Ganga Nursery for our corporate office landscaping. The result exceeded our expectations. The maintenance team is also very responsive and professional.",
    avatar: "MA",
  },
  {
    name: "Lakshmi Devi",
    location: "Sangareddy",
    rating: 5,
    text: "Best nursery in the area! They have a great variety of medicinal plants. The owner is very knowledgeable and gives excellent care tips. My tulsi and neem plants are growing beautifully.",
    avatar: "LD",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="section-padding bg-background">
      <div className="section-container">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-4">
            Testimonials
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            What Our <span className="text-primary">Customers Say</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Don't just take our word for it. Here's what our valued customers
            have to say about us.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className="relative bg-card rounded-2xl p-6 lg:p-8 shadow-sm hover:shadow-lg transition-all duration-300 border border-border/50"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 text-secondary/20">
                <Quote className="h-12 w-12" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 fill-accent text-accent"
                  />
                ))}
              </div>

              {/* Text */}
              <p className="text-foreground/80 leading-relaxed mb-6 relative z-10">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-semibold text-foreground">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.location}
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

export default TestimonialsSection;
