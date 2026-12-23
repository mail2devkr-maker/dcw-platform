export const DCW = {
  shortName: "DCW",
  publicName: "DCW",
  tagline: "Technology and product development for practical work.",
  /** Search and social snippet: kept under 160 characters so it is not cut off. */
  metaDescription:
    "DCW designs and builds web platforms, online stores, mobile apps, AI workflows and games, including FastQue, IRISH and Swarnanjali Jewels.",
  definition:
    "DCW is a technology and product development brand focused on digital products, AI-enabled solutions, web platforms, business automation systems, games, and practical software ventures. FastQue and IRISH are products powered by DCW; LAM360 and ASHENGRID: SURVIVAL are active products in development.",
} as const;

export const IRISH = {
  name: "IRISH",
  productLine: "AI Project Execution Platform",
  positioning: "Master AI, presented by DCW",
  searchName: "IRISH AI",
  status: "Development preview",
  definition:
    "IRISH is DCW's local-first AI Project Execution Platform for planning, bounded specialist execution, verifiable evidence, validation, and owner-controlled publication.",
} as const;

export const PUBLIC_HOSTS = {
  dcw: "dcw.co.in",
  dcwWww: "www.dcw.co.in",
  irish: "irish.dcw.co.in",
  lam360: "lam360.dcw.co.in",
  ashengrid: "ashengrid.dcw.co.in",
} as const;

export const PRIVILEGED_HOSTS = {
  mcp: "mcp.dcw.co.in",
  auth: "auth.dcw.co.in",
} as const;

export const PUBLIC_URLS = {
  dcw: "https://dcw.co.in",
  irish: "https://irish.dcw.co.in",
  lam360: "https://lam360.dcw.co.in",
  ashengrid: "https://ashengrid.dcw.co.in",
  githubIrish: "https://github.com/mail2devkr-maker/irish",
} as const;

export function siteUrl(kind: "dcw" | "irish"): string {
  const configured = kind === "dcw" ? process.env.NEXT_PUBLIC_DCW_URL : process.env.NEXT_PUBLIC_IRISH_URL;
  const fallback = kind === "dcw" ? PUBLIC_URLS.dcw : PUBLIC_URLS.irish;
  return (configured ?? fallback).replace(/\/+$/, "");
}

export function githubIrishUrl(): string {
  return process.env.NEXT_PUBLIC_GITHUB_IRISH ?? PUBLIC_URLS.githubIrish;
}
