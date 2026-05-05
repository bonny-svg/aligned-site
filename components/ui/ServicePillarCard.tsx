import Link from "next/link";
import {
  Building2,
  HardHat,
  BarChart3,
  Search,
  Cpu,
  ArrowRight,
} from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Building2,
  HardHat,
  BarChart3,
  Search,
  Cpu,
};

type Props = {
  icon: string;
  title: string;
  description: string;
  href: string;
};

export default function ServicePillarCard({ icon, title, description, href }: Props) {
  const Icon = iconMap[icon] ?? Building2;

  return (
    <div className="bg-[#FAF7F2] border border-[#E5DFD3] rounded-2xl p-6 flex flex-col gap-4 hover:border-[#6B7F5C] transition-colors group">
      <div className="w-10 h-10 rounded-xl bg-[#6B7F5C]/10 flex items-center justify-center">
        <Icon size={20} className="text-[#6B7F5C]" />
      </div>
      <div>
        <h3 className="font-serif text-lg font-semibold text-[#2A2A2A] mb-1">{title}</h3>
        <p className="text-sm text-[#5A5A5A] leading-relaxed">{description}</p>
      </div>
      <Link
        href={href}
        className="mt-auto flex items-center gap-1 text-sm text-[#6B7F5C] font-medium group-hover:gap-2 transition-all"
      >
        Learn more <ArrowRight size={14} />
      </Link>
    </div>
  );
}
