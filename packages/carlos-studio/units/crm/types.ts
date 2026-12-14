/** The person a deal is with, as People knows them: an id and a name. */
export interface DealContact {
  id: string;
  name: string;
  email: string;
}

/** A deal's next step, the one Tasks will show: a day and what to do. */
export interface DealNext {
  date: string;
  text: string;
}

export type DealStage = "lead" | "contacted" | "negotiating" | "active" | "done";
export type DealFormat = "reel" | "carousel" | "story" | "meetup" | "bundle";
export type ProposalStatus = "draft" | "sent" | "replied" | "declined";

/** A deal record, `deals/<slug>.md` (type `deal`). */
export interface Deal {
  id: string;
  type: "deal";
  slug?: string;
  title: string;
  brand: string;
  contact: DealContact;
  stage: DealStage;
  value: number;
  currency: string;
  barter: boolean;
  format: DealFormat;
  next: DealNext;
  brief: string;
  accountId: string;
  proposalStatus: ProposalStatus | "";
  closedAt: string | null;
  paidAt: string | null;
  createdAt: string | null;
  updatedAt: string | null;
  body: string;
}

/** The headline numbers of the deals page (`dealStats`). */
export interface DealStats {
  inPlay: number;
  inPlayCount: number;
  closedQuarter: number;
  closedQuarterDelta: number;
  avgPerReel: number;
  repliesDue: number;
}

export interface MediaKitRate {
  id: string;
  label: string;
  price: number;
}

export interface MediaKitCollaboration {
  name: string;
  what: string;
  when: string;
}

/** The hand-filled numbers a media kit shows when Posts has no results. */
export interface MediaKitNumbers {
  followers: number;
  reach: number;
  engagement: number;
  best: number;
}

/** The media kit record, `branding/media-kit` (type `media-kit`). */
export interface MediaKit {
  [key: string]: unknown;
  id: string;
  type: "media-kit";
  title: string;
  name: string;
  handle: string;
  tagline: string;
  description: string;
  rates: MediaKitRate[];
  currency: string;
  highlights: string[];
  numbers: MediaKitNumbers;
  collaborations: "auto" | MediaKitCollaboration[];
  updatedAt: string | null;
  body: string;
}

/** One post's latest result, as Posts keeps it in its record's `metrics`. */
export interface PostResult {
  at?: string;
  views?: number;
  likes?: number;
  comments?: number;
  saves?: number;
  reach?: number;
}

/** A Post record read from Posts' folder, only the result this unit needs. */
export interface PostRecord {
  metrics?: PostResult[];
}

export interface MediaKitProposal {
  dealId: string;
  brand: string;
  status: ProposalStatus;
}

/** The media kit as a page draws it (`assembleMediaKit`). */
export interface AssembledMediaKit {
  name: string;
  handle: string;
  tagline: string;
  description: string;
  rates: MediaKitRate[];
  currency: string;
  highlights: string[];
  numbers: MediaKitNumbers;
  collaborations: MediaKitCollaboration[];
  proposals: MediaKitProposal[];
  avgPerReel: number;
  postsCount: number;
  source: "posts" | "kit";
  pulledAt: string | null;
}
