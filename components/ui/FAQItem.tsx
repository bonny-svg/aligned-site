"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

type Props = {
  question: string;
  answer: string;
};

export default function FAQItem({ question, answer }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="border-b border-[#E5DFD3] py-5"
      itemScope
      itemType="https://schema.org/Question"
    >
      <button
        className="w-full flex items-start justify-between gap-4 text-left group"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <h3
          className="font-serif text-lg text-[#2A2A2A] group-hover:text-[#6B7F5C] transition-colors"
          itemProp="name"
        >
          {question}
        </h3>
        <ChevronDown
          size={20}
          className={`shrink-0 text-[#6B7F5C] transition-transform mt-0.5 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div
          className="mt-4 text-[#5A5A5A] text-sm leading-relaxed space-y-3"
          itemScope
          itemType="https://schema.org/Answer"
          itemProp="acceptedAnswer"
        >
          {answer.split("\n\n").map((para, i) => (
            <p key={i} itemProp="text">
              {para}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}
