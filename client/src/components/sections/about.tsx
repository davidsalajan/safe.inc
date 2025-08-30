import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

export function AboutSection() {
  const features = [
    {
      title: "Evidence-Based Approach",
      description: "All our programs are grounded in research and continuously evaluated to ensure maximum effectiveness."
    },
    {
      title: "National Reach", 
      description: "Operating across all states and territories, bringing child protection education to every corner of Australia."
    },
    {
      title: "Collaborative Impact",
      description: "Working with schools, families, and communities to create comprehensive protection networks."
    }
  ];

  const stats = [
    { value: "500K+", label: "Children Educated", color: "primary" },
    { value: "15K+", label: "Professionals Trained", color: "accent" },
    { value: "8", label: "States & Territories", color: "primary" },
    { value: "25+", label: "Years Experience", color: "accent" }
  ];

  return (
    <section className="py-20 lg:py-32 bg-muted/30" id="about">
      <Container>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
                About SAFE
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                For over 25 years, SAFE has been at the forefront of child protection in Australia, developing innovative programs and resources that have helped protect hundreds of thousands of children.
              </p>
            </div>
            
            <div className="space-y-6">
              {features.map((feature, index) => (
                <div key={feature.title} className="flex items-start space-x-4" data-testid={`feature-${index + 1}`}>
                  <div className={`w-8 h-8 ${index % 2 === 0 ? 'bg-primary/20' : 'bg-accent/20'} rounded-lg flex items-center justify-center flex-shrink-0 mt-1`}>
                    <Check className={`w-4 h-4 ${index % 2 === 0 ? 'text-primary' : 'text-accent'}`} />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            
            <Button className="glow-effect text-lg px-8 py-6 h-auto" data-testid="read-our-story">
              Read Our Story
            </Button>
          </div>
          
          <div className="relative">
            {/* Educational infographic placeholder */}
            <div className="glass-card rounded-3xl p-8 space-y-6" data-testid="impact-stats">
              <h3 className="text-xl font-semibold text-center">Our Impact</h3>
              
              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat, index) => (
                  <div key={stat.label} className="text-center space-y-2" data-testid={`stat-${index + 1}`}>
                    <div className={`text-3xl font-bold ${stat.color === 'primary' ? 'text-primary' : 'text-accent'}`}>
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
