"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { site } from "@/content/site";
import CalendlyButton from "@/components/ui/CalendlyButton";

const navLinks = [
  { href: "/what-we-do", label: "What We Do" },
  { href: "/how-we-work", label: "How We Work" },
  { href: "/team", label: "Team" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#FAF7F2]/95 backdrop-blur border-b border-[#E5DFD3]">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="font-serif text-xl font-bold text-[#2A2A2A] tracking-tight">
            Aligned
          </span>
          <span className="hidden sm:inline text-[#5A5A5A] text-sm font-sans">
            Asset Management
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-sans text-[#5A5A5A] hover:text-[#2A2A2A] transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <CalendlyButton variant="primary" label="Schedule a call" />
        </div>

        <button
          className="md:hidden p-2 text-[#2A2A2A]"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-[#E5DFD3] bg-[#FAF7F2] px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-sans text-[#5A5A5A] hover:text-[#2A2A2A]"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <CalendlyButton variant="primary" label="Schedule a call" />
        </div>
      )}
    </header>
  );
}
