export type ServicePillar = {
  id: string;
  icon: string;
  title: string;
  description: string;
  body: string;
  bullets: string[];
};

export const services: ServicePillar[] = [
  {
    id: "operations",
    icon: "Building2",
    title: "Operations & PM Oversight",
    description: "Weekly meetings, occupancy strategy, vendor selection, real-time problem-solving.",
    body: "Weekly meetings with your property management team. Lease-up and occupancy strategy. Vendor selection and contract review. Real-time problem-solving when things go sideways — and they always do.",
    bullets: [
      "Weekly or bi-weekly PM team meetings",
      "Direct communication with on-site management",
      "Vendor vetting, scope discipline, and contract review",
    ],
  },
  {
    id: "capex",
    icon: "HardHat",
    title: "CapEx & Renovation Management",
    description: "Bid spreads, vendor vetting, scope discipline, and budget tracking.",
    body: "Bid spreads, vendor vetting, scope discipline, and budget tracking. We've watched contractors try to slip $40K mobilization fees into asphalt contracts. We won't.",
    bullets: [
      "Multi-bid analysis with apples-to-apples comparison",
      "Renovation scope and timeline management",
      "CapEx spending tracking against budget",
    ],
  },
  {
    id: "reporting",
    icon: "BarChart3",
    title: "Reporting",
    description: "Monthly KPI dashboards built for decision-making, not filing. Quarterly investor reports LPs actually read.",
    body: "Monthly KPI dashboards built for actual decision-making, not for filing. Quarterly investor reports that LPs actually read.",
    bullets: [
      "Monthly Executive KPI Reports tracking NOI vs. budget, occupancy, delinquency, and DSCR",
      "Beautifully designed quarterly investor reports",
      "Custom reporting tailored to your investor expectations",
    ],
  },
  {
    id: "acquisitions",
    icon: "Search",
    title: "Acquisitions & Dispositions Support",
    description: "Underwriting, due diligence, fraud detection on rent rolls, transition planning.",
    body: "Underwriting, due diligence, fraud detection on certified rent rolls (yes, this is a thing — we've seen it), transition planning, and disposition strategy when it's time.",
    bullets: [
      "Pre-LOI underwriting review",
      "Full due diligence support including PM transition planning",
      "Disposition strategy and broker selection",
    ],
  },
  {
    id: "ai",
    icon: "Cpu",
    title: "AI-Augmented Operations",
    description: "Proprietary AI tools for oversight, contract review, deal analysis, and reporting.",
    body: "We've built our own AI tools for oversight, contract review, deal analysis, and reporting. They run faster than spreadsheets and they don't take Fridays off. That speed becomes your edge — and we don't charge extra for it.",
    bullets: [
      "Property-specific AI agents that monitor leasing, delinquency, and capex daily",
      "AI-assisted contract review (we've caught vendor markups and missing warranty terms this way)",
      "Automated reporting pipelines that turn raw PM data into investor-ready dashboards",
    ],
  },
];
