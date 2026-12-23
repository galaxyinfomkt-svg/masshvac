import type { LocalFaq } from "../types";
import heating from "./heating-installation-repair.json";
import cooling from "./air-conditioning-installation-repair.json";
import heatPumps from "./heat-pumps-ductless-mini-splits.json";
import maintenance from "./hvac-maintenance-tune-ups.json";
import iaq from "./indoor-air-quality.json";

/** Own, sourced copy for a /services/<slug> page (replaces the old template text). */
export interface LocalServicePage {
  slug: string;
  quickAnswer: string;
  body: string[];
  faq: LocalFaq[];
  sources: { label: string; url: string }[];
}

const pages: Record<string, LocalServicePage> = {
  "heating-installation-repair": heating as LocalServicePage,
  "air-conditioning-installation-repair": cooling as LocalServicePage,
  "heat-pumps-ductless-mini-splits": heatPumps as LocalServicePage,
  "hvac-maintenance-tune-ups": maintenance as LocalServicePage,
  "indoor-air-quality": iaq as LocalServicePage,
};

export function getServiceContent(slug: string): LocalServicePage | undefined {
  return pages[slug];
}
