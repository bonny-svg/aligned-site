import Link from "next/link";
import { ExternalLink, Mail, Phone } from "lucide-react";
import { site } from "@/content/site";

const navLinks = [
  { href: "/what-we-do", label: "What We Do" },
  { href: "/how-we-work", label: "How We Work" },
  { href: "/team", label: "Team" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#F2EDE4] border-t border-[#E5DFD3] mt-auto">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <p className="font-serif text-xl font-bold text-[#2A2A2A] mb-2">Aligned</p>
            <p className="text-sm text-[#5A5A5A] leading-relaxed max-w-xs">
              {site.tagline}
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-widest text-[#5A5A5A] mb-4 font-sans">
              Navigation
            </p>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#5A5A5A] hover:text-[#2A2A2A] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs uppercase tracking-widest text-[#5A5A5A] mb-4 font-sans">
              Contact
            </p>
            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-2 text-sm text-[#5A5A5A] hover:text-[#2A2A2A] transition-colors"
                >
                  <Mail size={14} />
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${site.phone}`}
                  className="flex items-center gap-2 text-sm text-[#5A5A5A] hover:text-[#2A2A2A] transition-colors"
                >
                  <Phone size={14} />
                  {site.phone}
                </a>
              </li>
            </ul>
            <div className="flex items-center gap-3 mt-5">
              <a
                href={site.linkedinBonny}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#5A5A5A] hover:text-[#6B7F5C] transition-colors"
                aria-label="Bonny Wayman on LinkedIn"
              >
                <ExternalLink size={18} />
              </a>
              <a
                href={site.linkedinEric}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#5A5A5A] hover:text-[#6B7F5C] transition-colors"
                aria-label="Eric Nelson on LinkedIn"
              >
                <ExternalLink size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#E5DFD3] space-y-3">
          <p className="text-xs text-[#5A5A5A] leading-relaxed max-w-3xl">
            {site.legalDisclaimer}
          </p>
          <p className="text-xs text-[#5A5A5A]">
            © 2021–{year} {site.legalEntity}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
