import type { Metadata } from "next";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  robots: { index: false },
};

export default function TermsPage() {
  const year = new Date().getFullYear();
  return (
    <section className="py-24 md:py-32 bg-[#FAF7F2]">
      <div className="max-w-3xl mx-auto px-6">
        <h1 className="font-serif text-3xl text-[#2A2A2A] font-bold mb-8">Terms of Service</h1>
        <p className="text-xs text-[#5A5A5A] mb-8">Last updated: May 2025</p>

        <div className="space-y-8 text-[#5A5A5A] leading-relaxed text-sm">
          <div>
            <h2 className="font-serif text-xl text-[#2A2A2A] mb-3">Use of this site</h2>
            <p>
              By accessing this website, you agree to use it only for lawful purposes and in a
              manner that does not infringe the rights of others. You may not use this site to
              transmit any unsolicited commercial communications or for any unlawful purpose.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl text-[#2A2A2A] mb-3">No investment advice</h2>
            <p>
              Nothing on this website constitutes investment advice, a solicitation, or an offer
              to buy or sell any security or investment product. {site.legalEntity} is not a
              registered investment advisor. All content is provided for informational purposes
              only.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl text-[#2A2A2A] mb-3">Intellectual property</h2>
            <p>
              All content on this site, including text, images, and design, is the property of{" "}
              {site.legalEntity} unless otherwise noted. You may not reproduce or redistribute
              content without written permission.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl text-[#2A2A2A] mb-3">Limitation of liability</h2>
            <p>
              {site.legalEntity} makes no representations or warranties of any kind regarding the
              accuracy or completeness of the information on this site. We are not liable for any
              damages arising from your use of this site or reliance on any content herein.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl text-[#2A2A2A] mb-3">Governing law</h2>
            <p>
              These terms are governed by the laws of the State of Colorado, without regard to
              conflict of law principles.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl text-[#2A2A2A] mb-3">Contact</h2>
            <p>
              Questions about these terms? Contact us at{" "}
              <a href={`mailto:${site.email}`} className="text-[#6B7F5C] underline">
                {site.email}
              </a>
              .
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
