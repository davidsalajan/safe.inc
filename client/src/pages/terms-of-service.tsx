import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function TermsOfServicePage() {
  return (
    <main role="main" className="py-20 lg:py-32">
      <Container>
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-medium tracking-tight mb-4">Terms of Service</h1>
            <p className="text-lg text-muted-foreground">Last updated: August 30, 2025</p>
          </div>

          <div className="glass-card rounded-3xl p-8 space-y-8">
            <section>
              <h2 className="text-2xl font-medium mb-4">Agreement to Terms</h2>
              <p className="text-muted-foreground">
                By accessing and using SAFE (safe.inc), a Healthy Australia Ltd initiative, you agree to be bound by these Terms of Service and all applicable laws and regulations.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-medium mb-4">Service Description</h2>
              <p className="text-muted-foreground">
                SAFE is a case review platform that uses machine learning, natural language processing, and child protection expertise to identify children potentially at risk. Our services are designed for childcare organisations and child protection professionals across Australia.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-medium mb-4">Pricing and Payment</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>SAFE is a paid program with the following pricing structure:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Single service providers: $1 per child/per year (minimum $20)</li>
                  <li>FDC Educators: $20 per annum flat rate</li>
                  <li>Free access for current HubWorks! or Educate users via HubHello platform</li>
                  <li>All prices exclude GST</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-medium mb-4">User Responsibilities</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>Users must:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Provide accurate and complete information</li>
                  <li>Maintain the confidentiality of login credentials</li>
                  <li>Use the platform only for legitimate child protection purposes</li>
                  <li>Comply with all applicable mandatory reporting requirements</li>
                  <li>Have appropriate working with children and police checks</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-medium mb-4">Limitation of Liability</h2>
              <p className="text-muted-foreground">
                SAFE provides tools to assist in child protection but does not replace professional judgment or legal obligations. Users remain responsible for all mandatory reporting and child protection decisions.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-medium mb-4">Modifications</h2>
              <p className="text-muted-foreground">
                We reserve the right to modify these terms at any time. Users will be notified of significant changes and continued use constitutes acceptance of modified terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-medium mb-4">Contact Information</h2>
              <p className="text-muted-foreground">
                For questions about these Terms of Service, contact us at hello@safechild.com.au or PO Box 20184 World Square NSW 2002.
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