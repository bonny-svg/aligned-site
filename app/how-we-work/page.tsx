import type { Metadata } from "next";
import CaseScenario from "@/components/ui/CaseScenario";
import PropertiesMap from "@/components/ui/PropertiesMap";
import CalendlyButton from "@/components/ui/CalendlyButton";
import { scenarios } from "@/content/scenarios";

export const metadata: Metadata = {
  title: "How We Work — Case Scenarios",
  description:
    "Three anonymized examples of how Aligned manages multifamily assets for operators and family offices.",
};

export default function HowWeWorkPage() {
  return (
    <>
      <section className="py-24 md:py-32 bg-[#FAF7F2]">
        <div className="max-w-6xl mx-auto px-6">
          <h1 className="font-serif text-4xl md:text-6xl text-[#2A2A2A] font-bold mb-6 max-w-2xl leading-tight">
            How we work in practice.
          </h1>
          <p className="text-[#5A5A5A] text-lg leading-relaxed max-w-xl">
            Three anonymized scenarios from real engagements. Names changed; numbers real.
          </p>
        </div>
      </section>

      <section className="py-12 bg-[#F2EDE4] border-t border-[#E5DFD3]">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="font-serif text-2xl text-[#2A2A2A] text-center mb-2">
            Where we operate.
          </h2>
          <p className="text-sm text-[#5A5A5A] text-center mb-8 max-w-lg mx-auto">
            Active engagements across five states. Asset management is remote-first, so geography
            is rarely a constraint.
          </p>
          <PropertiesMap />
        </div>
      </section>

      <section className="py-8 bg-[#FAF7F2]">
        <div className="max-w-6xl mx-auto px-6">
          {scenarios.map((scenario) => (
            <CaseScenario
              key={scenario.id}
              title={scenario.title}
              situation={scenario.situation}
              actions={scenario.actions}
              outcome={scenario.outcome}
              statHighlight={scenario.statHighlight}
            />
          ))}
        </div>
      </section>

      <section className="py-24 bg-[#F2EDE4] border-t border-[#E5DFD3]">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="font-serif text-xl text-[#2A2A2A] mb-6">
            Want to talk through your situation?
          </p>
          <CalendlyButton variant="primary" label="Schedule a discovery call" />
        </div>
      </section>
    </>
  );
}
