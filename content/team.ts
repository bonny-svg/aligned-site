export type TeamMember = {
  name: string;
  role: string;
  photo: string;
  bio: string;
  knownFor: string;
  linkedinUrl?: string;
};

export const team: TeamMember[] = [
  {
    name: "Bonny Wayman",
    role: "Founder",
    photo: "/images/bonny-bio.jpg",
    bio: "Bonny co-founded Aligned after years of building Wild Oak Capital's multifamily portfolio from the inside. She's the one in weekly PM calls, pushing back on vendor bids, and building the AI tools that make oversight faster. She started Aligned because she kept seeing the same pattern: smart operators with great deals, drowning in details after closing.",
    knownFor: "returning calls, pushing back on bad bids, and using AI to do the boring parts faster",
    linkedinUrl: "https://www.linkedin.com/in/bwayman/",
  },
  {
    name: "Eric Nelson",
    role: "Co-Founder",
    photo: "/images/team-group.jpg",
    bio: "Eric co-founded Aligned alongside Bonny and brings deep technical due diligence expertise built from underwriting and closing dozens of multifamily transactions at Wild Oak Capital. He's the one who catches what others miss in rent rolls, T12s, and vendor contracts — and keeps a level head when deals get complicated.",
    knownFor: "technical due diligence and a calm head when things go sideways",
    linkedinUrl: "https://www.linkedin.com/in/eric-nelson-9249b6216/",
  },
  {
    name: "Brittany Chesley",
    role: "Partner, Wild Oak Capital",
    photo: "/images/brittany.jpg",
    bio: "Based in the Salt Lake City suburbs, Brittany is a partner at Wild Oak Capital and brings a strong blend of business ownership, operations, and real estate expertise. She launched her real estate career with over $3M in commercial transactions in her first year and later expanded her experience by managing operations for a commercial real estate brokerage and a national investor network before turning to investments. Her background as a business owner enhances her ability to identify value-add opportunities, execute strategies, and drive efficiency and performance.",
    knownFor: "[Bonny to fill in]",
    linkedinUrl: "https://www.linkedin.com/in/brittany-chesley-3557421b2/",
  },
  {
    name: "Morgan Colwell",
    role: "Team Member",
    photo: "",
    bio: "[Morgan bio coming soon]",
    knownFor: "[Coming soon]",
  },
];
