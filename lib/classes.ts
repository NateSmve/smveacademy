export interface ClassSession {
  id: string;
  date: string; // ISO date string
  time: string; // e.g. "9:00 AM – 5:00 PM"
  location: string;
  address: string;
  spotsTotal: number;
  spotsRemaining: number;
  priceInCents: number; // e.g. 15000 = $150.00
  instructor: string;
  language: "English" | "Spanish" | "Bilingual";
  includesExamVoucher: boolean;
}

// Update these dates and details as new classes are scheduled.
// spotsRemaining should be kept current — connect to a DB for live tracking in the future.
export const upcomingClasses: ClassSession[] = [
  {
    id: "cls-2026-04-05",
    date: "2026-04-05",
    time: "9:00 AM – 5:00 PM",
    location: "SMVE Academy Training Center",
    address: "To be announced — Dallas, TX area",
    spotsTotal: 20,
    spotsRemaining: 20,
    priceInCents: 15000, // $150.00
    instructor: "SMVE Academy Staff",
    language: "English",
    includesExamVoucher: true,
  },
  {
    id: "cls-2026-04-19",
    date: "2026-04-19",
    time: "9:00 AM – 5:00 PM",
    location: "SMVE Academy Training Center",
    address: "To be announced — Dallas, TX area",
    spotsTotal: 20,
    spotsRemaining: 20,
    priceInCents: 15000,
    instructor: "SMVE Academy Staff",
    language: "Bilingual",
    includesExamVoucher: true,
  },
  {
    id: "cls-2026-05-03",
    date: "2026-05-03",
    time: "9:00 AM – 5:00 PM",
    location: "SMVE Academy Training Center",
    address: "To be announced — Dallas, TX area",
    spotsTotal: 20,
    spotsRemaining: 20,
    priceInCents: 15000,
    instructor: "SMVE Academy Staff",
    language: "English",
    includesExamVoucher: true,
  },
];

export function formatPrice(cents: number): string {
  return `$${(cents / 100).toFixed(0)}`;
}

export function formatDate(isoDate: string): string {
  const date = new Date(isoDate + "T12:00:00"); // avoid timezone offset issues
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
