import { NextResponse } from "next/server";

export function GET() {
  const body = `# Aligned Asset Management

> Fractional asset management for multifamily real estate. We charge as a percentage of property revenue — operators get paid when properties perform. Founded by Bonny Wayman and Eric Nelson, who together also operate 1,200+ multifamily units as GPs at Wild Oak Capital.

## What We Do
- /what-we-do: Operations oversight, CapEx management, reporting, acquisitions support, AI-augmented operations

## How We Work
- /how-we-work: Anonymized client case scenarios

## Team
- /team: Founder and team bios

## FAQ
- /faq: Common questions about fractional asset management, pricing, and fit

## Contact
- /contact: Schedule a discovery call with Eric or Bonny
`;
  return new NextResponse(body, {
    headers: { "Content-Type": "text/plain" },
  });
}
