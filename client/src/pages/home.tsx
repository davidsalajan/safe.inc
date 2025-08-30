import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function HomePage() {
  return (
    <main role="main">
      {/* Hero Section */}
      <section className="py-20 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-ink-bg via-ink-surface to-ink-elevate"></div>
        <Container>
          <div className="relative text-center space-y-8">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-medium tracking-tight leading-none text-foreground">
              <div>Protecting Children,</div>
              <div className="bg-gradient-to-r from-green-400 to-green-500 bg-clip-text text-transparent">Building Safer</div>
              <div className="bg-gradient-to-r from-blue-400 to-blue-500 bg-clip-text text-transparent">Communities</div>
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed font-normal">
              SAFE is Australia's leading child protection organisation, providing evidence-based education, resources, and support to keep children safe from harm.
            </p>
            <div className="flex gap-4 justify-center">
              <Button asChild className="glow-effect text-base px-6 py-3 h-auto font-medium" data-testid="hero-get-help">
                <Link href="/sign-up">Get Help Now</Link>
              </Button>
              <Button asChild variant="outline" className="text-base px-6 py-3 h-auto font-medium" data-testid="hero-learn-more">
                <Link href="/sign-up">Learn More</Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* What is SAFE Section */}
      <section className="py-20 lg:py-32">
        <Container>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl sm:text-4xl font-medium tracking-tight">What is SAFE?</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>Brought to you by HubHello, CAPS, and Healthy Australia, with support from Westpac's Safer Children, Safer Communities program.</p>
                <p>Safe is a world-first case review platform that uses a combination of machine learning, natural language processing and child protection expertise to predict children potentially at risk.</p>
                <p>It's designed to make it as easy as possible for any organisation, anywhere in Australia, to have the tools needed to identify vulnerable children and provide them with the support that will keep them safe from harm.</p>
              </div>
            </div>
            <div className="text-center">
              <img src="/safe-img1.jpeg" alt="SAFE platform" className="glass-card rounded-3xl w-full max-w-md mx-auto"/>
            </div>
          </div>
        </Container>
      </section>

      {/* Background Section */}
      <section className="py-20 lg:py-32 bg-muted/30">
        <Container>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="text-center order-2 lg:order-1">
              <img src="/safe-img2.jpeg" alt="Child protection" className="glass-card rounded-3xl w-full max-w-md mx-auto"/>
            </div>
            <div className="space-y-4 text-muted-foreground order-1 lg:order-2">
              <p>SAFE was developed in response to the Royal Commission into Institutional Responses to Child Sexual Abuse, which found that all organisations in contact with children should have the systems in place to identify those at risk and respond appropriately.</p>
              <p>By using SAFE, organisations can be confident any vulnerable children under their care are easily identified by staff, accurately verified by a child protection expert, and then promptly reported to the child protection system.</p>
              <p>It significantly reduces the administrative burden required to comply with state and federal mandatory reporting requirements and child-safe organisation obligations.</p>
            </div>
          </div>
        </Container>
      </section>

      {/* How it Works Section */}
      <section className="py-20 lg:py-32">
        <Container>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="text-center">
              <img src="/safe-cartoon-how-does-safe-work.svg" alt="How SAFE works" className="w-full max-w-md mx-auto"/>
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl sm:text-4xl font-medium tracking-tight">How does SAFE work?</h2>
              <ol className="space-y-3 text-muted-foreground">
                <li className="flex items-start space-x-3">
                  <span className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">1</span>
                  <span>An organisation signs up to Safe</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">2</span>
                  <span>Their staff member inputs data about a child of concern</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">3</span>
                  <span>The Safe platform analyses the data</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">4</span>
                  <span>The Case Review Specialist reviews the data</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">5</span>
                  <span>The Case Review Specialist contacts the organisation to provide further support and follow up as required</span>
                </li>
              </ol>
            </div>
          </div>
        </Container>
      </section>

      {/* How does SAFE work - Details */}
      <section className="py-20 lg:py-32 bg-muted/30">
        <Container>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl sm:text-4xl font-medium tracking-tight">How does SAFE work?</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>SAFE analyses health and welfare data sets provided by childcare organisations through the Australian Government's prescribed Child Care Management System.</p>
                <p>This data is unique to SAFE and is based on the mandatory reporting guidelines in each Australian state and territory.</p>
                <p>When providing the data to SAFE users must respond to simple questions designed to identify the level of risk and the type of abuse or neglect (including emotional, physical and sexual). These questions were developed in consultation with industry leaders on child protection, trauma and case management.</p>
              </div>
            </div>
            <div className="text-center">
              <img src="/safe-img3.jpeg" alt="SAFE data analysis" className="glass-card rounded-3xl w-full max-w-md mx-auto"/>
            </div>
          </div>
        </Container>
      </section>

      {/* Statistics Section */}
      <section className="py-20 lg:py-32">
        <Container>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="text-center space-y-6">
              <div className="glass-card rounded-3xl p-8">
                <div className="text-4xl font-bold text-primary mb-2">96.2%</div>
                <p className="text-muted-foreground">SAFE has six years of machine learning and a 96.2% accuracy rate in identifying at-risk children.</p>
              </div>
            </div>
            <div className="space-y-4 text-muted-foreground">
              <p>This data is then reviewed by experienced child protection workers that study each case and identify whether a child is at risk. The reviewer can then make a mandatory report for that child if appropriate, providing their case information to the appropriate state or territory child protection agency.</p>
              <p>By default, cases are prioritised in order of risk to ensure the most vulnerable children receive the most urgent attention. This ensures better outcomes for the child and prevents anyone from slipping through the safety net.</p>
              <p>The program AI becomes smarter with every case assessed. The more organisations that utilise SAFE the better our society becomes at recognising vulnerable children well before any harm can occur.</p>
            </div>
          </div>
        </Container>
      </section>

      {/* Security Section */}
      <section className="py-20 lg:py-32 bg-muted/30">
        <Container>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl sm:text-4xl font-medium tracking-tight">How secure is SAFE?</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>All data utilised by SAFE is encrypted and password-protected, with case information only available to authorised child protection personnel with current working with children and police checks. Those authorised to review case information in SAFE are routinely audited.</p>
                <p>All SAFE data is hosted with Amazon Web Services, one of the most secure data platforms in the world. SAFE is also approved against Services Australia's Secure Cloud Strategy for Integrated Third-Party Software standard and abides by the Australian Government's 13 Australian Privacy Principles.</p>
              </div>
            </div>
            <div className="text-center">
              <img src="/safe-img4.png" alt="SAFE security" className="glass-card rounded-3xl w-full max-w-md mx-auto"/>
            </div>
          </div>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10"></div>
        <Container>
          <div className="relative text-center space-y-8">
            <h2 className="text-3xl sm:text-4xl font-medium tracking-tight">How do I implement SAFE?</h2>
            <div className="space-y-4 text-muted-foreground max-w-2xl mx-auto">
              <p>To implement SAFE at your organisation or learn more about its benefits, please contact us.</p>
              <p className="font-semibold text-foreground">Make your organisation child SAFE today!</p>
            </div>
            <Button asChild className="glow-effect text-lg px-8 py-6 h-auto" data-testid="cta-sign-up">
              <Link href="/sign-up">Sign Up</Link>
            </Button>
          </div>
        </Container>
      </section>
    </main>
  );
}
