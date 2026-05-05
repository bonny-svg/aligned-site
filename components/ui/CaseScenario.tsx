import { CheckCircle2 } from "lucide-react";

type Props = {
  title: string;
  situation: string;
  actions: string[];
  outcome: string;
  statHighlight: string;
};

export default function CaseScenario({ title, situation, actions, outcome, statHighlight }: Props) {
  return (
    <article className="py-16 border-b border-[#E5DFD3] last:border-0">
      <h2 className="font-serif text-2xl md:text-3xl text-[#2A2A2A] mb-10">{title}</h2>
      <div className="grid md:grid-cols-3 gap-10">
        <div className="md:col-span-2 space-y-8">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#6B7F5C] font-sans mb-3">
              Situation
            </p>
            <p className="drop-cap text-[#5A5A5A] leading-relaxed">{situation}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-[#6B7F5C] font-sans mb-3">
              What We Did
            </p>
            <ul className="space-y-2">
              {actions.map((action, i) => (
                <li key={i} className="flex gap-3 text-sm text-[#5A5A5A] leading-relaxed">
                  <CheckCircle2 size={16} className="text-[#6B7F5C] shrink-0 mt-0.5" />
                  {action}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-[#6B7F5C] font-sans mb-3">
              Outcome
            </p>
            <p className="text-[#5A5A5A] leading-relaxed">{outcome}</p>
          </div>
        </div>

        <aside className="md:self-start md:sticky md:top-24">
          <div className="bg-[#6B7F5C]/8 border border-[#6B7F5C]/20 rounded-2xl p-6">
            <p className="font-serif text-base italic text-[#3F4F38] leading-relaxed">
              &ldquo;{statHighlight}&rdquo;
            </p>
          </div>
        </aside>
      </div>
    </article>
  );
}
