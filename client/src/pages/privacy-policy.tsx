import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function PrivacyPolicyPage() {
  return (
    <main role="main" className="py-20 lg:py-32">
      <Container>
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-medium tracking-tight mb-4">Privacy Policy</h1>
            <p className="text-lg text-muted-foreground">Last updated: August 30, 2025</p>
          </div>

          <div className="glass-card rounded-3xl p-8 space-y-8">
            <section>
              <h2 className="text-2xl font-medium mb-4">Introduction</h2>
              <p className="text-muted-foreground">
                SAFE (safe.inc), a Healthy Australia Ltd initiative, is committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, and protect your information when you use our child protection platform and services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-medium mb-4">Information We Collect</h2>
              <div className="space-y-4 text-muted-foreground">
                <p><strong>Personal Information:</strong> Name, email address, phone number, position, and organisation details when you register for our services.</p>
                <p><strong>Child Protection Data:</strong> Information about children at risk, case details, and assessment data provided through our platform for child protection purposes.</p>
                <p><strong>Technical Information:</strong> IP addresses, browser information, and usage data to improve our services and ensure security.</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-medium mb-4">How We Use Your Information</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>We use your information to:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Provide child protection services and case review analysis</li>
                  <li>Facilitate communication between organisations and child protection experts</li>
                  <li>Improve our machine learning algorithms for better risk assessment</li>
                  <li>Comply with mandatory reporting requirements</li>
                  <li>Provide customer support and service updates</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-medium mb-4">Data Security</h2>
              <p className="text-muted-foreground">
                All data is encrypted and password-protected. Case information is only accessible to authorised child protection personnel with current working with children and police checks. We use Amazon Web Services for secure data hosting and comply with Australia's 13 Privacy Principles and Services Australia's Secure Cloud Strategy.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-medium mb-4">Your Rights</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>You have the right to:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Access your personal information</li>
                  <li>Request correction of inaccurate information</li>
                  <li>Request deletion of your personal information (subject to legal requirements)</li>
                  <li>Withdraw consent where applicable</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-medium mb-4">Contact Us</h2>
              <p className="text-muted-foreground">
                If you have any questions about this Privacy Policy, please contact us at hello@safechild.com.au or PO Box 20184 World Square NSW 2002.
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