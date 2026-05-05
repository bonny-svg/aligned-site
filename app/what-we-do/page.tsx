import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import CalendlyButton from "@/components/ui/CalendlyButton";
import { services } from "@/content/services";
import {
  Building2,
  HardHat,
  BarChart3,
  Search,
  Cpu,
} from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Building2, HardHat, BarChart3, Search, Cpu,
};

export const metadata: Metadata = {
  title: "Multifamily Asset Management Services",
  description:
    "Operations oversight, CapEx, reporting, acquisitions, and AI-augmented asset management for multifamily owners.",
};

export default function WhatWeDoPage() {
  return (
    <>
      <section className="py-24 md:py-32 bg-[#FAF7F2]">
        <div className="max-w-6xl mx-auto px-6">
          <h1 className="font-serif text-4xl md:text-6xl text-[#2A2A2A] font-bold mb-6 max-w-2xl leading-tight">
            What we actually do.
          </h1>
          <p className="text-[#5A5A5A] text-lg leading-relaxed max-w-2xl">
            We oversee the work. We don&apos;t replace your property manager — we hold them
            accountable. We don&apos;t replace your CPA — we make sure the numbers tie. We
            don&apos;t tell you what to do; we tell you what we&apos;d do, then we execute it
            together.
          </p>
        </div>
      </section>

      {services.map((service, i) => {
        const Icon = iconMap[service.icon] ?? Building2;
        const isAlt = i % 2 !== 0;
        return (
          <section
            key={service.id}
            id={service.id}
            className={`py-24 md:py-32 ${isAlt ? "bg-[#F2EDE4]" : "bg-[#FAF7F2]"}`}
          >
            <div className="max-w-6xl mx-auto px-6">
              <div className="grid md:grid-cols-2 gap-12 items-start">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#6B7F5C]/10 flex items-center justify-center mb-6">
                    <Icon size={24} className="text-[#6B7F5C]" />
                  </div>
                  <h2 className="font-serif text-2xl md:text-3xl text-[#2A2A2A] font-semibold mb-5 leading-snug">
                    {service.title}
                  </h2>
                  <p className="drop-cap text-[#5A5A5A] leading-relaxed">{service.body}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#6B7F5C] font-sans mb-5">
                    What this looks like in practice
                  </p>
                  <ul className="space-y-3">
                    {service.bullets.map((bullet, j) => (
                      <li key={j} className="flex gap-3 text-sm text-[#5A5A5A] leading-relaxed">
                        <CheckCircle2 size={16} className="text-[#6B7F5C] shrink-0 mt-0.5" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      <section className="py-24 bg-[#FAF7F2] border-t border-[#E5DFD3]">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="font-serif text-xl text-[#2A2A2A] mb-6">
            Curious how this would work for your portfolio?
          </p>
          <CalendlyButton variant="primary" label="Schedule a discovery call" />
        </div>
      </section>
    </>
  );
}
