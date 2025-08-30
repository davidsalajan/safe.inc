import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function AccessibilityPage() {
  return (
    <main role="main" className="py-20 lg:py-32">
      <Container>
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-medium tracking-tight mb-4">Accessibility Statement</h1>
            <p className="text-lg text-muted-foreground">Last updated: August 30, 2025</p>
          </div>

          <div className="glass-card rounded-3xl p-8 space-y-8">
            <section>
              <h2 className="text-2xl font-medium mb-4">Our Commitment</h2>
              <p className="text-muted-foreground">
                SAFE (safe.inc), a Healthy Australia Ltd initiative, is committed to ensuring digital accessibility for people with disabilities. We continually improve the user experience for everyone and apply relevant accessibility standards.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-medium mb-4">Conformance Status</h2>
              <p className="text-muted-foreground">
                We aim to conform to the Web Content Accessibility Guidelines (WCAG) 2.1 level AA standards. These guidelines help make web content more accessible to people with disabilities.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-medium mb-4">Accessibility Features</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>Our website includes:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Keyboard navigation support</li>
                  <li>Screen reader compatible structure and labels</li>
                  <li>High contrast design for better readability</li>
                  <li>Scalable text and responsive design</li>
                  <li>Alternative text for images</li>
                  <li>Clear focus indicators</li>
                  <li>Semantic HTML structure</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-medium mb-4">Known Issues</h2>
              <p className="text-muted-foreground">
                We are continuously working to improve accessibility. If you encounter any barriers or have suggestions for improvement, please contact us.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-medium mb-4">Feedback</h2>
              <p className="text-muted-foreground">
                We welcome feedback on the accessibility of our platform. If you encounter accessibility barriers, please contact us at hello@safechild.com.au and we will work to address the issue promptly.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-medium mb-4">Third-Party Content</h2>
              <p className="text-muted-foreground">
                Some content may be provided by third parties. We encourage these providers to offer accessible content and will work with them to improve accessibility where possible.
              </p>
            </section>
          </div>

          <div className="text-center">
            <Button variant="outline" asChild>
              <Link href="/">Back to Home</Link>
            </Button>
          </div>
        </div>
      </Container>
    </main>
  );
}