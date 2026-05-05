import type { Metadata } from "next";
import FAQItem from "@/components/ui/FAQItem";
import { faq } from "@/content/faq";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "FAQ — Fractional Asset Management",
  description:
    "Honest answers about how fractional multifamily asset management works, pricing, and fit.",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer.replace(/\n\n/g, " "),
    },
  })),
};

export default function FAQPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <section className="py-24 md:py-32 bg-[#FAF7F2]">
        <div className="max-w-6xl mx-auto px-6">
          <h1 className="font-serif text-4xl md:text-6xl text-[#2A2A2A] font-bold mb-6 max-w-2xl leading-tight">
            Frequently asked questions.
          </h1>
          <p className="text-[#5A5A5A] text-lg leading-relaxed max-w-2xl">
            Honest answers about how fractional asset management works, what we charge, and who
            we&apos;re a fit for.
          </p>
        </div>
      </section>

      <section
        className="pb-32 bg-[#FAF7F2]"
        itemScope
        itemType="https://schema.org/FAQPage"
      >
        <div className="max-w-3xl mx-auto px-6">
          {faq.map((item) => (
            <FAQItem key={item.question} question={item.question} answer={item.answer} />
          ))}
          <p className="mt-12 text-sm text-[#5A5A5A]">
            Have a question we didn&apos;t answer?{" "}
            <a
              href={`mailto:${site.email}`}
              className="text-[#6B7F5C] hover:text-[#3F4F38] underline underline-offset-2"
            >
              Email us at {site.email}
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
