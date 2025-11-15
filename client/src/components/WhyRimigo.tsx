import { Award, DollarSign, Headphones, ShieldCheck } from "lucide-react";

const benefits = [
  {
    icon: Award,
    title: "Expert Curated",
    description: "Handpicked experiences by travel experts who know their destinations inside out",
  },
  {
    icon: DollarSign,
    title: "Best Price Guarantee",
    description: "Competitive pricing with transparent costs and no hidden fees",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Round-the-clock assistance to ensure your journey is smooth and worry-free",
  },
  {
    icon: ShieldCheck,
    title: "Secure Booking",
    description: "Protected transactions and verified experiences for your peace of mind",
  },
];

export function WhyRimigo() {
  return (
    <section className="py-16 md:py-24 lg:py-32 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 
            className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 tracking-tight"
            data-testid="text-why-rimigo-headline"
          >
            Why Choose Rimigo
          </h2>
          <p 
            className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto"
            data-testid="text-why-rimigo-subheadline"
          >
            Your trusted partner in creating unforgettable travel memories
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {benefits.map((benefit, index) => (
            <div key={index} className="text-center" data-testid={`benefit-${index}`}>
              {/* Icon Container */}
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
                <benefit.icon className="w-8 h-8 text-primary" aria-hidden="true" />
              </div>

              {/* Title */}
              <h3 
                className="text-xl font-semibold text-foreground mb-2"
                data-testid={`text-benefit-title-${index}`}
              >
                {benefit.title}
              </h3>

              {/* Description */}
              <p 
                className="text-base text-muted-foreground max-w-xs mx-auto"
                data-testid={`text-benefit-description-${index}`}
              >
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
