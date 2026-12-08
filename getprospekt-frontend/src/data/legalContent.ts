export type LegalDocKey = "privacy" | "terms";

export interface LegalHighlight {
  eyebrow: string;
  title: string;
  description: string;
}

export interface LegalBullet {
  label?: string;
  text: string;
}

export interface LegalSubsection {
  title: string;
  text: string;
}

export interface LegalSection {
  id: string;
  number: string;
  title: string;
  paragraphs?: string[];
  bullets?: LegalBullet[];
  subsections?: LegalSubsection[];
  callout?: {
    label: string;
    text: string;
  };
}

export interface LegalDocument {
  key: LegalDocKey;
  slug: string;
  navLabel: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  docRef: string;
  effectiveDate: string;
  lastUpdated: string;
  preamble: string;
  highlights?: LegalHighlight[];
  sections: LegalSection[];
  showPrivacyRequestForm?: {
    badge: string;
    heading: string;
    description: string;
    defaultSubject: string;
    requestTypes: string[];
    submitLabel: string;
  };
}

export const GETPROSPEKT_CONTACT = {
  brand: "GETprospeKt",
  website: "https://getprospekt.co/",
  email: "kalpesh@getprospekt.co",
  phone: "9904150300",
  address:
    "03 FLOOR F: NO 301 O WINGLAKESIDE PALAVA KHONI, THANE KALYAN, THANE 421204, MAHARASHTRA",
};

export const LEGAL_DOC_TABS: Array<{ key: LegalDocKey; label: string; to: string }> = [
  { key: "privacy", label: "Privacy Policy", to: "/privacy-policy" },
  { key: "terms", label: "Terms & Conditions", to: "/terms-and-conditions" },
];

export const LEGAL_DOCUMENTS: Record<LegalDocKey, LegalDocument> = {
  privacy: {
    key: "privacy",
    slug: "/privacy-policy",
    navLabel: "Privacy Policy",
    eyebrow: "GETPROSPEKT TRUST & PRIVACY",
    title: "Privacy Policy",
    subtitle:
      "How GETprospeKt collects, verifies, protects, and governs business contact details across our editorial network and B2B demand-generation programs.",
    docRef: "GP-PRV-2026",
    effectiveDate: "January 1, 2026",
    lastUpdated: "December 2026",
    preamble:
      "This Privacy Policy describes how GETprospeKt (accessible at https://getprospekt.co/) handles business and professional information submitted through our digital publications, gated research assets, webinars, newsletters, and B2B lead-generation services. By visiting our website, subscribing to an editorial brand, or downloading gated content, you acknowledge the data handling practices outlined below.",
    sections: [
      {
        id: "scope-applicability",
        number: "1",
        title: "Scope & Regulatory Standards",
        paragraphs: [
          "This Policy governs data processed across GETprospeKt's public web pages, specialist B2B media brands (Enterprise Current, CyberDefense Journal, Cloud Enterprise, Growth Marketer, Enterprise AI Brief, and Fintech Perspective), whitepaper and case study hubs, event portals, and client campaign workflows.",
          "Our privacy controls are structured to align with recognized international data protection and B2B communication standards governing lawful consent, transparent notice, security safeguards, and opt-out compliance.",
        ],
      },
      {
        id: "controller-processor-roles",
        number: "2",
        title: "Data Controller & Data Processor Roles",
        paragraphs: [
          "Depending on how you interact with GETprospeKt, our operational capacity varies:",
        ],
        bullets: [
          {
            label: "As Data Controller",
            text: "When you browse getprospekt.co, subscribe to our newsletters, submit general contact enquiries, or register for GETprospeKt editorial resources, we determine why and how your business contact details are processed.",
          },
          {
            label: "As Data Processor / Service Provider",
            text: "When executing client-commissioned Human-Verified Data, MQL Generation, SQL Generation, BANT-Qualified Lead, Appointment Generation, or Webinar Campaigns, GETprospeKt processes specified lead deliverables in accordance with documented client campaign instructions and data protection addenda.",
          },
        ],
      },
      {
        id: "categories-of-data",
        number: "3",
        title: "Categories of Professional Information Collected",
        paragraphs: [
          "GETprospeKt collects strictly business-related attributes required to qualify B2B buyer interest and deliver requested industry publications. We do not intentionally solicit sensitive personal categories (such as medical records, biometric data, or personal payment cards) on public resource or enquiry forms.",
        ],
        subsections: [
          {
            title: "A. Business Identity & Contact Information",
            text: "First name, last name, corporate work email address, business phone number, and company office location or postal code where enabled on specific forms.",
          },
          {
            title: "B. Firmographic & Role Attributes",
            text: "Job title, decision-making seniority, department focus, organization name, industry classification, and company headcount bracket.",
          },
          {
            title: "C. Technical & Form Audit Records",
            text: "IP address, browser type, referral URL, timestamp of asset download or newsletter signup, and clear records of consent checkboxes selected at submission.",
          },
        ],
      },
      {
        id: "lawful-bases",
        number: "4",
        title: "Lawful Bases for Processing",
        paragraphs: [
          "Every processing activity undertaken by GETprospeKt relies on a recognized legal foundation:",
        ],
        bullets: [
          {
            label: "Explicit Opt-In Consent",
            text: "Used when you voluntarily submit gated asset forms, select marketing or partner-sharing checkboxes, register for sponsored webinars, or join our newsletter distributions.",
          },
          {
            label: "Legitimate Business Interests",
            text: "Used to measure audience engagement, maintain site reliability, validate B2B contact accuracy, and conduct compliant B2B outreach aligned with relevant professional roles.",
          },
          {
            label: "Contractual Fulfillment",
            text: "Used to deliver agreed deliverables, qualified leads, and reporting obligations under client campaign agreements.",
          },
          {
            label: "Legal & Regulatory Duties",
            text: "Used where disclosure or record retention is required to satisfy tax, accounting, fraud-prevention, or statutory compliance mandates.",
          },
        ],
      },
      {
        id: "verification-sourcing",
        number: "5",
        title: "First-Party Collection & Human Verification Standards",
        paragraphs: [
          "Unlike bulk list brokers, GETprospeKt builds campaign and publication audiences through direct content registrations, editorial opt-ins, and manual research workflows.",
        ],
        callout: {
          label: "Human-Verified Quality Pledge",
          text: "Every prospect record handled within GETprospeKt's human verification workflows is reviewed for active work email deliverability, current role accuracy, and relevant firmographic alignment—without relying on unverified third-party scraped contact dumps.",
        },
      },
      {
        id: "sponsor-disclosures",
        number: "6",
        title: "Partner Sponsors & Infrastructure Providers",
        paragraphs: [
          "When downloading sponsored whitepapers, playbooks, or case studies, our submission forms clearly explain whether your details are shared solely with GETprospeKt or also with designated campaign sponsors matching the topic you selected.",
          "Sponsoring enterprise solution providers receive contact data strictly to provide relevant follow-up regarding the downloaded material and must respect all unsubscribe and opt-out requests.",
          "GETprospeKt also works with trusted technology sub-processors for cloud hosting, database security, email delivery, and analytics under confidentiality and data protection commitments.",
        ],
      },
      {
        id: "international-transfers",
        number: "7",
        title: "Cross-Border Data Handling",
        paragraphs: [
          "Because GETprospeKt supports B2B marketers and business readers worldwide, contact details submitted through our platform may be processed across secure cloud infrastructure supporting our corporate office (" +
            GETPROSPEKT_CONTACT.address +
            ").",
          "Whenever business records move across regional boundaries, transfers are governed by standard contractual confidentiality safeguards and encrypted transmission controls.",
        ],
      },
      {
        id: "retention-governance",
        number: "8",
        title: "Data Retention & Suppression Lifecycle",
        paragraphs: [
          "We retain professional records only for as long as needed to deliver requested content, honor client campaign reporting windows, or comply with legal obligations:",
        ],
        bullets: [
          {
            label: "Active Subscriber & Enquiry Records",
            text: "Maintained while active engagement continues. Profiles showing zero interaction across 24 consecutive months are reviewed for archival or inactive suppression.",
          },
          {
            label: "Suppression & Opt-Out Lists",
            text: "Email addresses that have unsubscribed or requested do-not-contact status are kept securely in a minimal suppression log solely to ensure no future outreach is sent to those addresses.",
          },
        ],
      },
      {
        id: "security-controls",
        number: "9",
        title: "Security Safeguards & Incident Response",
        paragraphs: [
          "GETprospeKt employs layered technical and administrative measures to defend business records against unauthorized access, alteration, or loss:",
        ],
        bullets: [
          {
            label: "Encrypted Transport & Storage",
            text: "All form submissions and administrative sessions operate over HTTPS/TLS encryption, supported by protected cloud database storage.",
          },
          {
            label: "Restricted Administrative Access",
            text: "Dashboard and lead records are gated behind authenticated role-based access controls, salted credential hashing, and server-side authorization checks.",
          },
          {
            label: "Incident Handling",
            text: "Suspected security incidents are investigated immediately, with timely notification to impacted clients and supervisory regulators where legally mandated.",
          },
        ],
      },
      {
        id: "cookies-telemetry",
        number: "10",
        title: "Cookies & Essential Site Telemetry",
        paragraphs: [
          "GETprospeKt uses essential browser storage and lightweight session telemetry to keep navigation responsive, remember form context safely, and measure publication performance. You can restrict or clear non-essential cookies through your browser privacy controls at any time.",
        ],
      },
      {
        id: "business-audience-only",
        number: "11",
        title: "Enterprise Audience Only (Age Restriction)",
        paragraphs: [
          "GETprospeKt publications, research downloads, and lead-generation solutions are built strictly for adult business professionals (18 years and older). We do not knowingly collect information from minors and will delete any minor's record promptly upon discovery.",
        ],
      },
      {
        id: "privacy-contact",
        number: "12",
        title: "Contact GETprospeKt Privacy Team",
        paragraphs: [
          "Questions regarding this Privacy Policy, suppression requests, or partnership data governance may be sent directly to our privacy contact desk:",
        ],
        bullets: [
          { label: "Organization", text: GETPROSPEKT_CONTACT.brand },
          { label: "Privacy & Data Contact", text: GETPROSPEKT_CONTACT.email },
          { label: "Telephone", text: GETPROSPEKT_CONTACT.phone },
          { label: "Registered Office", text: GETPROSPEKT_CONTACT.address },
        ],
      },
    ],
  },

  terms: {
    key: "terms",
    slug: "/terms-and-conditions",
    navLabel: "Terms & Conditions",
    eyebrow: "GETPROSPEKT COMMERCIAL & SITE TERMS",
    title: "Terms & Conditions",
    subtitle:
      "Commercial and website terms governing access to GETprospeKt publications, gated resources, and B2B lead-generation engagements.",
    docRef: "GP-TRM-2026",
    effectiveDate: "January 1, 2026",
    lastUpdated: "December 2026",
    preamble:
      "These Terms & Conditions ('Terms') govern your use of https://getprospekt.co/, downloadable research reports, newsletters, and commercial B2B lead-generation engagements entered into with GETprospeKt. By accessing our platform, downloading materials, or executing a campaign specification or Insertion Order (IO), you agree to abide by these Terms.",
    sections: [
      {
        id: "acceptance-order-hierarchy",
        number: "1",
        title: "Acceptance of Terms & Order of Precedence",
        paragraphs: [
          "Using GETprospeKt's digital platform or signing a commercial Insertion Order (IO) or Statement of Work (SOW) confirms that you have authority to bind yourself or your organization to these Terms.",
          "If a signed Insertion Order or Master Services Agreement contains negotiated pricing, replacement timelines, or campaign terms that conflict with this document, the signed commercial agreement prevails for that specific campaign.",
        ],
      },
      {
        id: "service-scope",
        number: "2",
        title: "Scope of GETprospeKt Solutions & Publishing",
        paragraphs: [
          "GETprospeKt operates specialist B2B media brands alongside targeted lead-generation programs built around the client's desired qualification tier:",
        ],
        subsections: [
          {
            title: "A. Human-Verified Data & MQL Generation",
            text: "Delivery of manually verified B2B prospect datasets and marketing-qualified contacts engaged around agreed topic and Ideal Customer Profile (ICP) rules.",
          },
          {
            title: "B. SQL Generation & BANT-Qualified Leads",
            text: "Sales-ready leads and multi-criteria BANT prospects evaluated against confirmed budget, authority, business need, and buying timeline parameters.",
          },
          {
            title: "C. Appointment Generation & Webinar Campaigns",
            text: "Direct executive calendar meetings and targeted webinar registrations connecting enterprise buyers with client revenue teams.",
          },
        ],
      },
      {
        id: "icp-quality-replacement",
        number: "3",
        title: "Campaign Specifications & Lead Replacement Review",
        paragraphs: [
          "Lead deliverables are evaluated strictly against the agreed job functions, seniority tiers, company sizes, industry verticals, and geographic regions defined in the campaign brief or IO.",
        ],
        callout: {
          label: "Verification & Replacement Protocol",
          text: "If any delivered lead demonstrates an invalid/hard-bounced work email or clearly falls outside documented ICP criteria, Client may submit a review log within ten (10) business days of batch delivery so GETprospeKt can verify and supply a qualifying replacement promptly.",
        },
      },
      {
        id: "campaign-assets-data-ownership",
        number: "4",
        title: "Campaign Assets, Integrations & Lead Ownership",
        paragraphs: [
          "For dedicated client demand-generation programs, Client retains full ownership of the qualified lead records delivered under a paid Insertion Order as well as enquiries captured directly on Client-hosted landing pages.",
          "GETprospeKt retains ownership of its underlying editorial platforms, subscriber network architecture, audience curation processes, and internal verification workflows.",
        ],
      },
      {
        id: "intellectual-property",
        number: "5",
        title: "Intellectual Property & Acceptable Site Use",
        paragraphs: [
          "All editorial articles, whitepapers, industry benchmarks, UI components, branding marks, and graphics published on getprospekt.co belong to GETprospeKt or its contributing sponsors.",
        ],
        bullets: [
          {
            label: "Permitted Use",
            text: "Readers may view and download gated PDFs and guides for internal business evaluation and research.",
          },
          {
            label: "Prohibited Conduct",
            text: "You may not copy, resell, republish as your own, scrape with automated bots, or reverse-engineer GETprospeKt's site pages, forms, or APIs.",
          },
          {
            label: "Client Creative License",
            text: "Where a Client supplies logos, whitepapers, or copy for a campaign, Client grants GETprospeKt a limited license strictly to host, promote, and fulfill that campaign.",
          },
        ],
      },
      {
        id: "billing-payment",
        number: "6",
        title: "Invoicing & Commercial Payment Terms",
        paragraphs: [
          "Fees, pacing schedules, and delivery milestones are specified in each executed campaign agreement or Insertion Order. Unless stated otherwise in writing, approved invoices are due within thirty (30) calendar days of issue (Net 30).",
          "Once media allocation or campaign production has started under an active IO, committed campaign fees remain payable for work and verified deliverables completed prior to any mutually agreed pause.",
        ],
      },
      {
        id: "client-representations",
        number: "7",
        title: "Client & Visitor Warranties",
        paragraphs: [
          "Clients warrant that all whitepapers, claims, landing URLs, and campaign creative supplied to GETprospeKt comply with truth-in-advertising laws and do not infringe third-party copyrights, trademarks, or privacy rights.",
          "Website visitors warrant that contact details entered into gated resource or enquiry forms are accurate business details belonging to them.",
        ],
      },
      {
        id: "anti-scraping-warranty",
        number: "8",
        title: "Human-Verification & Ethical Outreach Commitment",
        paragraphs: [
          "GETprospeKt affirms that lead-generation workflows prioritize human contact validation, direct permission practices, and strict exclusion of unlawfully harvested lists.",
        ],
      },
      {
        id: "privacy-incorporation",
        number: "9",
        title: "Privacy & Data Protection Compliance",
        paragraphs: [
          "Both GETprospeKt and Client agree to handle exchanged lead data in full compliance with our Privacy Policy and applicable global data protection and anti-spam laws.",
        ],
      },
      {
        id: "confidentiality",
        number: "10",
        title: "Confidentiality & Non-Disclosure",
        paragraphs: [
          "Each party shall protect confidential commercial pricing, campaign specifications, unpublished audience metrics, and client targeting strategies from unauthorized disclosure to third parties for three (3) years after an engagement concludes, except where required by law or shared with advisors under confidentiality.",
        ],
      },
      {
        id: "limitation-liability",
        number: "11",
        title: "Warranties Disclaimer & Limitation of Liability",
        paragraphs: [
          "While GETprospeKt verifies lead accuracy against agreed ICP rules, commercial pipeline conversion also depends on Client sales follow-up, product fit, and market timing; accordingly, specific closed-revenue outcomes are not guaranteed unless expressly contracted.",
          "To the maximum extent allowed under applicable law, neither party shall be liable for indirect, consequential, or lost-profit damages. GETprospeKt's cumulative aggregate liability arising out of any campaign IO is capped at the total fees actually paid by Client under that specific IO during the six (6) months preceding the claim.",
        ],
      },
      {
        id: "indemnification",
        number: "12",
        title: "Indemnification",
        paragraphs: [
          "Client agrees to indemnify GETprospeKt against third-party claims arising out of Client-provided whitepapers, misleading advertising claims, or IP infringement within Client creative.",
          "GETprospeKt agrees to indemnify Client against third-party claims alleging that GETprospeKt's proprietary website code or original publishing materials directly infringe valid intellectual property rights.",
        ],
      },
      {
        id: "termination",
        number: "13",
        title: "Suspension & Termination",
        paragraphs: [
          "Either party may terminate an active campaign agreement for material breach if the breaching party fails to remedy the issue within thirty (30) calendar days of written notice. GETprospeKt may suspend campaign delivery immediately in cases of overdue payment, fraudulent form activity, or non-compliant promotional materials.",
        ],
      },
      {
        id: "governing-contact",
        number: "14",
        title: "General Provisions & Legal Notices",
        paragraphs: [
          "If any clause of these Terms is deemed unenforceable, remaining clauses remain in full effect. Failure to enforce a provision on one occasion does not waive future enforcement.",
          "Formal contractual notices and legal correspondence should be directed to:",
        ],
        bullets: [
          { label: "Company", text: GETPROSPEKT_CONTACT.brand },
          { label: "Email", text: GETPROSPEKT_CONTACT.email },
          { label: "Phone", text: GETPROSPEKT_CONTACT.phone },
          { label: "Address", text: GETPROSPEKT_CONTACT.address },
        ],
      },
    ],
  },
};
