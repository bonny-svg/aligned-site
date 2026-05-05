import type { Metadata } from "next";
import { Mail, Phone } from "lucide-react";
import ContactForm from "@/components/ui/ContactForm";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Schedule a discovery call. You'll hear back from Eric or Bonny within 48 hours.",
};

export default function ContactPage() {
  return (
    <>
      <section className="py-24 md:py-32 bg-[#FAF7F2]">
        <div className="max-w-6xl mx-auto px-6">
          <h1 className="font-serif text-4xl md:text-6xl text-[#2A2A2A] font-bold mb-6 max-w-xl leading-tight">
            Let&apos;s talk.
          </h1>
          <p className="text-[#5A5A5A] text-lg leading-relaxed max-w-2xl">
            If you&apos;ve got a property that needs more attention than you can give it right now
            — or you&apos;re looking at a deal and want a second set of operator eyes — we&apos;d
            love to hear from you.
          </p>
        </div>
      </section>

      <section className="pb-32 bg-[#FAF7F2]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16">
            {/* Calendly embed */}
            <div>
              <p className="text-xs uppercase tracking-widest text-[#6B7F5C] font-sans mb-4">
                Pick a time
              </p>
              <h2 className="font-serif text-2xl text-[#2A2A2A] mb-2">Schedule a call</h2>
              <p className="text-sm text-[#5A5A5A] mb-6">
                You&apos;ll hear back from Eric or Bonny directly.
              </p>
              <a
                href={site.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-full px-5 py-3 rounded-lg bg-[#6B7F5C] text-white text-sm font-medium hover:bg-[#3F4F38] transition-colors mb-6"
              >
                Open scheduling calendar →
              </a>
              <div className="mt-8 space-y-3">
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-2 text-sm text-[#5A5A5A] hover:text-[#2A2A2A] transition-colors"
                >
                  <Mail size={16} className="text-[#6B7F5C]" />
                  {site.email}
                </a>
                <a
                  href={`tel:${site.phone}`}
                  className="flex items-center gap-2 text-sm text-[#5A5A5A] hover:text-[#2A2A2A] transition-colors"
                >
                  <Phone size={16} className="text-[#6B7F5C]" />
                  {site.phone}
                </a>
              </div>
            </div>

            {/* Contact form */}
            <div>
              <p className="text-xs uppercase tracking-widest text-[#6B7F5C] font-sans mb-4">
                Or send a message
              </p>
              <h2 className="font-serif text-2xl text-[#2A2A2A] mb-6">Tell us what you&apos;re working on</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
