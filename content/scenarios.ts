export type CaseScenario = {
  id: string;
  title: string;
  situation: string;
  actions: string[];
  outcome: string;
  statHighlight: string;
};

export const scenarios: CaseScenario[] = [
  {
    id: "rent-roll-fraud",
    title: "A 100-Unit Acquisition Where the Rent Roll Wasn't Real",
    situation:
      "A multifamily syndication group brought us in to support the close of a 100-unit B-class value-add in a Texas secondary market. The property was financed through Freddie Mac with CBRE Capital Markets running the debt placement. On paper, the deal looked clean — occupancy in the low 90s, manageable delinquency, and a reasonable T12. In due diligence, the picture changed. We pulled tenant ledgers and cross-referenced them against the seller's certified rent roll. Security deposits had been manipulated, occupancy had been padded with fabricated leases, and the actual collected revenue was meaningfully lower than what the seller had represented. Closing was three weeks away.",
    actions: [
      "Built a unit-by-unit reconciliation between the certified rent roll, ledgers, and bank deposits to quantify the actual cash flow vs. the represented one",
      "Documented every fabrication and the dollar exposure it represented",
      "Coordinated with the sponsor's counsel on a closing credit negotiation tied to the verified delinquency and occupancy",
      "Stood up a complete post-close infrastructure during the closing window: HUD-92458 form, contractor-facing PCA extracts, a delinquency tracker built across nine reporting periods, and a transition plan with the incoming property management company",
      "Onboarded the new PM, including weekly call cadence, KPI definitions, and reporting requirements before they took the keys",
    ],
    outcome:
      "The deal closed on time with a closing credit that protected ownership's basis. Within 60 days post-close, occupancy stabilized, delinquency was being tracked and worked weekly, and the renovation pipeline was bid and ready to execute. CapEx scope — foundation, roof, painting, asphalt, pool — was vendor-bid and in execution within 90 days.",
    statHighlight: "Closed on time. Closing credit secured. CapEx in execution within 90 days.",
  },
  {
    id: "loan-reset",
    title: "A 26-Unit West Coast Property Heading Into a Loan Reset",
    situation:
      "A small West Coast multifamily property came to us with deteriorating fundamentals: a tenant-caused flood event had triggered a $55,000 asbestos remediation across three units, occupancy had dropped to 81%, and NOI had been negative for several months. The tenant's renters insurance had a $100,000 cap that wasn't going to cover the full remediation and rebuild. Worst of all, a floating-rate loan was approaching its reset date — and at prevailing rates, the property was going to fail DSCR. The owners were stretched thin. They needed to know whether to invest in stabilization or move toward disposition.",
    actions: [
      "Reviewed the property insurance policy for the absolute asbestos exclusion and structured the claim strategy with the tenant's carrier to maximize recovery",
      "Sequenced the abatement contractor and rebuild crew back-to-back to avoid double mobilization costs — a quiet but real expense most owners miss",
      "Ran a refinance-vs-disposition analysis with real numbers: projected GPR at conservative occupancy, achievable NOI, supportable loan size at current rates, and proceeds-to-equity under a sale scenario",
      "Modeled the actual vs. supportable loan size under different lender assumptions — confirming the property would not refinance cleanly at scale",
      "Drafted a partner advisory document recommending sale with a target close window, including broker selection criteria and BOV vetting framework",
      "Took on direct communication with affected tenants, including English and Spanish letters explaining the asbestos remediation, EPA guidance, and the rebuild timeline",
    ],
    outcome:
      "Ownership had a clear, numbers-backed path forward instead of guessing through a loan reset. The remediation completed on time with no tenant complaints escalated to the state. The disposition strategy moved into execution with realistic broker selection and proceeds expectations.",
    statHighlight: "A property heading toward a covenant break became a controlled, planned exit — protecting equity and ownership bandwidth.",
  },
  {
    id: "right-sized-renovation",
    title: "An 80-Unit Value-Add Where Class-A Finishes Would Have Been the Wrong Answer",
    situation:
      "An 80-unit B/C value-add in an Oklahoma tertiary market needed exterior repositioning and a unit-level value-add plan. The temptation on every value-add deal is to throw class-A finishes at the renovation in pursuit of higher rents. But the submarket didn't support it. Comparable rents capped out at a level where granite countertops and stainless appliances would have produced negative ROI on the additional spend. The right plan wasn't more renovation — it was the right renovation, in the right places, at the right price.",
    actions: [
      "Replaced the roofs across the property — full tear-off, full warranty, structural fix not a band-aid",
      "Repainted the exterior in a color palette that read clean and modern without being \"luxe\"",
      "Renovated the laundry room, including evaluating and ultimately rejecting a 7-year exclusive laundry services contract whose terms would have boxed out future in-unit W/D upgrades",
      "Designed a light interior renovation package — durable LVP, matte black fixtures, two-tone cabinets, fresh paint — sized to the rents the submarket would actually pay",
      "Held the line on what not to do: no granite, no stainless, no $5K kitchen upgrades that wouldn't return",
      "Caught and addressed a property tax reassessment exposure post-acquisition that was running well above Year 2 underwriting",
    ],
    outcome:
      "The exterior repositioned cleanly. The interior package landed at a price-per-unit that supported the achievable rent rather than chasing a rent that wasn't there. The laundry contract was renegotiated with a sale/transfer carve-out and an exclusivity scope that protected future upgrades.",
    statHighlight: "Ownership got a renovation plan calibrated to the submarket they're actually in — not the submarket their pro forma wished they were in.",
  },
];
