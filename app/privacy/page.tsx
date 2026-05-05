import type { Metadata } from "next";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  robots: { index: false },
};

export default function PrivacyPage() {
  const year = new Date().getFullYear();
  return (
    <section className="py-24 md:py-32 bg-[#FAF7F2]">
      <div className="max-w-3xl mx-auto px-6 prose prose-stone prose-sm">
        <h1 className="font-serif text-3xl text-[#2A2A2A] font-bold mb-8">Privacy Policy</h1>
        <p className="text-xs text-[#5A5A5A] mb-8">Last updated: May 2025</p>

        <div className="space-y-8 text-[#5A5A5A] leading-relaxed text-sm">
          <div>
            <h2 className="font-serif text-xl text-[#2A2A2A] mb-3">What we collect</h2>
            <p>
              When you submit a contact form on this site, we collect your name, email address,
              and the message content you provide. We also collect the property type you select if
              you choose to share it. We use Vercel Analytics and Google Analytics 4 to understand
              how visitors use this site. These tools may collect anonymized information such as
              page views, referral sources, and general geographic region.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl text-[#2A2A2A] mb-3">How we use it</h2>
            <p>
              We use contact form information solely to respond to your inquiry. We use analytics
              data to improve the site experience. We do not sell, rent, or share your personal
              information with third parties for their marketing purposes.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl text-[#2A2A2A] mb-3">Cookies</h2>
            <p>
              This site uses cookies for analytics purposes (Google Analytics 4, Vercel Analytics).
              These cookies help us understand traffic patterns. You can opt out of Google Analytics
              tracking by using the{" "}
              <a
                href="https://tools.google.com/dlpage/gaoptout"
                className="text-[#6B7F5C] underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Google Analytics Opt-out Browser Add-on
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl text-[#2A2A2A] mb-3">Data retention</h2>
            <p>
              Contact form submissions are retained only as long as necessary to respond to your
              inquiry. Analytics data is retained according to the default retention settings of
              each analytics provider.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl text-[#2A2A2A] mb-3">Your rights</h2>
            <p>
              You may request access to, correction of, or deletion of your personal data at any
              time. To make such a request, contact us at{" "}
              <a href={`mailto:${site.email}`} className="text-[#6B7F5C] underline">
                {site.email}
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl text-[#2A2A2A] mb-3">Contact</h2>
            <p>
              {site.legalEntity}
              <br />
              {site.email}
            </p>
          </div>

          <p className="text-xs text-[#5A5A5A]">
            © 2021–{year} {site.legalEntity}. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
}
