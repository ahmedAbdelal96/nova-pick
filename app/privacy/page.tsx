import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-6">
            <p className="text-muted-foreground text-lg">
              Last updated: {new Date().toLocaleDateString()}
            </p>

            <section className="space-y-4">
              <h2 className="text-2xl font-semibold">1. Introduction</h2>
              <p className="text-muted-foreground leading-relaxed">
                NOVA-PICK (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;)
                respects your privacy. This policy explains that our public
                website is informational and that NOVA-PICK does not collect,
                store, sell, rent, or otherwise process personal data from
                website visitors.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-semibold">2. No Data Collection</h2>
              <p className="text-muted-foreground leading-relaxed">
                NOVA-PICK does not operate website accounts, tracking profiles,
                analytics profiles, advertising trackers, or cookies designed to
                identify visitors. We do not collect names, email addresses,
                phone numbers, messages, IP addresses, browsing history, or
                other personal information through this website.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-semibold">
                3. No Use or Sharing of Visitor Data
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Because we do not collect visitor data through this website, we
                do not use it for marketing, profiling, personalization,
                analytics, automated decision-making, or sale to third parties.
                We do not share visitor data with third parties.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-semibold">4. External Links</h2>
              <p className="text-muted-foreground leading-relaxed">
                If this website links to an external service, that service may
                have its own privacy practices and policies. NOVA-PICK is not
                responsible for the privacy practices of external websites.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-semibold">
                5. Changes to This Policy
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                We may update this policy if our website or legal obligations
                change. The updated version will be posted on this page with a
                revised date.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-semibold">
                6. Contacting NOVA-PICK
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                If you contact us directly by email or phone, we may receive the
                information you voluntarily provide in that communication solely
                so we can respond. We do not collect that information through
                this website or use it for unrelated purposes.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-semibold">7. Contact Us</h2>
              <p className="text-muted-foreground leading-relaxed">
                If you have any questions about this Privacy Policy, please
                contact us at:
              </p>
              <p className="text-muted-foreground">
                Email: novapick612@gmail.com
                <br />
                Phone: 01556123612 / 0111295337
                <br />
                Address: Office 1, 2nd floor, bldg. 85, road 9, Maadi, Cairo
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
