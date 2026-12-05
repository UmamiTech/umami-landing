import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/sections/Footer";
import Container from "@/components/ui/Container";
import { APP_URL } from "@/lib/app";

/**
 * Privacy policy for THIS website (umami.com.ph). The app's own policy, for
 * restaurants and diners using Umami, stays at app.umami.com.ph/privacy.
 *
 * Google AdSense (2026-11-28): this domain is the AdSense site, so this page
 * must say that Google and its partners use cookies to serve ads, and link to
 * Google's opt-out. Do not remove that section while the AdSense code is in
 * src/app/layout.tsx.
 */
export const metadata: Metadata = {
  title: "Privacy Policy — Umami",
  description: "How umami.com.ph handles your information, including cookies used for advertising.",
  alternates: { canonical: "/privacy" },
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="text-[24px] md:text-[32px]">{title}</h2>
      <div className="mt-4 space-y-4 text-[18px] leading-[1.6] text-muted">{children}</div>
    </section>
  );
}

const link = "underline underline-offset-2 hover:text-brand-ink";

export default function Page() {
  return (
    <>
      <Nav />
      <main data-chapter="orange" className="chapter-orange pt-36 pb-24 md:pt-44">
        <Container>
          <div className="max-w-3xl">
            <h1 className="text-[32px] sm:text-[48px]">Privacy Policy</h1>
            <p className="mt-6 text-[16px] text-muted">Last updated 28 November 2026</p>
            <p className="mt-6 text-[18px] leading-[1.5] text-muted">
              This policy covers the website umami.com.ph, run by Umami Technologies, Inc., Quezon City,
              Philippines. If you use the Umami app as a restaurant or a diner, the{" "}
              <a className={link} href={`${APP_URL}/privacy`}>app&rsquo;s privacy policy</a> applies to that.
            </p>

            <Section title="What we collect">
              <p>
                You can read this website without an account. If you contact us or start a free trial, we keep
                what you send us (your name, email, phone number and restaurant details) to reply and to set up
                your account.
              </p>
              <p>
                We count page views, where visitors come from and their country with Vercel Analytics, which uses
                no cookies and does not identify you.
              </p>
            </Section>

            <Section title="Advertising and cookies">
              <p>
                This website and other Umami pages may show ads served by Google. Third-party vendors, including
                Google, use cookies to serve ads based on your previous visits to this website or other websites.
              </p>
              <p>
                Google&rsquo;s advertising cookies let it and its partners serve ads to you based on your visits to
                this and other sites on the internet. You can turn off personalised advertising in{" "}
                <a className={link} href="https://adssettings.google.com" rel="noopener">Google&rsquo;s Ads Settings</a>,
                and opt out of some other vendors&rsquo; cookies at{" "}
                <a className={link} href="https://www.aboutads.info/choices" rel="noopener">aboutads.info</a>.
              </p>
              <p>
                How Google uses information from sites that use its services is explained at{" "}
                <a className={link} href="https://policies.google.com/technologies/partner-sites" rel="noopener">
                  policies.google.com/technologies/partner-sites
                </a>
                .
              </p>
            </Section>

            <Section title="Sharing">
              <p>
                We do not sell your information. We share it only with the services that run this website and our
                app (hosting, email and the advertising described above), or when the law requires it.
              </p>
            </Section>

            <Section title="Your rights">
              <p>
                Under the Philippine Data Privacy Act of 2012 you can ask to see, correct or delete the information
                we hold about you. Email{" "}
                <a className={link} href="mailto:umamitechnologies@gmail.com">umamitechnologies@gmail.com</a>.
              </p>
            </Section>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
