import type { StepDefinition } from "./types";
import { US_JURISDICTIONS } from "./us-states";

const stateOptions = US_JURISDICTIONS.map((j) => ({
  value: j.code,
  label: j.name,
}));

export const QUESTIONNAIRE_STEPS: StepDefinition[] = [
  {
    id: "jurisdiction",
    title: "Where will you marry / live?",
    whyWeAsk:
      "Property rules differ by state. We start here so later questions and your draft use the right framing — not a generic template.",
    fields: [
      {
        id: "jurisdiction",
        label: "Primary US state or DC for this agreement",
        type: "select",
        required: true,
        options: stateOptions,
        placeholder: "Select a state",
      },
      {
        id: "jurisdictionNote",
        label: "Anything else about where you live or plan to move?",
        type: "textarea",
        placeholder: "Optional — e.g. splitting time between two states",
      },
    ],
  },
  {
    id: "parties",
    title: "Who’s in this agreement?",
    whyWeAsk:
      "We need both parties’ names and a rough wedding timing so the draft can refer to you correctly. Approximate dates are fine.",
    fields: [
      {
        id: "partyAName",
        label: "Your full legal name",
        type: "text",
        required: true,
        placeholder: "Alex Rivera",
      },
      {
        id: "partyBName",
        label: "Partner’s full legal name",
        type: "text",
        required: true,
        placeholder: "Jordan Lee",
      },
      {
        id: "marriageDateApprox",
        label: "Approximate marriage date (or target window)",
        type: "text",
        required: true,
        placeholder: "e.g. June 2027 or already married",
        allowUnsure: true,
      },
    ],
  },
  {
    id: "residency",
    title: "Residency basics",
    whyWeAsk:
      "Where you live now (and plan to live) can affect which formalities and checklists we surface later. This is informational, not tax advice.",
    fields: [
      {
        id: "currentResidency",
        label: "Where do you primarily live today?",
        type: "select",
        required: true,
        options: stateOptions,
        placeholder: "Select a state",
      },
      {
        id: "partnerResidencySame",
        label: "Does your partner primarily live in the same state?",
        type: "radio",
        required: true,
        options: [
          { value: "yes", label: "Yes" },
          { value: "no", label: "No" },
          { value: "unsure", label: "Unsure / discuss later" },
        ],
      },
    ],
  },
  {
    id: "property",
    title: "Separate vs shared property",
    whyWeAsk:
      "This preference drives how the draft treats assets brought into the marriage versus what you build together. You can refine details in later steps.",
    fields: [
      {
        id: "propertyPreference",
        label: "Overall preference",
        type: "radio",
        required: true,
        allowUnsure: true,
        options: [
          {
            value: "keep_separate",
            label: "Keep premarital assets largely separate",
          },
          {
            value: "share_some",
            label: "Share some categories; keep others separate",
          },
          {
            value: "mostly_shared",
            label: "Treat most marital gains as shared",
          },
        ],
      },
      {
        id: "propertyNotes",
        label: "Anything important about how you want property handled?",
        type: "textarea",
        placeholder: "Optional notes",
      },
    ],
  },
  {
    id: "real_estate",
    title: "Real estate",
    whyWeAsk:
      "Homes and land are often the largest assets in a prenup. Even a short note helps the draft include the right clause types.",
    fields: [
      {
        id: "ownsRealEstate",
        label: "Do either of you own real estate (or expect to soon)?",
        type: "radio",
        required: true,
        options: [
          { value: "yes", label: "Yes" },
          { value: "no", label: "No" },
          { value: "unsure", label: "Unsure / discuss later" },
        ],
      },
      {
        id: "realEstateNotes",
        label: "Describe properties or plans (city/state is enough)",
        type: "textarea",
        placeholder: "Optional if you answered No",
        allowUnsure: true,
      },
    ],
  },
  {
    id: "business",
    title: "Business & startups",
    whyWeAsk:
      "Business ownership and founder equity often need clearer treatment than a generic template provides.",
    fields: [
      {
        id: "ownsBusiness",
        label: "Do either of you own a business or plan to start one?",
        type: "radio",
        required: true,
        options: [
          { value: "yes", label: "Yes" },
          { value: "no", label: "No" },
          { value: "unsure", label: "Unsure / discuss later" },
        ],
      },
      {
        id: "businessNotes",
        label: "Ownership, role, or startup plans",
        type: "textarea",
        placeholder: "Optional",
        allowUnsure: true,
      },
    ],
  },
  {
    id: "equity_ip",
    title: "Equity, RSUs & IP",
    whyWeAsk:
      "Comp packages and intellectual property can be a big part of “what you’ve built.” We keep this high-level for the draft.",
    fields: [
      {
        id: "hasEquityOrIp",
        label: "Equity, RSUs/options, patents, or other IP in play?",
        type: "radio",
        required: true,
        options: [
          { value: "yes", label: "Yes" },
          { value: "no", label: "No" },
          { value: "unsure", label: "Unsure / discuss later" },
        ],
      },
      {
        id: "equityIpNotes",
        label: "Briefly describe (employer names optional)",
        type: "textarea",
        placeholder: "Optional",
        allowUnsure: true,
      },
    ],
  },
  {
    id: "debts",
    title: "Debts",
    whyWeAsk:
      "Student loans, credit cards, and other debts are a common reason people want clarity before marriage.",
    fields: [
      {
        id: "hasDebts",
        label: "Significant debts to address in the draft?",
        type: "radio",
        required: true,
        options: [
          { value: "yes", label: "Yes" },
          { value: "no", label: "No" },
          { value: "unsure", label: "Unsure / discuss later" },
        ],
      },
      {
        id: "debtNotes",
        label: "What kinds of debts, and any preferences for responsibility?",
        type: "textarea",
        placeholder: "Optional",
        allowUnsure: true,
      },
    ],
  },
  {
    id: "inheritances",
    title: "Inheritances & gifts",
    whyWeAsk:
      "Many couples want inheritances and family gifts to stay with the receiving partner. Saying so early keeps the draft aligned.",
    fields: [
      {
        id: "inheritancePreference",
        label: "How should inheritances and large gifts be treated?",
        type: "radio",
        required: true,
        allowUnsure: true,
        options: [
          {
            value: "keep_separate",
            label: "Keep them separate property of the recipient",
          },
          {
            value: "case_by_case",
            label: "Case-by-case / discuss specifics later",
          },
          {
            value: "shared",
            label: "Treat them as shared",
          },
        ],
      },
      {
        id: "inheritanceNotes",
        label: "Optional details",
        type: "textarea",
        placeholder: "Family expectations, known upcoming gifts, etc.",
      },
    ],
  },
  {
    id: "support",
    title: "Spousal support preferences",
    whyWeAsk:
      "Support (alimony) rules vary by state, and some preferences may not be enforceable. We capture intent for draft language only — counsel should review.",
    fields: [
      {
        id: "supportPreference",
        label: "High-level preference",
        type: "radio",
        required: true,
        allowUnsure: true,
        options: [
          {
            value: "waive_if_allowed",
            label: "Prefer to waive or limit support where allowed",
          },
          {
            value: "keep_available",
            label: "Prefer to leave support available / decide later",
          },
          {
            value: "custom",
            label: "Want custom terms (describe below)",
          },
        ],
      },
      {
        id: "supportNotes",
        label: "Notes on support (optional)",
        type: "textarea",
        placeholder: "Duration, caps, or “discuss with lawyers”",
      },
    ],
  },
  {
    id: "personal",
    title: "Pets & personal property",
    whyWeAsk:
      "A lightweight catch-all for pets, sentimental items, or personal belongings you want called out.",
    fields: [
      {
        id: "petsOrPersonal",
        label: "Anything to call out about pets or personal property?",
        type: "radio",
        required: true,
        options: [
          { value: "yes", label: "Yes — I’ll describe" },
          { value: "no", label: "Nothing special" },
          { value: "unsure", label: "Unsure / discuss later" },
        ],
      },
      {
        id: "personalNotes",
        label: "Details",
        type: "textarea",
        placeholder: "Optional",
      },
    ],
  },
  {
    id: "legacy",
    title: "Death & life insurance (optional)",
    whyWeAsk:
      "This is not estate planning. Optional high-level wishes help the draft mention life insurance or beneficiary intent without pretending to be a will.",
    fields: [
      {
        id: "legacyWishes",
        label: "Any high-level wishes to note?",
        type: "radio",
        required: true,
        options: [
          { value: "skip", label: "Skip for now" },
          { value: "note", label: "Yes — brief note below" },
          { value: "unsure", label: "Unsure / discuss later" },
        ],
      },
      {
        id: "legacyNotes",
        label: "Optional note (not a will or trust)",
        type: "textarea",
        placeholder: "e.g. keep life insurance beneficiary discussions open",
      },
    ],
  },
];

export const TOTAL_STEPS = QUESTIONNAIRE_STEPS.length;
