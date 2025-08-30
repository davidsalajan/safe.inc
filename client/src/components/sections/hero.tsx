import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function HeroSection() {
  const handleGetHelp = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleLearnMore = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden py-20 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-br from-ink-bg via-ink-surface to-ink-elevate"></div>
      <div className="absolute inset-0 opacity-30">
        {/* Constellation pattern background */}
        <svg className="w-full h-full" viewBox="0 0 1000 600" fill="none" aria-hidden="true">
          <circle cx="100" cy="100" r="2" fill="currentColor" className="text-ink-brand opacity-60"/>
          <circle cx="300" cy="150" r="1.5" fill="currentColor" className="text-ink-accent opacity-40"/>
          <circle cx="500" cy="200" r="2" fill="currentColor" className="text-ink-brand opacity-50"/>
          <circle cx="700" cy="120" r="1" fill="currentColor" className="text-ink-muted opacity-30"/>
          <circle cx="900" cy="180" r="1.5" fill="currentColor" className="text-ink-accent opacity-50"/>
          <line x1="100" y1="100" x2="300" y2="150" stroke="currentColor" strokeWidth="0.5" className="text-ink-brand opacity-20"/>
          <line x1="300" y1="150" x2="500" y2="200" stroke="currentColor" strokeWidth="0.5" className="text-ink-accent opacity-20"/>
          <line x1="500" y1="200" x2="700" y2="120" stroke="currentColor" strokeWidth="0.5" className="text-ink-brand opacity-20"/>
        </svg>
      </div>
      
      <Container>
        <div className="relative grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <div className="space-y-8 animate-slide-up">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-none">
                Protecting Children,<br/>
                <span className="bg-gradient-to-r from-ink-brand to-ink-accent bg-clip-text text-transparent">
                  Building Safer Communities
                </span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed">
                SAFE is Australia's leading child protection organisation, providing evidence-based education, resources, and support to keep children safe from harm.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={handleGetHelp}
                className="glow-effect text-lg px-8 py-6 h-auto"
                data-testid="hero-get-help"
              >
                Get Help Now
              </Button>
              <Button 
                variant="outline" 
                onClick={handleLearnMore}
                className="text-lg px-8 py-6 h-auto"
                data-testid="hero-learn-more"
              >
                Learn More
              </Button>
            </div>
            
            {/* Trust indicators */}
            <div className="flex items-center space-x-6 pt-8">
              <div className="text-sm text-muted-foreground">
                <div className="font-semibold text-foreground">25+ Years</div>
                <div>Experience</div>
              </div>
              <div className="w-px h-8 bg-border"></div>
              <div className="text-sm text-muted-foreground">
                <div className="font-semibold text-foreground">500,000+</div>
                <div>Children Protected</div>
              </div>
              <div className="w-px h-8 bg-border"></div>
              <div className="text-sm text-muted-foreground">
                <div className="font-semibold text-foreground">National</div>
                <div>Coverage</div>
              </div>
            </div>
          </div>
          
          {/* Right: Illustrative Card */}
          <div className="relative">
            <div className="glass-card rounded-3xl p-8 space-y-6 animate-fade-in" data-testid="hero-network-card">
              {/* Network visualization */}
              <div className="aspect-square bg-gradient-to-br from-ink-surface to-ink-elevate rounded-2xl p-6 flex items-center justify-center">
                <svg className="w-full h-full max-w-64" viewBox="0 0 200 200" fill="none" aria-label="Connected protection network visualization">
                  {/* Central node */}
                  <circle cx="100" cy="100" r="20" fill="currentColor" className="text-ink-brand"/>
                  <text x="100" y="105" textAnchor="middle" className="text-xs font-semibold fill-ink-bg">SAFE</text>
                  
                  {/* Surrounding nodes */}
                  <circle cx="60" cy="60" r="12" fill="currentColor" className="text-ink-accent opacity-80"/>
                  <text x="60" y="65" textAnchor="middle" className="text-xs fill-ink-bg">Schools</text>
                  
                  <circle cx="140" cy="60" r="12" fill="currentColor" className="text-ink-accent opacity-80"/>
                  <text x="140" y="65" textAnchor="middle" className="text-xs fill-ink-bg">Families</text>
                  
                  <circle cx="60" cy="140" r="12" fill="currentColor" className="text-ink-accent opacity-80"/>
                  <text x="60" y="145" textAnchor="middle" className="text-xs fill-ink-bg">Carers</text>
                  
                  <circle cx="140" cy="140" r="12" fill="currentColor" className="text-ink-accent opacity-80"/>
                  <text x="140" y="145" textAnchor="middle" className="text-xs fill-ink-bg">Orgs</text>
                  
                  {/* Connection lines */}
                  <line x1="100" y1="100" x2="60" y2="60" stroke="currentColor" strokeWidth="2" className="text-ink-brand opacity-50"/>
                  <line x1="100" y1="100" x2="140" y2="60" stroke="currentColor" strokeWidth="2" className="text-ink-brand opacity-50"/>
                  <line x1="100" y1="100" x2="60" y2="140" stroke="currentColor" strokeWidth="2" className="text-ink-brand opacity-50"/>
                  <line x1="100" y1="100" x2="140" y2="140" stroke="currentColor" strokeWidth="2" className="text-ink-brand opacity-50"/>
                </svg>
              </div>
              
              <div className="text-center space-y-2">
                <h3 className="text-lg font-semibold">Connected Protection Network</h3>
                <p className="text-sm text-muted-foreground">
                  Building connections between families, schools, and communities to create safer environments for children.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
