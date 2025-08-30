import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function CTASection() {
  const handleGetInvolved = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDownloadGuide = () => {
    // TODO: Implement download functionality
    console.log('Download guide clicked');
  };

  return (
    <section className="py-20 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10"></div>
      <Container>
        <div className="relative text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              Join Us in Protecting Children
            </h2>
            <p className="text-xl text-muted-foreground">
              Together, we can build safer communities where every child can thrive. Get involved today through training, resources, or partnership opportunities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={handleGetInvolved}
                className="glow-effect text-lg px-8 py-6 h-auto"
                data-testid="cta-get-involved"
              >
                Get Involved
              </Button>
              <Button 
                variant="outline" 
                onClick={handleDownloadGuide}
                className="text-lg px-8 py-6 h-auto"
                data-testid="cta-download-guide"
              >
                Download Our Guide
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
