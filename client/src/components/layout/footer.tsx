import { Link } from "wouter";
import { Container } from "@/components/ui/container";
import { BRAND, SITE_CONFIG } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30" role="contentinfo">
      <Container>
        <div className="py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand & Description */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center font-bold text-primary-foreground">
                  S
                </div>
                <span className="text-xl font-bold">{BRAND.name}</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Protecting children and building safer communities across Australia for over 25 years.
              </p>
              <div className="text-sm text-muted-foreground">
                <div>ABN: {SITE_CONFIG.legal.abn}</div>
                {SITE_CONFIG.legal.registeredCharity && <div>Registered Charity</div>}
              </div>
            </div>
            
            {/* Programs */}
            <div className="space-y-4">
              <h3 className="font-semibold">Programs</h3>
              <nav className="space-y-2" role="navigation" aria-label="Programs">
                <Link href="/programs/protective-behaviours" className="block text-sm text-muted-foreground hover:text-foreground transition-colors focus-ring rounded" data-testid="footer-protective-behaviours">
                  Protective Behaviours
                </Link>
                <Link href="/programs/professional-training" className="block text-sm text-muted-foreground hover:text-foreground transition-colors focus-ring rounded" data-testid="footer-professional-training">
                  Professional Training
                </Link>
                <Link href="/programs/community-outreach" className="block text-sm text-muted-foreground hover:text-foreground transition-colors focus-ring rounded" data-testid="footer-community-outreach">
                  Community Outreach
                </Link>
                <Link href="/programs/research" className="block text-sm text-muted-foreground hover:text-foreground transition-colors focus-ring rounded" data-testid="footer-research">
                  Research & Development
                </Link>
              </nav>
            </div>
            
            {/* Resources */}
            <div className="space-y-4">
              <h3 className="font-semibold">Resources</h3>
              <nav className="space-y-2" role="navigation" aria-label="Resources">
                <Link href="/resources/parents" className="block text-sm text-muted-foreground hover:text-foreground transition-colors focus-ring rounded" data-testid="footer-parents">
                  For Parents & Carers
                </Link>
                <Link href="/resources/educators" className="block text-sm text-muted-foreground hover:text-foreground transition-colors focus-ring rounded" data-testid="footer-educators">
                  For Educators
                </Link>
                <Link href="/resources/professionals" className="block text-sm text-muted-foreground hover:text-foreground transition-colors focus-ring rounded" data-testid="footer-professionals">
                  For Professionals
                </Link>
                <Link href="/resources/emergency" className="block text-sm text-muted-foreground hover:text-foreground transition-colors focus-ring rounded" data-testid="footer-emergency">
                  Emergency Contacts
                </Link>
              </nav>
            </div>
            
            {/* Contact & Legal */}
            <div className="space-y-4">
              <h3 className="font-semibold">Organisation</h3>
              <nav className="space-y-2" role="navigation" aria-label="Organisation">
                <Link href="/about" className="block text-sm text-muted-foreground hover:text-foreground transition-colors focus-ring rounded" data-testid="footer-about">
                  About Us
                </Link>
                <Link href="/contact" className="block text-sm text-muted-foreground hover:text-foreground transition-colors focus-ring rounded" data-testid="footer-contact">
                  Contact Us
                </Link>
                <Link href="/careers" className="block text-sm text-muted-foreground hover:text-foreground transition-colors focus-ring rounded" data-testid="footer-careers">
                  Careers
                </Link>
                <Link href="/media" className="block text-sm text-muted-foreground hover:text-foreground transition-colors focus-ring rounded" data-testid="footer-media">
                  Media Centre
                </Link>
              </nav>
            </div>
          </div>
          
          <div className="border-t border-border mt-12 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="text-sm text-muted-foreground">
                © 2025 safe.inc a Healthy Australia LTD initiative. All rights reserved.
              </div>
              <nav className="flex space-x-6" role="navigation" aria-label="Legal">
                <Link href="/privacy-policy" className="text-sm text-muted-foreground hover:text-foreground transition-colors focus-ring rounded" data-testid="footer-privacy">
                  Privacy Policy
                </Link>
                <Link href="/terms-of-service" className="text-sm text-muted-foreground hover:text-foreground transition-colors focus-ring rounded" data-testid="footer-terms">
                  Terms of Service
                </Link>
                <Link href="/accessibility" className="text-sm text-muted-foreground hover:text-foreground transition-colors focus-ring rounded" data-testid="footer-accessibility">
                  Accessibility
                </Link>
              </nav>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
