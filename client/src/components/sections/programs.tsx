import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { BookOpen, Users, Globe } from "lucide-react";

export function ProgramsSection() {
  const programs = [
    {
      title: "Protective Behaviours",
      description: "Teaching children and adults about personal safety, body safety, and how to recognise and respond to unsafe situations.",
      icon: BookOpen,
      color: "primary"
    },
    {
      title: "Professional Training", 
      description: "Comprehensive training for educators, healthcare workers, and community members on child protection and trauma-informed care.",
      icon: Users,
      color: "accent"
    },
    {
      title: "Community Outreach",
      description: "Building safer communities through awareness campaigns, educational workshops, and community partnerships.",
      icon: Globe,
      color: "primary"
    }
  ];

  return (
    <section className="py-20 lg:py-32" id="programs">
      <Container>
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Our Programs
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Evidence-based programs designed to educate, prevent, and protect children across Australia.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => {
            const IconComponent = program.icon;
            const colorClass = program.color === "primary" ? "text-primary bg-primary/20" : "text-accent bg-accent/20";
            
            return (
              <div 
                key={program.title}
                className="glass-card rounded-3xl p-8 space-y-6 hover:scale-105 transition-transform duration-200 glow-effect"
                data-testid={`program-${index + 1}`}
              >
                <div className={`w-12 h-12 ${colorClass} rounded-xl flex items-center justify-center`}>
                  <IconComponent className="w-6 h-6" />
                </div>
                <div className="space-y-3">
                  <h3 className="text-xl font-semibold">{program.title}</h3>
                  <p className="text-muted-foreground">
                    {program.description}
                  </p>
                </div>
                <Button 
                  variant="link" 
                  className="text-primary hover:text-primary/80 p-0 h-auto font-medium"
                  data-testid={`program-learn-more-${index + 1}`}
                >
                  Learn more →
                </Button>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
