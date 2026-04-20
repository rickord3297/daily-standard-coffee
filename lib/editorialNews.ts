/** Technical news lines for the landing “What’s new” feed — swap for CMS later. */

export type EditorialNewsItem = {
  date: string;
  /** ISO 8601 for <time dateTime> */
  dateIso: string;
  title: string;
  description: string;
  href: string;
};

export const EDITORIAL_NEWS: EditorialNewsItem[] = [
  {
    date: "04.19.26",
    dateIso: "2026-04-19",
    title: "BOURBON BARREL COLD BREW",
    description: "NOW EXTRACTING.",
    href: "/?category=cold_brew",
  },
  {
    date: "04.12.26",
    dateIso: "2026-04-12",
    title: "SUMATRA LOT 08",
    description: "CUPPING NOTES LOCKED — RELEASE TBD.",
    href: "/?category=beans",
  },
  {
    date: "04.02.26",
    dateIso: "2026-04-02",
    title: "MERCH RESTOCK",
    description: "PROCEDURE MANUAL TOTE BACK IN RUN.",
    href: "/?category=merch",
  },
  {
    date: "03.28.26",
    dateIso: "2026-03-28",
    title: "ROAST SCHEDULE",
    description: "TWO-BATCH TUESDAYS — DEER PARK.",
    href: "/process",
  },
];
