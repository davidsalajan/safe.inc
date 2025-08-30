import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { AlertTriangle, BookOpen } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export function ResourcesSection() {
  const emergencyContacts = [
    { label: "Emergency Services", number: SITE_CONFIG.emergency.services },
    { label: "Child Protection", number: SITE_CONFIG.emergency.childProtection },
    { label: "Kids Helpline", number: SITE_CONFIG.emergency.kidsHelpline }
  ];

  const educationalResources = [
    { 
      title: "Parent & Carer Guides", 
      description: "Age-appropriate safety conversations",
      href: "/resources/parents"
    },
    {
      title: "Educator Resources",
      description: "Classroom activities and lesson plans", 
      href: "/resources/educators"
    },
    {
      title: "Professional Development",
      description: "Training materials and frameworks",
      href: "/resources/professionals"
    }
  ];

  return (
    <section className="py-20 lg:py-32" id="resources">
      <Container>
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Resources & Support
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Access our library of educational materials, guides, and support resources designed for families, educators, and professionals.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Emergency Resources */}
          <div className="glass-card rounded-3xl p-8 space-y-6 border-l-4 border-destructive" data-testid="emergency-resources">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-destructive/20 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-destructive" />
              </div>
              <h3 className="text-xl font-semibold">Emergency Support</h3>
            </div>
            <p className="text-muted-foreground">
              If you're concerned about a child's safety or need immediate help, contact these emergency services.
            </p>
            <div className="space-y-3">
              {emergencyContacts.map((contact, index) => (
                <div key={contact.label} className="flex justify-between items-center p-3 bg-muted rounded-lg" data-testid={`emergency-contact-${index + 1}`}>
                  <span className="font-medium">{contact.label}</span>
                  <a 
                    href={`tel:${contact.number}`} 
                    className="text-destructive font-bold hover:underline focus-ring rounded"
                    data-testid={`emergency-number-${index + 1}`}
                  >
                    {contact.number}
                  </a>
                </div>
              ))}
            </div>
          </div>
          
          {/* Educational Resources */}
          <div className="glass-card rounded-3xl p-8 space-y-6" data-testid="educational-resources">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Educational Materials</h3>
            </div>
            <p className="text-muted-foreground">
              Download guides, activity sheets, and resources for different age groups and contexts.
            </p>
            <div className="space-y-3">
              {educationalResources.map((resource, index) => (
                <Link key={resource.href} href={resource.href} data-testid={`educational-resource-${index + 1}`}>
                  <a className="block p-3 bg-muted rounded-lg hover:bg-muted/80 transition-colors focus-ring">
                    <div className="font-medium">{resource.title}</div>
                    <div className="text-sm text-muted-foreground">{resource.description}</div>
                  </a>
                </Link>
              ))}
            </div>
          </div>
        </div>
        
        <div className="text-center">
          <Button className="glow-effect text-lg px-8 py-6 h-auto" data-testid="browse-all-resources">
            Browse All Resources
          </Button>
        </div>
      </Container>
    </section>
  );
}
