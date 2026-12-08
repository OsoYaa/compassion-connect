export const donationDetails = {
  organization: "Brandon Forever 22 Legacy",
  organizationAddress: "Rruga “Sulejman Delvina”, Pallati “Alsjon”, Shkalla 1, Ap.5, Tiranë",
  accountName: "Brandon Forever 22 Legacy",
  bankName: "Intesa Sanpaolo Bank Albania",
  bankAddress: "Rruga Ismail Qemali 24, Tiranë 1001",
  swift: "USALALTRXXX",
  accounts: [
    { currency: "LEK", iban: "AL45208110080000108012031801" },
    { currency: "EUR", iban: "AL18208110080000108012031802" },
  ],
} as const;

// People visitors can donate for. Each has its own page at /donate/<id>.
// Add verified campaign or checkout URLs here when supplied by the organization.
export type HumanStory = { id: string; name: string; options: { id: string; name: string; url: string | null }[] };
export const humanStories: HumanStory[] = [
  // Motrat Sinani and the HappyPot option were removed on request.
  { id: "erald-muca", name: "Erald Muça", options: [{ id: "pavel-andreev", name: "Pavel Andreev", url: "https://pavelandreev.org/sq/campaign/eraldi-11-vjet-ne-kome-prinderit-e-tij-kane-nevoje-per-ne" }] },
];
