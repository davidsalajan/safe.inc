import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";
import { Link } from "wouter";

export default function NotFound() {
  return (
    <main role="main" className="py-20 lg:py-32">
      <Container>
        <div className="text-center space-y-8">
          <div className="flex justify-center mb-6">
            <AlertCircle className="h-16 w-16 text-destructive" />
          </div>
          
          <div className="space-y-4">
            <h1 className="text-4xl font-medium tracking-tight">404 - Page Not Found</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The page you're looking for doesn't exist or has been moved. Let's get you back to safety.
            </p>
          </div>

          <div className="flex gap-4 justify-center">
            <Button asChild className="glow-effect" data-testid="button-home">
              <Link href="/">Go Home</Link>
            </Button>
            <Button asChild variant="outline" data-testid="button-contact">
              <Link href="/sign-up">Contact Us</Link>
            </Button>
          </div>
        </div>
      </Container>
    </main>
  );
}
