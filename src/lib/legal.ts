import { company } from "./content";

/**
 * TEMPLATE WORDING. These documents are drafted to match how the business
 * actually operates — Tier-1 hardware, insured installs, KCB financing, Kenyan
 * regulation — but none of it has been reviewed by a lawyer. Have counsel check
 * every document before publishing.
 */

export type LegalSection = { heading: string; body: string[] };

export type LegalDoc = {
  slug: string;
  /** Route this document lives at. Privacy and Terms keep their original URLs. */
  href: string;
  title: string;
  accent: string;
  navLabel: string;
  summary: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
};

const UPDATED = "6 September 2026";

export const legalDocs: LegalDoc[] = [
  {
    slug: "privacy",
    href: "/policy",
    title: "Privacy",
    accent: "Policy",
    navLabel: "Privacy Policy",
    summary:
      "What personal information we collect, why, who we share it with, and the rights you have over it.",
    intro: `How ${company.name} collects, uses and protects the information you share with us.`,
    updated: UPDATED,
    sections: [
      {
        heading: "1. Who we are",
        body: [
          `${company.name} designs, supplies, installs and maintains solar energy systems for homes and businesses in Kenya. Our office is at ${company.address}.`,
          `This policy explains what personal information we collect, why we collect it, who we share it with, and what you can do about it. For anything not covered here, write to ${company.email}.`,
        ],
      },
      {
        heading: "2. Information we collect",
        body: [
          "Enquiry and survey details: your name, email address, phone number, physical site location, roof or premises details, your current electricity bill, and the service you are interested in.",
          "Financing documents: where you apply for KCB solar financing through us, we handle the documents the bank requires — certified pay slips, bank statements, a copy of your National ID and your KRA PIN.",
          "Project and service records: system design documents, commissioning records, monitoring data from your installation, maintenance visits and warranty claims.",
          "Website data: basic technical information such as pages visited and approximate location, used only to keep the site working and understand which pages are useful.",
        ],
      },
      {
        heading: "3. Why we use it",
        body: [
          "To size, quote, install and commission your system, and to schedule site surveys.",
          "To provide ongoing operation and upkeep, monitor system performance, and honour warranty obligations.",
          "To process a financing application on your instruction.",
          "To respond to enquiries, and — where you have asked for it — to send occasional updates about our services. You can opt out of those at any time.",
          "To meet our legal, tax and regulatory obligations.",
        ],
      },
      {
        heading: "4. Who we share it with",
        body: [
          "We do not sell your personal information, and we do not share it for anyone else's marketing.",
          "We share it only with the parties needed to deliver your project: our own installation and maintenance teams; the bank, where you have applied for financing; our insurers, in relation to the cover on your installation; and equipment suppliers where a warranty claim requires it.",
          "We may disclose information where we are required to by law, by a regulator such as EPRA, or by a court.",
        ],
      },
      {
        heading: "5. How long we keep it",
        body: [
          "We keep project and commissioning records for as long as we support the system and for as long afterwards as warranty and legal obligations require.",
          "Financing documents are retained only as long as needed to process and support the application, and then disposed of securely.",
          "Enquiries that do not become projects are cleared from our active records once they are no longer useful to you or to us.",
        ],
      },
      {
        heading: "6. How we protect it",
        body: [
          "Documents submitted through our secure submission gateway are handled on a restricted-access basis, and only staff who need them for your application can see them.",
          "No system is perfectly secure. If a breach affects your personal information, we will act on it and notify you and the relevant authority where the law requires.",
        ],
      },
      {
        heading: "7. Your rights",
        body: [
          "Under the Data Protection Act, 2019, you may ask us for a copy of the personal information we hold about you, ask us to correct anything inaccurate, ask us to delete information we are not required to keep, object to a particular use, or withdraw a consent you previously gave.",
          `To exercise any of these, write to ${company.email} or call ${company.phone}. We will respond within the timeframe the law allows. If you are not satisfied, you may complain to the Office of the Data Protection Commissioner.`,
        ],
      },
      {
        heading: "8. Cookies and embedded content",
        body: [
          "This site uses only what it needs to function. Some pages embed video from YouTube; we use the privacy-enhanced youtube-nocookie domain, so YouTube does not set tracking cookies until you press play.",
          "Our cookie practices are set out in full in the Cookie Policy.",
        ],
      },
      {
        heading: "9. Changes to this policy",
        body: [
          "We may update this policy as our services or the law change. The date at the top of this page shows when it was last revised.",
        ],
      },
    ],
  },

  {
    slug: "terms",
    href: "/terms",
    title: "Terms of",
    accent: "Service",
    navLabel: "Terms of Service",
    summary:
      "The terms governing quotations, supply, installation and ongoing service.",
    intro: `The terms that govern quotations, installations and ongoing service from ${company.name}.`,
    updated: UPDATED,
    sections: [
      {
        heading: "1. These terms",
        body: [
          `These terms govern quotations, supply, installation and ongoing service provided by ${company.name}. Where you have signed a separate project contract with us, that contract takes precedence over anything inconsistent here.`,
          "Nothing in these terms removes any right you have under the Consumer Protection Act, 2012 or other applicable Kenyan law.",
        ],
      },
      {
        heading: "2. Quotations and site surveys",
        body: [
          "Quotations are based on the site survey and on the load information you give us. If site conditions turn out to differ materially from what was surveyed — roof structure, wiring condition, access, or actual load — we will tell you and re-quote before doing further work.",
          "Unless stated otherwise on the document, a quotation is valid for 30 days. Equipment prices can move with exchange rates and import duties, and we will confirm the price before we order.",
          "Figures produced by the loan calculator on this site are indicative only. They are not an offer of credit. Final financing terms are set by the bank on approval.",
        ],
      },
      {
        heading: "3. Your responsibilities",
        body: [
          "You confirm that you own the premises or have the owner's permission to install, and that you will give our team safe and reasonable access on the agreed dates.",
          "You are responsible for the accuracy of the load and consumption information you provide, and for telling us about anything on site that affects safety.",
          "Where a landlord, management company or county approval is needed, obtaining it is your responsibility unless we have agreed in writing to handle it.",
        ],
      },
      {
        heading: "4. Installation and commissioning",
        body: [
          "Installations are carried out by certified engineers and technicians, and are commissioned only once safety and efficiency standards have been met and the system has been tested.",
          "Our installations are fully insured. Where it forms part of the agreed scope, we install CCTV around installation points for added security.",
          "Installation dates are our best estimate. We are not liable for delays caused by weather, supplier lead times, utility or regulatory approvals, or access we were not given.",
          "Grid-tie systems require the relevant utility and regulatory approvals. We will support the application, but we cannot guarantee the outcome or the timeline of a third party's decision.",
        ],
      },
      {
        heading: "5. Payment",
        body: [
          "Payment milestones are set out in your project contract — typically a deposit on order, a payment on delivery of equipment, and a balance on commissioning.",
          "Equipment remains our property until it has been paid for in full. Risk in the equipment passes to you on delivery to site.",
          "Where the project is financed, disbursement follows the schedule agreed with the bank.",
        ],
      },
      {
        heading: "6. Warranty",
        body: [
          "Solar modules, inverters and batteries carry the manufacturer's warranty applicable to the Tier-1 components specified in your quotation. Full detail is set out in the Warranty Policy.",
          "Our workmanship is warranted separately, on the terms set out in your project contract.",
        ],
      },
      {
        heading: "7. Operation and maintenance",
        body: [
          "Our operation and upkeep service provides long-term monitoring and scheduled maintenance to protect system yield. Its scope and duration are set out in your service agreement.",
          "Performance depends on irradiance, weather, shading, and how the system is actually loaded. Any yield figures we give are engineering estimates, not guarantees of output.",
        ],
      },
      {
        heading: "8. Cancellation and changes",
        body: [
          "Cancellation, return and refund terms are set out in the Returns, Refunds & Cancellations policy.",
          "Any change to the agreed scope must be recorded in writing, and may affect both the price and the schedule.",
        ],
      },
      {
        heading: "9. Limitation of liability",
        body: [
          "We are not liable for loss arising from grid conditions outside our control, from unauthorised modification of an installed system, from use of the system outside its designed load profile, or from information you gave us that was inaccurate.",
          "We do not exclude or limit liability for death or personal injury caused by our negligence, for fraud, or for anything else that cannot lawfully be excluded.",
          "Subject to the paragraph above, our total liability in connection with a project is limited to the amount you paid us for that project.",
        ],
      },
      {
        heading: "10. Governing law",
        body: [
          "These terms are governed by the laws of Kenya. We will try to resolve any dispute with you directly first; if we cannot, the courts of Kenya have jurisdiction.",
          `Questions about these terms can be sent to ${company.email} or ${company.phone}.`,
        ],
      },
    ],
  },

  {
    slug: "warranty",
    href: "/legal/warranty",
    title: "Warranty",
    accent: "Policy",
    navLabel: "Warranty Policy",
    summary:
      "What is covered on hardware and workmanship, what is not, and how to make a claim.",
    intro:
      "What we cover on the equipment and the installation, and how to raise a claim.",
    updated: UPDATED,
    sections: [
      {
        heading: "1. Two separate warranties",
        body: [
          "Every installation carries two distinct warranties: the manufacturer's warranty on the equipment, and our own warranty on the workmanship of the installation.",
          "The exact term for each component and for the workmanship is stated on your quotation and repeated in your handover pack. Keep both — they are the reference documents for any claim.",
        ],
      },
      {
        heading: "2. Equipment warranty",
        body: [
          "We specify Tier-1 modules, inverters and batteries, and the manufacturer's warranty passes to you as the system owner.",
          "Solar modules typically carry both a product warranty and a separate performance warranty, which guarantees a minimum output percentage over a stated period. Inverters and lithium storage carry their own terms, and storage warranties are commonly bounded by cycles as well as years.",
          "Where a component fails within its warranty, we handle the claim with the supplier on your behalf.",
        ],
      },
      {
        heading: "3. Workmanship warranty",
        body: [
          "We warrant our own labour — mounting, wiring, sealing and commissioning — for the period stated in your project contract.",
          "If a fault is traced to how the system was installed rather than to a component, we return and correct it at our cost within that period.",
        ],
      },
      {
        heading: "4. What is not covered",
        body: [
          "Damage from misuse, or from operating the system outside the load profile it was designed for.",
          "Unauthorised modification, repair or extension by anyone other than our technicians.",
          "Lightning, flood, fire, storm, theft, vandalism and other events outside our control — these fall to your insurance rather than to warranty.",
          "Normal cosmetic wear, and gradual output decline that remains within the manufacturer's stated performance curve.",
          "Faults arising from grid conditions, or from third-party equipment we did not supply.",
        ],
      },
      {
        heading: "5. Keeping cover valid",
        body: [
          "Keep to the maintenance intervals in your service agreement. A system that has not been serviced as specified may have a claim reduced or refused by the manufacturer.",
          "Do not allow untrained parties to open, rewire or extend the system.",
        ],
      },
      {
        heading: "6. Making a claim",
        body: [
          `Contact us at ${company.email} or ${company.phone} with your site details, the date of commissioning, and a description of the fault. Photographs help.`,
          "We inspect before any replacement is authorised. If the fault is covered, we repair or replace; if the inspection shows it falls outside cover, we will quote for the repair before doing any work.",
        ],
      },
    ],
  },

  {
    slug: "returns",
    href: "/legal/returns",
    title: "Returns &",
    accent: "Cancellations",
    navLabel: "Returns & Cancellations",
    summary:
      "Cancelling a project, returning hardware bought from the shop, and how refunds are handled.",
    intro:
      "How to cancel a project or return hardware, and how refunds are processed.",
    updated: UPDATED,
    sections: [
      {
        heading: "1. Cancelling a project",
        body: [
          "You may cancel before we have ordered equipment for your project, subject to our reasonable costs incurred to that point — typically the site survey and design work already carried out.",
          "Once equipment has been ordered, or custom-fabricated to your design, cancellation charges may apply to cover what we cannot return to the supplier.",
          "Once installation has begun, cancellation is handled under the terms of your project contract.",
        ],
      },
      {
        heading: "2. Returning hardware",
        body: [
          "Hardware bought on its own may be returned within 7 days of delivery if it is unused, undamaged and in its original packaging with all accessories.",
          "Return transport is at your cost unless the item was faulty, damaged in transit, or not what you ordered.",
          "Special-order items and custom-cut cable or mounting are not returnable once ordered.",
        ],
      },
      {
        heading: "3. Faulty or incorrect goods",
        body: [
          "If an item arrives faulty, damaged or incorrect, tell us within 48 hours of delivery with photographs. We will replace it or refund it in full, including transport.",
          "A component that develops a fault after installation is handled under the Warranty Policy rather than as a return.",
        ],
      },
      {
        heading: "4. Refunds",
        body: [
          "Approved refunds are made to the original payment method or mobile money number, normally within 14 days of us receiving and inspecting the returned item.",
          "Where a project is financed, refunds are settled with the bank against the facility rather than paid to you directly.",
        ],
      },
      {
        heading: "5. Your statutory rights",
        body: [
          "Nothing in this policy limits your rights under the Consumer Protection Act, 2012 or other applicable Kenyan law.",
        ],
      },
    ],
  },

  {
    slug: "cookies",
    href: "/legal/cookies",
    title: "Cookie",
    accent: "Policy",
    navLabel: "Cookie Policy",
    summary:
      "What this website stores in your browser, and what it deliberately does not.",
    intro:
      "What this website stores in your browser, and what we deliberately avoid.",
    updated: UPDATED,
    sections: [
      {
        heading: "1. What cookies are",
        body: [
          "Cookies are small files a website stores in your browser. They can remember a preference, keep a session alive, or track behaviour across sites.",
        ],
      },
      {
        heading: "2. What this site uses",
        body: [
          "This site is built to work without behavioural tracking. It sets no advertising cookies and does not sell or share browsing data.",
          "Strictly necessary storage may be used to keep the site functioning and secure.",
        ],
      },
      {
        heading: "3. Embedded video",
        body: [
          "Project pages embed video from YouTube. We use the privacy-enhanced youtube-nocookie.com domain, which means YouTube does not set tracking cookies until you actually press play.",
          "Once you press play, YouTube's own terms and privacy policy apply to that playback.",
        ],
      },
      {
        heading: "4. WhatsApp and external links",
        body: [
          "Buttons that open WhatsApp hand you off to WhatsApp with a pre-filled message. Nothing is transmitted until you press send there, and WhatsApp's own privacy terms then apply.",
        ],
      },
      {
        heading: "5. Controlling cookies",
        body: [
          "Every major browser lets you block or delete cookies and site data. Blocking strictly necessary storage may stop parts of the site working.",
          `Questions about this policy can be sent to ${company.email}.`,
        ],
      },
    ],
  },

  {
    slug: "safety",
    href: "/legal/safety",
    title: "Health &",
    accent: "Safety Policy",
    navLabel: "Health & Safety Policy",
    summary:
      "How we keep crews, clients and premises safe on every installation.",
    intro:
      "How we protect our crews, our clients and their premises on every job.",
    updated: UPDATED,
    sections: [
      {
        heading: "1. Our commitment",
        body: [
          "Solar work means working at height around live electrical systems. We treat safety as a condition of the work, not an add-on to it — no installation is worth an injury.",
          "Work is carried out by certified technicians, and every system is commissioned against safety standards before handover.",
        ],
      },
      {
        heading: "2. On site",
        body: [
          "Crews use appropriate personal protective equipment and fall protection when working at height.",
          "Circuits are isolated and verified dead before work begins, and the system is energised only at commissioning under controlled conditions.",
          "Work areas are cordoned where there is any risk to occupants, and left clear at the end of each day.",
          "Our installations are fully insured, and where agreed we fit CCTV around installation points.",
        ],
      },
      {
        heading: "3. What we ask of you",
        body: [
          "Give our team safe access on the agreed dates, and tell us in advance about anything on site that affects safety — fragile roofing, unstable structures, faulty wiring, or animals.",
          "Keep children and unauthorised people away from the work area while installation is under way.",
        ],
      },
      {
        heading: "4. After handover",
        body: [
          "Do not open, rewire or extend the system yourself. Isolation and shutdown instructions are included in your handover pack — read them before you need them.",
          `If you see damage, scorching, water ingress or anything else that concerns you, isolate the system if it is safe to do so and call us on ${company.phone}.`,
        ],
      },
      {
        heading: "5. Incidents",
        body: [
          "Any incident or near-miss on one of our sites is recorded and reviewed so the cause is addressed rather than repeated.",
        ],
      },
    ],
  },

  {
    slug: "environmental",
    href: "/legal/environmental",
    title: "Environmental",
    accent: "Policy",
    navLabel: "Environmental Policy",
    summary:
      "Our approach to waste, end-of-life equipment and the impact of our own operations.",
    intro:
      "Clean energy is the product. This is how we handle our own footprint.",
    updated: UPDATED,
    sections: [
      {
        heading: "1. Why this exists",
        body: [
          `${company.mission} Selling clean energy while handling waste carelessly would undercut the point of the work.`,
          "This policy sets out how we deal with the material side of the business.",
        ],
      },
      {
        heading: "2. Equipment and longevity",
        body: [
          "We specify Tier-1 components because a system that lasts decades is the single largest environmental saving available to us. Replacing cheap hardware every few years wastes both money and material.",
          "Systems are sized to real measured load, so we are not over-building arrays that will never be fully used.",
        ],
      },
      {
        heading: "3. Waste and packaging",
        body: [
          "Packaging, offcuts and cable waste are removed from site rather than left behind, and separated for recycling where a route exists.",
        ],
      },
      {
        heading: "4. Batteries and end-of-life equipment",
        body: [
          "Lithium storage and lead-acid batteries must never go into general waste. We take back batteries and modules we have supplied at end of life and route them to appropriate handlers.",
          "If you are decommissioning a system we did not install, contact us and we will advise on safe disposal.",
        ],
      },
      {
        heading: "5. Our own operations",
        body: [
          "We keep site visits efficient and combine journeys where possible, since vehicle movement is the largest part of our own direct footprint.",
        ],
      },
    ],
  },
];

export const legalBySlug = Object.fromEntries(
  legalDocs.map((doc) => [doc.slug, doc]),
);

/** Documents that live under /legal/[slug] rather than at a legacy URL. */
export const nestedLegalDocs = legalDocs.filter((doc) =>
  doc.href.startsWith("/legal/"),
);
