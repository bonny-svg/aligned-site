import Link from "next/link";
import Image from "next/image";

export default function NotFound() {
  return (
    <section className="py-24 md:py-40 bg-[#FAF7F2]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="font-mono text-[#6B7F5C] text-sm mb-4">404</p>
            <h1 className="font-serif text-4xl md:text-5xl text-[#2A2A2A] font-bold mb-4 leading-tight">
              That page doesn&apos;t exist.
            </h1>
            <p className="text-[#5A5A5A] text-lg mb-8">
              But we&apos;d still love to hear from you.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#6B7F5C] text-white text-sm font-medium hover:bg-[#3F4F38] transition-colors"
              >
                Go home
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg border border-[#6B7F5C] text-[#6B7F5C] text-sm font-medium hover:bg-[#6B7F5C] hover:text-white transition-colors"
              >
                Contact us
              </Link>
              <Link
                href="/faq"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg border border-[#E5DFD3] text-[#5A5A5A] text-sm font-medium hover:border-[#6B7F5C] transition-colors"
              >
                Browse FAQ
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
            <Image
              src="/images/hero.jpg"
              alt="Aligned Asset Management"
              fill
              className="object-cover object-center"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
