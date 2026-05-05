"use client";

import { site } from "@/content/site";

type Props = {
  variant?: "primary" | "secondary";
  label?: string;
  className?: string;
};

export default function CalendlyButton({
  variant = "primary",
  label = "Schedule a discovery call",
  className = "",
}: Props) {
  const openCalendly = () => {
    window.open(site.calendlyUrl, "_blank", "noopener,noreferrer");
  };

  const base =
    "inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-sm font-sans font-medium transition-colors cursor-pointer border";

  const styles =
    variant === "primary"
      ? "bg-[#6B7F5C] text-white border-[#6B7F5C] hover:bg-[#3F4F38] hover:border-[#3F4F38]"
      : "bg-transparent text-[#6B7F5C] border-[#6B7F5C] hover:bg-[#6B7F5C] hover:text-white";

  return (
    <button onClick={openCalendly} className={`${base} ${styles} ${className}`}>
      {label}
    </button>
  );
}
