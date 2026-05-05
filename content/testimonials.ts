export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  headshot?: string;
};

export const testimonials: Testimonial[] = [
  {
    quote: "[Bonny to fill in once Chris commits]",
    name: "Chris Jones",
    role: "[Role to confirm]",
    company: "[Company to confirm]",
  },
  {
    quote: "[Bonny to fill in once Baylee commits]",
    name: "Baylee Koopman",
    role: "[Role to confirm]",
    company: "[Company to confirm]",
  },
  {
    quote: "[Bonny to fill in once Sandhya commits]",
    name: "Sandhya Seshadri",
    role: "Multifamily Asset Management Coach, Founder of ACE Operators",
    company: "ACE Operators",
  },
];
