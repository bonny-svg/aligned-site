import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CalendlyButton from "@/components/ui/CalendlyButton";
import ServicePillarCard from "@/components/ui/ServicePillarCard";
import StatRow from "@/components/ui/StatRow";
import Testimonial from "@/components/ui/Testimonial";
import PropertiesMap from "@/components/ui/PropertiesMap";
import { services } from "@/content/services";
import { stats, statsHeader, statsCaption } from "@/content/stats";
import { testimonials } from "@/content/testimonials";
import { scenarios } from "@/content/scenarios";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Fractional Asset Management for Multifamily | Aligned",
  description:
    "We run your multifamily portfolio like operators — hands-on, no payroll, paid only when your property performs.",
  openGraph: {
    title: "Fractional Asset Management for Multifamily | Aligned",
    description:
      "We run your multifamily portfolio like operators — hands-on, no payroll, paid only when your property performs.",
  },
};

export default function HomePage() {
  const featured = scenarios[0];

  return (
    <>
      {/* Module 1: Hero */}
      <section className="relative min-h-[90vh] flex items-end pb-20 md:pb-28">
        <Image
          src="/images/hero.jpg"
          alt="Bonny Wayman at Twin Oaks leasing office"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
          <h1 className="font-serif text-4xl md:text-6xl text-white font-bold max-w-2xl leading-tight mb-5">
            Fractional asset management for multifamily.
          </h1>
          <p className="text-white/90 text-lg md:text-xl max-w-xl leading-relaxed mb-8">
            We run your portfolio like operators — because that&apos;s what we are. Hands-on, no
            payroll, paid only when your property performs.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <CalendlyButton variant="primary" label="Schedule a discovery call" />
            <a
              href="#how-paid"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-sm font-sans font-medium border border-white/60 text-white hover:bg-white/10 transition-colors"
            >
              See how we work
            </a>
          </div>
        </div>
      </section>

      {/* Module 2: The promise */}
      <section className="py-24 md:py-32 bg-[#FAF7F2]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl md:text-4xl text-[#2A2A2A] font-semibold mb-8 leading-snug">
              Most multifamily owners need an asset manager. Few want to hire one.
            </h2>
            <div className="space-y-5 text-[#5A5A5A] leading-relaxed">
              <p className="drop-cap">
                You closed the deal expecting passive income. Instead you got vendor disputes, PM
                turnover, CapEx surprises, and quarterly reports nobody reads.
              </p>
              <p>
                We&apos;re the people you&apos;d hire if you were building an in-house AM team —
                without the salaries, benefits, equity, or hiring search.
              </p>
              <p>You stay the GP. We run the day-to-day.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Module 3: How we're paid */}
      <section id="how-paid" className="py-24 md:py-32 bg-[#F2EDE4]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-2xl mb-12">
            <h2 className="font-serif text-3xl md:text-4xl text-[#2A2A2A] font-semibold mb-6 leading-snug">
              Our name is the business model.
            </h2>
            <div className="space-y-5 text-[#5A5A5A] leading-relaxed">
              <p className="drop-cap">
                We charge as a percentage of property revenue — the same way your property
                management company does.
              </p>
              <p>
                When the property performs, we earn more. When it underperforms, we earn less. We
                don&apos;t get paid to write reports; we get paid to make the asset work.
              </p>
            </div>
          </div>

          <div className="mb-8">
            <p className="text-sm font-sans text-[#5A5A5A] uppercase tracking-widest mb-6">
              Three structures, same principle
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                "A portion of the existing asset management fee",
                "A portion of the GP equity asset management split",
                "A revenue-based fee on stabilized assets",
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-[#FAF7F2] border border-[#E5DFD3] rounded-2xl p-6"
                >
                  <p className="font-mono text-2xl text-[#6B7F5C] mb-3">{i + 1}.</p>
                  <p className="text-sm text-[#5A5A5A] leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <p className="font-serif text-lg text-[#2A2A2A] italic">
            Whichever structure fits, we win when you do.
          </p>
        </div>
      </section>

      {/* Module 4: Stat row */}
      <section className="py-24 md:py-32 bg-[#FAF7F2]">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="font-serif text-xl md:text-2xl text-[#2A2A2A] text-center max-w-3xl mx-auto mb-12 leading-snug">
            {statsHeader}
          </h2>
          <StatRow stats={stats} />
          <p className="text-xs text-[#5A5A5A] text-center mt-8 max-w-xl mx-auto leading-relaxed">
            {statsCaption}
          </p>
        </div>
      </section>

      {/* Properties map */}
      <section className="py-16 bg-[#FAF7F2] border-t border-[#E5DFD3]">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="font-serif text-2xl text-[#2A2A2A] text-center mb-2">
            Where we operate.
          </h2>
          <p className="text-sm text-[#5A5A5A] text-center mb-10 max-w-lg mx-auto">
            Active engagements across five states. Asset management is remote-first, so geography
            is rarely a constraint.
          </p>
          <PropertiesMap />
        </div>
      </section>

      {/* Module 5: Services teaser */}
      <section className="py-24 md:py-32 bg-[#F2EDE4]">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="font-serif text-3xl md:text-4xl text-[#2A2A2A] font-semibold mb-12">
            What we do.
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((service) => (
              <ServicePillarCard
                key={service.id}
                icon={service.icon}
                title={service.title}
                description={service.description}
                href={`/what-we-do#${service.id}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Module 6: Featured case scenario */}
      <section className="py-24 md:py-32 bg-[#FAF7F2]">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="font-serif text-3xl md:text-4xl text-[#2A2A2A] font-semibold mb-4">
            How we work in practice.
          </h2>
          <p className="text-[#5A5A5A] mb-12 max-w-xl">
            An example from a real engagement — anonymized, numbers real.
          </p>
          <div className="bg-[#F2EDE4] rounded-2xl p-8 md:p-10">
            <p className="text-xs uppercase tracking-widest text-[#6B7F5C] font-sans mb-4">
              Situation
            </p>
            <h3 className="font-serif text-xl md:text-2xl text-[#2A2A2A] mb-4">
              {featured.title}
            </h3>
            <p className="text-[#5A5A5A] leading-relaxed mb-6 max-w-2xl">
              {featured.situation.slice(0, 300)}…
            </p>
            <p className="font-serif italic text-[#3F4F38] mb-8">
              &ldquo;{featured.statHighlight}&rdquo;
            </p>
            <Link
              href="/how-we-work"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#6B7F5C] hover:text-[#3F4F38] transition-colors"
            >
              Read all three scenarios →
            </Link>
          </div>
        </div>
      </section>

      {/* Module 7: AI capability */}
      <section className="py-24 md:py-32 bg-[#F2EDE4]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl md:text-4xl text-[#2A2A2A] font-semibold mb-8 leading-snug">
              AI tools, deployed on day one.
            </h2>
            <div className="space-y-5 text-[#5A5A5A] leading-relaxed">
              <p className="drop-cap">
                We&apos;ve built proprietary AI tools for property management oversight, contract
                review, deal analysis, and reporting. They run faster than spreadsheets and they
                don&apos;t take Fridays off.
              </p>
              <p>That speed becomes your edge — and we don&apos;t charge extra for it.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Module 8: Founder voice block */}
      <section className="py-24 md:py-32 bg-[#FAF7F2]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <Image
                src="/images/bonny-bio.jpg"
                alt="Bonny Wayman"
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div>
              <blockquote className="font-serif text-2xl md:text-3xl text-[#2A2A2A] italic leading-snug mb-6">
                &ldquo;I started Aligned because I kept seeing the same pattern: smart operators
                with great deals, drowning in details after closing. We built the team I wished
                I&apos;d had on my first deal.&rdquo;
              </blockquote>
              <p className="text-sm font-sans text-[#5A5A5A]">— Bonny Wayman, Founder</p>
              <Link
                href="/team"
                className="inline-flex items-center gap-2 mt-6 text-sm font-medium text-[#6B7F5C] hover:text-[#3F4F38] transition-colors"
              >
                Meet the team →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Module 9: Testimonial */}
      <section className="py-24 md:py-32 bg-[#F2EDE4]">
        <div className="max-w-6xl mx-auto px-6">
          <Testimonial
            quote={testimonials[0].quote}
            name={testimonials[0].name}
            role={testimonials[0].role}
            company={testimonials[0].company}
          />
        </div>
      </section>

      {/* Module 10: Final CTA */}
      <section className="py-24 md:py-32 bg-[#FAF7F2]">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-[#2A2A2A] font-semibold mb-4">
            Want to talk?
          </h2>
          <p className="text-[#5A5A5A] mb-8 max-w-md mx-auto">
            We respond to every inbound within 48 hours. You&apos;ll hear back from Eric or Bonny
            directly.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <CalendlyButton variant="primary" label="Schedule a discovery call" />
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-sm font-sans font-medium border border-[#6B7F5C] text-[#6B7F5C] hover:bg-[#6B7F5C] hover:text-white transition-colors"
            >
              Send us an email
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
