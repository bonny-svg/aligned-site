import Image from "next/image";
import { ExternalLink } from "lucide-react";

type Props = {
  name: string;
  role: string;
  photo: string;
  bio: string;
  knownFor: string;
  linkedinUrl?: string;
};

export default function TeamCard({ name, role, photo, bio, knownFor, linkedinUrl }: Props) {
  return (
    <div className="flex flex-col">
      <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden bg-[#E5DFD3] mb-5">
        {photo ? (
          <Image
            src={photo}
            alt={name}
            fill
            className="object-cover object-top"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[#5A5A5A] text-sm">
            Photo coming soon
          </div>
        )}
      </div>
      <div className="flex items-start justify-between mb-1">
        <div>
          <h3 className="font-serif text-xl font-semibold text-[#2A2A2A]">{name}</h3>
          <p className="text-sm text-[#5A5A5A] font-sans">{role}</p>
        </div>
        {linkedinUrl && (
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#5A5A5A] hover:text-[#6B7F5C] transition-colors mt-1"
            aria-label={`${name} on LinkedIn`}
          >
            <ExternalLink size={18} />
          </a>
        )}
      </div>
      <p className="text-sm text-[#5A5A5A] leading-relaxed mt-3">{bio}</p>
      {knownFor && (
        <p className="mt-3 text-sm italic text-[#6B7F5C]">
          Known for: {knownFor}
        </p>
      )}
    </div>
  );
}
