import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { BRAND, SITE_CONFIG } from "@/lib/site-config";
import { Menu, X } from "lucide-react";

export function Header() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/80 backdrop-blur-lg">
      <Container>
        <div className="flex h-16 items-center justify-between">
          {/* Logo/Wordmark */}
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center space-x-2 focus-ring rounded-md" data-testid="logo-link">
              <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center font-bold text-primary-foreground">
                S
              </div>
              <span className="text-xl font-bold tracking-tight">{BRAND.name}</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8" role="navigation" aria-label="Main navigation">
            {SITE_CONFIG.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-muted-foreground hover:text-foreground transition-colors focus-ring rounded-md px-2 py-1"
                data-testid={`nav-${item.label.toLowerCase()}`}
              >
                {item.label}
              </Link>
            ))}
            <Button asChild className="glow-effect" data-testid="cta-get-help">
              <Link href="#contact">Get Help</Link>
            </Button>
          </nav>

          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={toggleMobileMenu}
            data-testid="mobile-menu-toggle"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            <span className="sr-only">{mobileMenuOpen ? 'Close menu' : 'Open menu'}</span>
          </Button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border mt-4 pt-4 pb-4" data-testid="mobile-menu">
            <nav className="flex flex-col space-y-4" role="navigation" aria-label="Mobile navigation">
              {SITE_CONFIG.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-muted-foreground hover:text-foreground transition-colors focus-ring rounded-md px-2 py-1"
                  onClick={() => setMobileMenuOpen(false)}
                  data-testid={`mobile-nav-${item.label.toLowerCase()}`}
                >
                  {item.label}
                </Link>
              ))}
              <Button asChild className="w-fit" data-testid="mobile-cta-get-help">
                <Link href="#contact" onClick={() => setMobileMenuOpen(false)}>
                  Get Help
                </Link>
              </Button>
            </nav>
          </div>
        )}
      </Container>
    </header>
  );
}
