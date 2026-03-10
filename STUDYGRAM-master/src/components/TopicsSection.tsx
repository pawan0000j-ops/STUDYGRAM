import { Bird, Home, Heart, Egg, Wheat, Thermometer } from "lucide-react";

const topics = [
  {
    icon: Bird,
    title: "Poultry Breeds",
    description: "Explore different chicken breeds, their characteristics, and which ones suit your farming goals.",
    color: "bg-primary",
  },
  {
    icon: Wheat,
    title: "Feeding & Nutrition",
    description: "Learn about balanced diets, feed formulations, and nutritional requirements for healthy birds.",
    color: "bg-secondary",
  },
  {
    icon: Home,
    title: "Housing & Equipment",
    description: "Design efficient poultry houses with proper ventilation, lighting, and modern equipment.",
    color: "bg-primary",
  },
  {
    icon: Heart,
    title: "Health Management",
    description: "Prevent diseases, understand vaccinations, and maintain biosecurity on your farm.",
    color: "bg-secondary",
  },
  {
    icon: Egg,
    title: "Egg Production",
    description: "Maximize egg production with proper layer management and quality control techniques.",
    color: "bg-primary",
  },
  {
    icon: Thermometer,
    title: "Brooding & Care",
    description: "Master chick brooding, temperature management, and early-stage care for healthy growth.",
    color: "bg-secondary",
  },
];

const TopicsSection = () => {
  return (
    <section id="topics" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium rounded-full bg-primary/10 text-primary">
            Learn & Grow
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Comprehensive Poultry Knowledge
          </h2>
          <p className="text-lg text-muted-foreground">
            Dive into our expertly crafted topics covering every aspect of poultry farming,
            from beginner fundamentals to advanced techniques.
          </p>
        </div>

        {/* Topics Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {topics.map((topic, index) => (
            <article
              key={topic.title}
              className="group relative bg-card rounded-xl p-6 md:p-8 shadow-card hover:shadow-2xl transition-all duration-300 border border-border hover:border-primary/20 cursor-pointer overflow-hidden transform hover:scale-105"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Decorative gradient */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary/5 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className={`w-14 h-14 rounded-xl ${topic.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <topic.icon className="w-7 h-7 text-primary-foreground" />
              </div>

              <h3 className="font-display text-xl md:text-2xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors duration-200">
                {topic.title}
              </h3>

              <p className="text-muted-foreground leading-relaxed">
                {topic.description}
              </p>

              <div className="mt-5 flex items-center text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span>Learn more</span>
                <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopicsSection;
