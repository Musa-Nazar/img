export type EvidenceCategory = "reason" | "steps" | "forecast";

export interface EvidenceCardType {
  id: string;
  code: string;
  category: EvidenceCategory;
  badgeLabel: string;
  topic: string;
  subtopic: string;
  title: string;
  caption: string;
  locationLabel: string;
  locationIcon: string;
  imageUrl: string;
  imageAlt: string;
}
