import { CheckCircle } from "lucide-react";

const features = [
  "Expert-curated educational content",
  "Step-by-step practical guides",
  "Updated with latest farming practices",
  "Community of fellow farmers",
  "Completely free to access",
];

const AboutSection = () => {
  return (
    <section id="about" className="py-20 md:py-28 bg-muted">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div>
            <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium rounded-full bg-secondary/20 text-secondary">
              About Study Gram
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
              Empowering Farmers with
              <span className="text-primary"> Knowledge</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Study Gram was created with a simple mission: to make quality poultry farming 
              education accessible to everyone. Whether you're starting your first backyard 
              flock or managing a commercial farm, we provide the knowledge you need to succeed.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Our content is developed by experienced poultry scientists, veterinarians, 
              and successful farmers who share their practical insights and proven techniques.
            </p>

            {/* Feature List */}
            <ul className="space-y-4">
              {features.map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-foreground font-medium">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Visual Element */}
          <div className="relative">
            <div className="relative bg-card rounded-2xl p-8 shadow-elevated border border-border">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-6 bg-primary/5 rounded-xl">
                  <div className="text-4xl font-display font-bold text-primary mb-2">50+</div>
                  <div className="text-sm text-muted-foreground">In-depth Topics</div>
                </div>
                <div className="text-center p-6 bg-secondary/10 rounded-xl">
                  <div className="text-4xl font-display font-bold text-secondary mb-2">100+</div>
                  <div className="text-sm text-muted-foreground">Practical Guides</div>
                </div>
                <div className="text-center p-6 bg-secondary/10 rounded-xl">
                  <div className="text-4xl font-display font-bold text-secondary mb-2">10k+</div>
                  <div className="text-sm text-muted-foreground">Active Learners</div>
                </div>
                <div className="text-center p-6 bg-primary/5 rounded-xl">
                  <div className="text-4xl font-display font-bold text-primary mb-2">24/7</div>
                  <div className="text-sm text-muted-foreground">Access Anytime</div>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-warm rounded-full opacity-20 blur-2xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-primary rounded-full opacity-20 blur-2xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
