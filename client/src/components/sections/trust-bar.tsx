import { Container } from "@/components/ui/container";

export function TrustBarSection() {
  const partners = [
    "Partner 1",
    "Partner 2", 
    "Partner 3",
    "Partner 4"
  ];

  return (
    <section className="py-12 border-b border-border">
      <Container>
        <div className="text-center space-y-8">
          <h2 className="text-sm font-medium text-muted-foreground tracking-wide uppercase">
            Trusted by Leading Organisations
          </h2>
          
          {/* Partner logos placeholder */}
          <div className="flex items-center justify-center space-x-8 sm:space-x-12 opacity-60">
            {partners.map((partner, index) => (
              <div 
                key={partner}
                className="h-12 w-24 bg-muted rounded-lg flex items-center justify-center text-xs font-medium text-muted-foreground"
                data-testid={`partner-${index + 1}`}
              >
                {partner}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
