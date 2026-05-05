import type { Metadata } from "next";
import TeamCard from "@/components/ui/TeamCard";
import { team } from "@/content/team";

export const metadata: Metadata = {
  title: "Meet the Team",
  description:
    "Bonny Wayman, Eric Nelson, and the Aligned team — multifamily operators offering fractional asset management.",
};

const teamSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: team.map((member, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Person",
      name: member.name,
      jobTitle: member.role,
      worksFor: { "@type": "Organization", name: "Aligned Asset Management" },
      ...(member.linkedinUrl ? { sameAs: member.linkedinUrl } : {}),
    },
  })),
};

export default function TeamPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(teamSchema) }}
      />

      <section className="py-24 md:py-32 bg-[#FAF7F2]">
        <div className="max-w-6xl mx-auto px-6">
          <h1 className="font-serif text-4xl md:text-6xl text-[#2A2A2A] font-bold mb-6 max-w-2xl leading-tight">
            A small team of operators.
          </h1>
          <p className="text-[#5A5A5A] text-lg leading-relaxed max-w-2xl">
            We&apos;re not just consultants. We&apos;re GPs ourselves. We&apos;ve made the calls,
            eaten the losses, and pushed back on the bids. We know the work because we&apos;re
            doing it.
          </p>
        </div>
      </section>

      <section className="py-16 pb-32 bg-[#FAF7F2]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16">
            {team.map((member) => (
              <TeamCard
                key={member.name}
                name={member.name}
                role={member.role}
                photo={member.photo}
                bio={member.bio}
                knownFor={member.knownFor}
                linkedinUrl={member.linkedinUrl}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
