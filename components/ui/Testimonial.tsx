type Props = {
  quote: string;
  name: string;
  role: string;
  company: string;
};

export default function Testimonial({ quote, name, role, company }: Props) {
  return (
    <blockquote className="text-center max-w-3xl mx-auto">
      <p className="testimonial-quote font-serif text-2xl md:text-3xl text-[#2A2A2A] leading-snug italic mb-6">
        {quote}
      </p>
      <footer className="text-sm font-sans text-[#5A5A5A]">
        <span className="font-medium text-[#2A2A2A]">{name}</span>
        {role && `, ${role}`}
        {company && ` — ${company}`}
      </footer>
    </blockquote>
  );
}
