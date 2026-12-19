export type UsJurisdiction = {
  code: string; // e.g. US-CA
  name: string;
  propertySystem: "community" | "equitable";
};

/** High-level property regime labels for MVP (content packs deepen this in M4). */
export const US_JURISDICTIONS: UsJurisdiction[] = [
  { code: "US-AL", name: "Alabama", propertySystem: "equitable" },
  { code: "US-AK", name: "Alaska", propertySystem: "equitable" },
  { code: "US-AZ", name: "Arizona", propertySystem: "community" },
  { code: "US-AR", name: "Arkansas", propertySystem: "equitable" },
  { code: "US-CA", name: "California", propertySystem: "community" },
  { code: "US-CO", name: "Colorado", propertySystem: "equitable" },
  { code: "US-CT", name: "Connecticut", propertySystem: "equitable" },
  { code: "US-DE", name: "Delaware", propertySystem: "equitable" },
  { code: "US-DC", name: "District of Columbia", propertySystem: "equitable" },
  { code: "US-FL", name: "Florida", propertySystem: "equitable" },
  { code: "US-GA", name: "Georgia", propertySystem: "equitable" },
  { code: "US-HI", name: "Hawaii", propertySystem: "equitable" },
  { code: "US-ID", name: "Idaho", propertySystem: "community" },
  { code: "US-IL", name: "Illinois", propertySystem: "equitable" },
  { code: "US-IN", name: "Indiana", propertySystem: "equitable" },
  { code: "US-IA", name: "Iowa", propertySystem: "equitable" },
  { code: "US-KS", name: "Kansas", propertySystem: "equitable" },
  { code: "US-KY", name: "Kentucky", propertySystem: "equitable" },
  { code: "US-LA", name: "Louisiana", propertySystem: "community" },
  { code: "US-ME", name: "Maine", propertySystem: "equitable" },
  { code: "US-MD", name: "Maryland", propertySystem: "equitable" },
  { code: "US-MA", name: "Massachusetts", propertySystem: "equitable" },
  { code: "US-MI", name: "Michigan", propertySystem: "equitable" },
  { code: "US-MN", name: "Minnesota", propertySystem: "equitable" },
  { code: "US-MS", name: "Mississippi", propertySystem: "equitable" },
  { code: "US-MO", name: "Missouri", propertySystem: "equitable" },
  { code: "US-MT", name: "Montana", propertySystem: "equitable" },
  { code: "US-NE", name: "Nebraska", propertySystem: "equitable" },
  { code: "US-NV", name: "Nevada", propertySystem: "community" },
  { code: "US-NH", name: "New Hampshire", propertySystem: "equitable" },
  { code: "US-NJ", name: "New Jersey", propertySystem: "equitable" },
  { code: "US-NM", name: "New Mexico", propertySystem: "community" },
  { code: "US-NY", name: "New York", propertySystem: "equitable" },
  { code: "US-NC", name: "North Carolina", propertySystem: "equitable" },
  { code: "US-ND", name: "North Dakota", propertySystem: "equitable" },
  { code: "US-OH", name: "Ohio", propertySystem: "equitable" },
  { code: "US-OK", name: "Oklahoma", propertySystem: "equitable" },
  { code: "US-OR", name: "Oregon", propertySystem: "equitable" },
  { code: "US-PA", name: "Pennsylvania", propertySystem: "equitable" },
  { code: "US-RI", name: "Rhode Island", propertySystem: "equitable" },
  { code: "US-SC", name: "South Carolina", propertySystem: "equitable" },
  { code: "US-SD", name: "South Dakota", propertySystem: "equitable" },
  { code: "US-TN", name: "Tennessee", propertySystem: "equitable" },
  { code: "US-TX", name: "Texas", propertySystem: "community" },
  { code: "US-UT", name: "Utah", propertySystem: "equitable" },
  { code: "US-VT", name: "Vermont", propertySystem: "equitable" },
  { code: "US-VA", name: "Virginia", propertySystem: "equitable" },
  { code: "US-WA", name: "Washington", propertySystem: "community" },
  { code: "US-WV", name: "West Virginia", propertySystem: "equitable" },
  { code: "US-WI", name: "Wisconsin", propertySystem: "community" },
  { code: "US-WY", name: "Wyoming", propertySystem: "equitable" },
];

export function getJurisdiction(code: string | undefined) {
  return US_JURISDICTIONS.find((j) => j.code === code);
}

/** Questionnaire answers store ISO-style codes such as `US-CA`. */
export function isSupportedJurisdiction(code: string | undefined) {
  const jurisdiction = getJurisdiction(code);
  if (!jurisdiction) return false;
  const abbr = jurisdiction.code.replace(/^US-/, "");
  // USPS abbreviations are two letters. DC is a district, not a state.
  return abbr.length === 2 && abbr !== "DC";
}
