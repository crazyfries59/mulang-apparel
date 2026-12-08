/**
 * Country-by-country import guides.
 *
 * Why this exists: traffic from the wrong markets is a content problem before it
 * is a targeting problem. A buyer in Ohio and a buyer in Tel Aviv search different
 * things: the Ohio one searches duty, bond, FTC labelling and UFLPA; the other one
 * asks for a unit price on WhatsApp. Pages built around import mechanics therefore
 * filter by market on their own, without geo-redirects or IP blocking.
 *
 * Editorial rule: never hard-code a duty percentage or a de minimis threshold.
 * Rates change (US Section 301 has moved repeatedly), and a stale number costs more
 * trust than a missing one. Point at the official tariff tool instead and describe
 * what does not change: who files, on what value, with which label pack.
 */

export type ImportSection = {
  id: string;
  h2: string;
  paras: string[];
  list?: string[];
};

export type ImportFaq = { q: string; a: string };

export type ImportMarket = {
  slug: string;
  country: string;
  /** Used in cross-links and the hub cards. */
  shortName: string;
  h1: string;
  title: string;
  description: string;
  lede: string;
  /** The four facts that decide whether a first shipment clears. */
  atAGlance: { label: string; value: string }[];
  sections: ImportSection[];
  checklist: string[];
  faqs: ImportFaq[];
  officialTools: { label: string; url: string }[];
};

const SHARED_CHECKLIST_TAIL = [
  "Commercial invoice that matches the packing list line for line - colour, size, quantity, unit price, HS code",
  "Fibre composition and care instructions confirmed per colourway before bulk, not after",
  "Carton dimensions and gross weight per carton, so the forwarder can book the right container",
];

export const IMPORT_MARKETS: ImportMarket[] = [
  {
    slug: "usa",
    country: "the United States",
    shortName: "United States",
    h1: "Importing Apparel From China to the United States",
    title: "Importing Apparel From China to the US",
    description:
      "Importer of record, customs bond, Section 301 duty, FTC and CPSC labelling, and UFLPA cotton traceability - the US import sequence in the order it blocks shipments.",
    lede:
      "A US brand importing apparel from China needs three things in place before the first carton moves: an importer of record with a customs bond, an entry that matches the commercial invoice, and a label pack that satisfies the FTC and, for kids, the CPSC. Everything else - freight rates, production slots, restock timing - only matters once those three are settled.",
    atAGlance: [
      { label: "Importer of record", value: "A US entity with an EIN and a customs bond" },
      { label: "Entry type", value: "Formal entry, filed as a CBP Form 7501 entry summary" },
      { label: "Duty base", value: "Transaction value, generally excluding international freight" },
      { label: "Extra duty layer", value: "Section 301 applies to many China-origin textile lines" },
      { label: "Federal tax at import", value: "None - duty only; sales tax is handled downstream by state" },
      { label: "Label pack", value: "Fibre content, country of origin, care instructions, RN or company name" },
    ],
    sections: [
      {
        id: "importer-of-record",
        h2: "Who can be the importer of record",
        paras: [
          "The importer of record is the party legally responsible for the entry: the value declared, the duty paid, and the accuracy of every claim on it. It has to be a US entity with an employer identification number, and it has to hold a customs bond. A Chinese factory cannot be the importer of record on a US entry, which is why the question of who holds the entry comes up in almost every first conversation.",
          "There are three workable arrangements. You import under your own entity, which gives you full control of the entry and the cleanest audit trail. A licensed customs broker files on your behalf but still under your bond and your EIN. Or the goods move DDP, where the supplier's forwarder clears them and you receive a delivered price - convenient, but you do not hold the entry, you cannot claim duty drawback later, and you are relying on someone else's valuation being correct.",
          "For a brand planning to import repeatedly, the third option is usually a false economy. For a first 300-piece test order it is often the right one. Decide deliberately rather than by default.",
        ],
      },
      {
        id: "landed-cost",
        h2: "How the landed cost is actually built",
        paras: [
          "US duty is assessed on transaction value - broadly the price you paid the supplier - and international freight and insurance are generally not part of that base. This is the single biggest structural difference from the UK, EU, Canada on some lines and Australia, where duty is normally assessed on a CIF value that includes freight and insurance. A quote that is competitive FOB can therefore land differently depending on which side of that line the destination sits.",
          "The full build is: FOB unit price multiplied by quantity, plus duty on the customs value, plus Section 301 where it applies, plus broker and entry fees, plus ocean or air freight, plus inland delivery from the port, plus the cost of any testing your retailer requires. When we quote DDP we show the components separately rather than a single number, because a single number hides which line is moving when a rate changes.",
        ],
      },
      {
        id: "section-301",
        h2: "Section 301 and the extra duty layer",
        paras: [
          "Most China-origin apparel and accessory lines carry additional Section 301 duty on top of the standard tariff rate. The rates have been revised several times, and the low-value shipment rules that many small brands relied on also changed in 2025. Any figure quoted from memory, including ours, should be treated as a starting point rather than a commitment.",
          "The reliable method is to look up the actual HTS line for your product - 6109 for knitted T-shirts, 6110 for sweatshirts and hoodies, 6203 and 6204 for woven separates, 6505 for hats - and read the current rate and any additional duties against that line. We provide the HS code we use on the commercial invoice so your broker can verify it before the goods sail, not after they arrive.",
        ],
      },
      {
        id: "labelling",
        h2: "Labelling: what the FTC and CBP look for",
        paras: [
          "Apparel entering the US needs a permanent label with the fibre content by percentage, the country of origin, and the identity of the manufacturer, importer or distributor - an RN number or a company name and address. Care instructions are required under 16 CFR 423 and must be present on the garment, not only on the hangtag.",
          "Children's items add a second layer. CPSIA requires a tracking label with the manufacturer, production location, and production date, and children's sleepwear has its own flammability requirements under 16 CFR 1615 and 1616. We build the label pack into the sample stage, because a label change after bulk cutting means relabelling 2,000 pieces by hand.",
        ],
        list: [
          "Fibre content with tolerances stated the way the FTC expects, not the way the mill states it",
          "Country of origin on the garment, the packaging, and the invoice - consistent across all three",
          "Care instructions on a permanent label, with symbols and text",
          "For kids: tracking label, plus flammability and lead/phthalate compliance evidence",
        ],
      },
      {
        id: "uflpa",
        h2: "UFLPA and cotton traceability",
        paras: [
          "The Uyghur Forced Labor Prevention Act puts the burden of proof on the importer for goods made wholly or partly in Xinjiang, and cotton is the category CBP detains most often. A shipment can be held at the port while documentation is requested, which is expensive in storage and catastrophic in timing if you have a launch date.",
          "The practical defence is paperwork you can produce within a day: mill name and location for the yarn, spinning and fabric mill records, and purchase records that connect the fabric lot to the finished goods. We keep mill certificates with each fabric lot and can assemble a traceability pack per order. If a buyer needs non-Xinjiang cotton specifically, say so at the sampling stage - sourcing it after the fabric is knitted is not possible.",
        ],
      },
      {
        id: "routes",
        h2: "Routes and realistic timing",
        paras: [
          "From Guangzhou and Shenzhen, Los Angeles and Long Beach are the shortest ocean leg at roughly 14 to 18 days port to port, and most brands plan 30 to 40 days door to door once production, booking, and inland rail are counted. East Coast ports run longer through the Panama or Suez routes and are worth comparing only when your warehouse is already there.",
          "Air freight is roughly 7 to 10 days door to door and is normally used for samples, re-orders against a sell-out, or a launch quantity that cannot miss a date. Our production window is 21 to 30 days from approved pre-production sample and confirmed fabric, so a US launch that needs stock on the shelf in ten weeks has room for one sampling round, not three.",
        ],
      },
      {
        id: "mistakes",
        h2: "What holds a US clearance up",
        paras: [
          "Almost every delay we see is a mismatch rather than a missing document. The invoice says 1,200 pieces and the packing list says 1,150. The HS code on the invoice is for a woven shirt and the goods are knitted. The country of origin is printed on the hangtag but not on the garment. A broker cannot clear a contradiction; they can only stop and ask.",
        ],
        list: [
          "No bond in place when the first shipment arrives, which means the goods sit while a single-entry bond is arranged",
          "Declaring samples as gifts to avoid duty, which works until the quantity looks commercial",
          "Valuation that excludes a trim or a print charge paid separately to a third party",
          "A label pack approved on the sample but not carried through to bulk",
        ],
      },
    ],
    checklist: [
      "EIN and customs bond in place, and the broker briefed on the HS code before booking",
      "HTS line verified against the current tariff and any additional duty",
      ...SHARED_CHECKLIST_TAIL,
    ],
    faqs: [
      {
        q: "Do I need a customs bond for a first order?",
        a: "Yes. A single-entry bond covers one shipment and is the cheaper way to test; a continuous bond, commonly set at 50,000 USD, covers all entries for a year and becomes cheaper once you import more than a few times. Your broker can arrange either in a day or two.",
      },
      {
        q: "Can you ship DDP to the US?",
        a: "Yes, and for a small first order it is often the simplest route. Understand the trade-off first: under DDP the supplier's forwarder holds the entry, so you do not receive the entry summary in your own name and you cannot claim duty drawback or challenge a valuation later. For repeat programmes most brands move to FOB with their own broker.",
      },
      {
        q: "What is your minimum order and lead time?",
        a: "50 pieces per style for cut-and-sew apparel and 100 pieces for caps, with 21 to 30 days production after the pre-production sample is approved. Fabric development or a custom knit adds two to three weeks.",
      },
      {
        q: "Can you supply UFLPA documentation?",
        a: "We keep mill certificates for each fabric lot and can provide a traceability pack covering yarn and fabric origin. If your compliance team needs a specific non-Xinjiang declaration, tell us at sampling so the fabric is sourced accordingly.",
      },
      {
        q: "Do you handle the care and content labels?",
        a: "Yes. Woven main labels, care labels, hangtags and polybag stickers are quoted as part of the order, and we produce a label proof for approval before bulk. Send your retailer's labelling guide if you have one; the requirements differ more than most brands expect.",
      },
    ],
    officialTools: [
      { label: "CBP CROSS tariff database", url: "https://rulings.cbp.gov" },
      { label: "USITC HTS search", url: "https://hts.usitc.gov" },
    ],
  },

  {
    slug: "uk",
    country: "the UK",
    shortName: "United Kingdom",
    h1: "Importing Apparel From China to the UK",
    title: "Importing Apparel From China to the UK",
    description:
      "GB EORI, CDS declarations, UK Global Tariff duty on CIF, 20% import VAT with postponed VAT accounting, and English fibre labelling - the UK import sequence for apparel brands.",
    lede:
      "Since Brexit the UK runs its own import regime: a GB EORI number, declarations through CDS rather than CHIEF, duty under the UK Global Tariff, and 20% import VAT that a VAT-registered brand can defer through postponed VAT accounting. The rules are not harder than the EU's - they are just separately administered, and a Chinese supplier's EU paperwork does not transfer.",
    atAGlance: [
      { label: "Importer ID", value: "GB EORI number; XI EORI if goods enter Northern Ireland" },
      { label: "Declaration system", value: "CDS - the Customs Declaration Service" },
      { label: "Duty base", value: "CIF value: goods plus international freight and insurance" },
      { label: "Import VAT", value: "20%, recoverable if you are VAT-registered" },
      { label: "Cash-flow relief", value: "Postponed VAT accounting, elected on the customs entry" },
      { label: "Product marking", value: "UKCA does not apply to apparel" },
    ],
    sections: [
      {
        id: "eori-cds",
        h2: "EORI, CDS, and who files the entry",
        paras: [
          "A GB EORI is free from HMRC and takes a few working days. Without it no one can file an import declaration in your name, and a forwarder quoting a delivered price is usually using their own. If any part of your supply chain touches Northern Ireland, you also need an XI EORI, because goods moving into NI follow the Windsor Framework rather than the GB regime.",
          "Declarations are filed through CDS. In practice your customs agent files, using your EORI and your commodity code. The thing worth controlling yourself is the commodity code: 6109 for knitted T-shirts, 6110 for sweatshirts and hoodies, 6505 for hats. Knitted versus woven is the most common misclassification we see, and it changes the duty rate.",
        ],
      },
      {
        id: "duty-vat",
        h2: "Duty and VAT on a CIF base",
        paras: [
          "UK duty is assessed on the CIF value - goods, plus international freight, plus insurance. That is the opposite of the US, where the base is generally the transaction value without international freight. A supplier quote that looks level between the two markets will land slightly higher in the UK for the same FOB price, because freight is inside the duty base.",
          "Import VAT is 20% on the CIF value plus duty. If you are VAT-registered, postponed VAT accounting lets you account for it on your VAT return instead of paying it at the border, which removes the cash-flow hit entirely. It is an election on the entry, not something that happens automatically, and it is the single most valuable line item to get right for a growing brand.",
        ],
      },
      {
        id: "low-value",
        h2: "The 135 pound rule for direct-to-consumer sales",
        paras: [
          "If you sell directly to UK consumers and a consignment is worth 135 pounds or less, UK VAT is due at the point of sale and the seller accounts for it - it is not collected at the border. Business-to-business imports of stock are unaffected and follow the normal entry process.",
          "This matters if you plan to drop-ship single orders to customers rather than hold stock. For a brand importing bulk into its own warehouse, ignore it. For a brand testing direct-to-consumer from China, it changes who is responsible for the VAT.",
        ],
      },
      {
        id: "labelling",
        h2: "Labelling and what UK buyers check",
        paras: [
          "Fibre composition must be stated as a percentage, in English, using the fibre names permitted by the Textile Products Regulations 2012. Care labelling follows the EN ISO 3758 symbol set. Country of origin is not mandatory for most apparel sold in the UK, but almost every retailer and marketplace asks for it, so we print it as standard.",
          "Apparel is not in scope for UKCA marking - that regime covers goods that previously carried CE marking, such as toys, electronics and PPE. Brands occasionally ask us for it, which is a sign the request came from a template rather than a compliance team.",
        ],
        list: [
          "Fibre percentages in English, using permitted fibre names",
          "Care symbols to EN ISO 3758, with the order of the five symbols consistent",
          "Country of origin on the label and the invoice, even though it is not mandatory",
          "For childrenswear: the same general product safety duty applies, so keep test reports for dyes and trims",
        ],
      },
      {
        id: "routes",
        h2: "Routes and timing",
        paras: [
          "Felixstowe, Southampton and London Gateway are the main container ports, at roughly 28 to 35 days port to port from South China. Door-to-door with production included is normally 8 to 10 weeks for a first order and 5 to 6 weeks for a repeat against an existing fabric.",
          "Air freight into Heathrow or East Midlands runs 5 to 8 days door to door. For a UK brand with a spring drop, the practical calendar is: fabric and sample sign-off by week three, bulk production weeks four to eight, sailing week eight, goods landed and cleared by week eleven.",
        ],
      },
      {
        id: "mistakes",
        h2: "Where UK clearances go wrong",
        paras: [
          "The most expensive mistake is inheriting EU paperwork. A supplier who is used to shipping to Rotterdam may put an EU EORI or a French address on the invoice, and the UK entry then fails validation before anyone looks at the goods. The second is declaring an FOB value where the entry expects CIF, which understates duty and creates a liability that surfaces at audit rather than at the border.",
        ],
        list: [
          "EU EORI or EU address on the commercial invoice instead of the GB EORI",
          "Duty calculated on FOB rather than CIF, understating the base",
          "Postponed VAT accounting not elected, so VAT is paid at the border unnecessarily",
          "Woven and knitted styles sharing one commodity code on a mixed shipment",
        ],
      },
    ],
    checklist: [
      "GB EORI in place, plus XI EORI if Northern Ireland is involved",
      "Commodity code confirmed per style, separating knitted from woven",
      "Postponed VAT accounting elected on the entry if you are VAT-registered",
      ...SHARED_CHECKLIST_TAIL,
    ],
    faqs: [
      {
        q: "Do I need a UK EORI as a non-UK company?",
        a: "If you are the importer, yes - you need a GB EORI even if your business is registered outside the UK. Many overseas brands instead sell to a UK distributor who imports in their own name, which moves the obligation but also moves control of the entry.",
      },
      {
        q: "Is UKCA marking required for clothing?",
        a: "No. UKCA covers product groups that previously required CE marking, such as toys, electrical goods and PPE. Apparel needs fibre content and care labelling, not UKCA.",
      },
      {
        q: "Can you quote DDP to a UK address?",
        a: "Yes. We quote FOB as standard and can add a DDP option for first orders. Under DDP the entry is held by our forwarder, so you will not receive the entry in your own name - worth knowing if your accountant expects to reclaim import VAT directly.",
      },
      {
        q: "How does Brexit affect lead times?",
        a: "The ocean transit is the same. What changed is the paperwork and the need for a separate UK entry, which adds one to three days at the port if the documents are clean and considerably longer if they are not. We now send a pre-shipment document set for checking before the container is sealed.",
      },
    ],
    officialTools: [
      { label: "UK Trade Tariff", url: "https://www.trade-tariff.service.gov.uk" },
      { label: "HMRC Get an EORI number", url: "https://www.gov.uk/eori" },
    ],
  },

  {
    slug: "eu",
    country: "the EU",
    shortName: "European Union",
    h1: "Importing Apparel From China to the EU",
    title: "Importing Apparel From China to the EU",
    description:
      "EORI, TARIC codes, CIF duty base, variable import VAT, GPSR responsible person since December 2024, EU 1007/2011 fibre labelling and REACH - the EU apparel import sequence.",
    lede:
      "The EU is one customs territory with 27 VAT regimes and 24 official languages, and that combination is where most first-time importers lose money. Duty is identical whichever port you enter; VAT, labelling language and the responsible-person requirement are not. Getting the entry country right is a logistics decision, not a tax optimisation.",
    atAGlance: [
      { label: "Importer ID", value: "EORI issued by the member state of first entry" },
      { label: "Duty base", value: "CIF value; the rate is the same across all member states" },
      { label: "Import VAT", value: "17% to 27% depending on member state, recoverable" },
      { label: "Responsible person", value: "Required in the EU under GPSR since 13 December 2024" },
      { label: "Labelling", value: "Fibre composition in the language of the member state of sale" },
      { label: "Chemicals", value: "REACH Annex XVII restrictions apply, with azo dyes the usual risk" },
    ],
    sections: [
      {
        id: "one-market",
        h2: "One customs union, many national rules",
        paras: [
          "Duty is set by the Common Customs Tariff, so the rate on a knitted cotton T-shirt is the same whether the container clears in Rotterdam, Hamburg or Koper. Once duty is paid and the goods are released into free circulation, they can move anywhere in the union without a second entry.",
          "Import VAT is where countries diverge: it ranges from 17% to 27% depending on the member state where the goods are released. If you are VAT-registered in that country you recover it, so for most brands the choice of entry country should follow the freight route and the warehouse, not the VAT rate. Chasing a lower VAT rate usually costs more in inland transport than it saves.",
        ],
      },
      {
        id: "gpsr",
        h2: "GPSR: what changed in December 2024",
        paras: [
          "The General Product Safety Regulation has applied since 13 December 2024, and it introduced a requirement that is easy to miss: consumer products placed on the EU market need an economic operator established in the EU - manufacturer, importer, fulfilment provider or authorised representative - whose name, registered trade name and contact address appear on the product or its packaging.",
          "If you are a brand outside the EU importing your own label, you are normally the importer and therefore the responsible operator, which means you need an EU-established address on the label or packaging. Distance sellers must also display that information on the product listing. We build the address block into the label artwork once you confirm which entity is acting as the operator.",
          "The regulation also expects traceability information and, on request, technical documentation. Practically, that means keeping a file per style that links fabric lot, test reports, label artwork and the responsible person - which is what our order records already contain.",
        ],
      },
      {
        id: "duty-vat",
        h2: "How the landed cost is built",
        paras: [
          "Duty is assessed on the CIF value: goods, plus international freight, plus insurance. The commodity code under TARIC decides the rate, and as in every market the knitted-versus-woven distinction is the one that gets misclassified - 6109 for knitted T-shirts, 6110 for sweatshirts, 6203 and 6204 for woven separates.",
          "On top: import VAT at the national rate, customs agent fees, terminal handling, and inland transport. For a first order we quote FOB and provide a landed-cost sheet with the duty line left as a variable your broker confirms, because quoting a duty rate as fact is how suppliers end up in disputes four weeks later.",
        ],
      },
      {
        id: "labelling",
        h2: "Labelling, language and sizes",
        paras: [
          "Fibre composition is governed by Regulation (EU) No 1007/2011: percentages, permitted fibre names, and the language of the member state where the product is sold. A label in English only is compliant in Ireland and Sweden, and not compliant in Germany, France, Spain or Italy.",
          "Care symbols follow EN ISO 3758 and are language-neutral, which is why most brands print symbols plus text in one or two languages. Sizes should follow the sizing of the market you sell into; an EU 38 and a US 6 are not the same measurement, and printing both without a conversion table creates returns rather than clarity.",
        ],
        list: [
          "Fibre percentages in the language of each member state you sell in",
          "Care symbols to EN ISO 3758, with text in at least the main market language",
          "EU responsible person name and address on the product or packaging under GPSR",
          "Country of origin, which EU rules require for imports and which retailers expect on the label",
        ],
      },
      {
        id: "reach",
        h2: "REACH and restricted substances",
        paras: [
          "REACH Annex XVII restricts substances in textile articles, with azo colourants, nickel release from metal trims, and certain phthalates in plastisol prints being the ones that actually fail in practice. Testing is per colour and per print, not per style, which is why a six-colour range can need six test reports.",
          "We keep OEKO-TEX or equivalent test reports for the fabrics and prints we run regularly, and can arrange testing for a new colourway. If your buyer requires a specific laboratory or a specific standard, tell us at the fabric stage - re-testing after bulk is possible but the goods are already paid for by then.",
        ],
      },
      {
        id: "routes",
        h2: "Routes and timing",
        paras: [
          "Rotterdam, Antwerp, Hamburg and Valencia are the main gateways, at roughly 30 to 38 days port to port from South China. Rail from China to Duisburg or Malaszewicze runs about 18 to 25 days and is worth comparing for urgent restocks, though capacity and rates move more than ocean.",
          "Plan 8 to 10 weeks door to door for a first order including sampling, and 5 to 6 weeks for a repeat. If the launch is tied to a trade fair or a season, work backwards from the sailing date rather than from the production start - the vessel is the fixed constraint, not the sewing line.",
        ],
      },
      {
        id: "mistakes",
        h2: "What stalls EU clearances",
        paras: [
          "Language is the most common one, and the least expected. A brand sells into Germany and France with an English-only label, the goods clear customs without difficulty, and the problem appears later as a market surveillance issue or a retailer rejection. The second is the missing EU responsible person address under GPSR, which is a documentation gap rather than a customs one.",
        ],
        list: [
          "English-only fibre and care labels on goods sold in Germany, France, Spain or Italy",
          "No EU-established responsible person named on the product or packaging",
          "Entering through one member state and storing the goods in another without checking VAT registration",
          "A single test report covering one colourway, used to justify the whole range",
        ],
      },
    ],
    checklist: [
      "EORI from the member state of first entry, and VAT registration where the goods will be stored",
      "EU responsible person confirmed and its address added to the label artwork",
      "Label language matched to every member state you actually sell in",
      ...SHARED_CHECKLIST_TAIL,
    ],
    faqs: [
      {
        q: "Do I need an EU responsible person for apparel?",
        a: "Under GPSR, consumer products placed on the EU market need an EU-established economic operator named on the product or packaging. If you are a non-EU brand importing your own label, you are normally the importer and therefore that operator - which in practice means an EU address and entity. Many brands use a fulfilment partner or an authorised representative for this.",
      },
      {
        q: "Can I clear goods in the Netherlands and sell in Germany?",
        a: "Yes. Once duty is paid and the goods are in free circulation they can move anywhere in the EU. What you must check is VAT: the rate at entry is Dutch, but your German sales are subject to German VAT rules, and intra-community movements need to be documented.",
      },
      {
        q: "Does the EU require country of origin on the label?",
        a: "EU customs rules require origin for imported goods, and most retailers expect it on the garment label. Fibre composition and care are the strictly regulated parts; origin is required for the import itself.",
      },
      {
        q: "How long does production and shipping take to Europe?",
        a: "21 to 30 days production after sample approval, then 30 to 38 days at sea to Rotterdam, Antwerp, Hamburg or Valencia. Rail is 18 to 25 days if you need to shorten the ocean leg.",
      },
    ],
    officialTools: [
      { label: "EU TARIC consultation", url: "https://taxation-customs.ec.europa.eu/customs-4/calculation-customs-duties/customs-tariff/eu-customs-tariff_en" },
      { label: "GPSR regulation text", url: "https://eur-lex.europa.eu/eli/reg/2023/988/oj" },
    ],
  },

  {
    slug: "canada",
    country: "Canada",
    shortName: "Canada",
    h1: "Importing Apparel From China to Canada",
    title: "Importing Apparel From China to Canada",
    description:
      "Business Number with an RM account, mandatory CARM registration, high apparel duty rates, GST at the border, bilingual labelling and Quebec French rules for clothing imports.",
    lede:
      "Canada is the market where the duty rate surprises brands most often: apparel lines carry some of the highest most-favoured-nation rates in the Canadian tariff, and the rate depends entirely on getting the tariff item right. Add mandatory CARM registration and Quebec's French labelling rules, and a Canadian first order needs its paperwork settled earlier than a US one.",
    atAGlance: [
      { label: "Importer ID", value: "Business Number with an RM (import) program account" },
      { label: "Portal", value: "CARM Client Portal - registration is mandatory, not optional" },
      { label: "Duty base", value: "Value for duty, generally the price paid, excluding international freight" },
      { label: "Tax at import", value: "GST 5%, plus provincial tax where applicable" },
      { label: "Labelling", value: "Fibre content, dealer identity, country of origin under the Textile Labelling Act" },
      { label: "Quebec", value: "French must appear on labelling and packaging sold in Quebec" },
    ],
    sections: [
      {
        id: "bn-rm",
        h2: "Business Number, RM account, and CARM",
        paras: [
          "A Canadian importer needs a Business Number with an RM program account before the first entry. The RM account is what identifies you to the CBSA as an importer; without it a broker cannot release goods in your name, and a shipment will sit at the port while the account is opened.",
          "CARM - the CBSA Assessment and Revenue Management system - is where duty, tax and adjustments are now accounted for. Registration in the CARM Client Portal has been mandatory since the system's second release, and it also covers the security you post for deferral. Brands that imported a few times years ago through a broker's account frequently discover they are not registered, which is a two-week problem if it is found the day the container arrives.",
        ],
      },
      {
        id: "duty",
        h2: "Why the duty number is higher than expected",
        paras: [
          "Canadian apparel tariff lines carry some of the highest MFN rates in the schedule, and the spread between a correct and an incorrect classification is large - far larger than in the US or the EU, where apparel rates cluster more tightly. A hoodie classified as a knitted pullover and one classified as a woven jacket can differ by double digits.",
          "Canada assesses duty on the value for duty, which is generally the price paid or payable and excludes international freight - similar to the US, unlike the UK and EU CIF base. Some low-value shipments qualify for relief, but the threshold should be checked rather than assumed. The reliable approach is the same as everywhere: confirm the tariff item for the specific HS code and read the rate against it before you commit to a retail price.",
        ],
      },
      {
        id: "labelling",
        h2: "Labelling, and the Quebec complication",
        paras: [
          "The Textile Labelling Act requires fibre content, the identity of the dealer, and the country of origin. Care labelling is not mandatory federally, but no Canadian retailer will take goods without it, so we print it as standard using the same symbol set as the US and EU.",
          "Quebec is the part brands underestimate. Under the Charter of the French Language, French must be present on labelling and packaging for products sold in Quebec, and it has to be at least as prominent as any other language. A bilingual English and French label covers the whole country; an English-only label is fine in Ontario and a compliance issue in Montreal.",
        ],
        list: [
          "Fibre content, dealer identity and country of origin under the Textile Labelling Act",
          "Care instructions per the care labelling guide, even though federal rules make them voluntary",
          "French present and equally prominent for Quebec - bilingual labels are the simplest solution",
          "For children's sleepwear: the same flammability caution as the US applies, so keep test evidence",
        ],
      },
      {
        id: "routes",
        h2: "Routes and timing",
        paras: [
          "Vancouver and Prince Rupert are roughly 14 to 18 days from South China and are the fastest west coast options; Montreal and Halifax suit European and eastern distribution, and Toronto is served inland by rail from Vancouver. Door to door with production is normally 30 to 40 days plus the production window.",
          "Air freight runs 6 to 9 days door to door. Winter is the planning hazard in Canada rather than the sailing: a container that arrives in late December can lose a week to rail congestion, so brands targeting a spring drop usually aim to have goods cleared before the holiday shutdown.",
        ],
      },
      {
        id: "mistakes",
        h2: "Where Canadian entries go wrong",
        paras: [
          "Not being registered in CARM, or having a BN without an RM account, accounts for most first-order delays we hear about. The rest is classification and language: an apparel tariff item chosen by comparison rather than by code, and an English-only label shipped into Quebec.",
        ],
        list: [
          "Business Number without an RM program account",
          "No CARM Client Portal registration, so the broker cannot account for the goods",
          "English-only labelling on goods distributed into Quebec",
          "Duty estimated from another brand's landed cost rather than from the tariff item",
        ],
      },
    ],
    checklist: [
      "Business Number with an RM account, and CARM Client Portal registration complete",
      "Tariff item confirmed and the duty rate built into the retail price before ordering",
      "Bilingual English and French labels if any stock goes to Quebec",
      ...SHARED_CHECKLIST_TAIL,
    ],
    faqs: [
      {
        q: "Do I need to register with CBSA before my first shipment?",
        a: "Yes - a Business Number with an RM program account, plus registration in the CARM Client Portal. Brokers can help set this up, but the accounts have to be in the importer's name, and doing it after the container has arrived costs storage.",
      },
      {
        q: "Is duty really that much higher in Canada?",
        a: "For apparel, often yes. Canadian MFN rates on clothing are among the highest in the tariff schedules of the markets we ship to, so the difference between two neighbouring tariff items is larger than most brands expect. Confirm the item for your HS code before setting a retail price.",
      },
      {
        q: "Can you supply bilingual labels?",
        a: "Yes. Woven labels, care labels and hangtags can be printed in English and French as standard for Canadian orders. Send your retailer's guide if you sell through one, because some require the French text on a separate panel.",
      },
      {
        q: "What are your minimums and lead time for Canada?",
        a: "50 pieces per style for apparel and 100 for caps, with 21 to 30 days production after sample approval. Add 14 to 18 days at sea to Vancouver or Prince Rupert.",
      },
    ],
    officialTools: [
      { label: "CBSA CARM client portal", url: "https://www.cbsa-asfc.gc.ca/services/carm-gcra/menu-eng.html" },
      { label: "Canadian customs tariff", url: "https://www.cbsa-asfc.gc.ca/trade-commerce/tariff-tarif/menu-eng.html" },
    ],
  },

  {
    slug: "australia",
    country: "Australia",
    shortName: "Australia",
    h1: "Importing Clothes From China to Australia",
    title: "Importing Clothes From China to Australia",
    description:
      "ABN and A$1,000 entry thresholds, ChAFTA preferential duty with a certificate of origin, 10% GST, AS/NZS care labelling and biosecurity rules for straw and timber trims.",
    lede:
      "Australia is the market where a Chinese supplier can most often get your duty to zero - ChAFTA has eliminated tariffs on most apparel lines, provided the origin paperwork is right. It is also the market with the shortest ocean transit of the four, and the one where a straw hat or a timber button can stop a container at biosecurity.",
    atAGlance: [
      { label: "Importer ID", value: "ABN, and registration as an importer with the ABF" },
      { label: "Entry threshold", value: "Over A$1,000 needs a full Import Declaration; below that a Self-Assessed Clearance" },
      { label: "Duty", value: "ChAFTA preferential rate, commonly free, with a valid certificate of origin" },
      { label: "Tax at import", value: "GST 10% on the customs value plus duty plus transport" },
      { label: "Labelling", value: "Fibre content and country of origin; care labelling to AS/NZS 1957" },
      { label: "Biosecurity", value: "Straw, timber and plant-based trims and packaging are inspected" },
    ],
    sections: [
      {
        id: "abn-abf",
        h2: "ABN, the A$1,000 line, and who clears the goods",
        paras: [
          "An Australian importer needs an ABN and should be registered with the Australian Border Force through a customs broker. Goods valued at more than A$1,000 require a full Import Declaration; below that, a Self-Assessed Clearance applies. Because a single apparel order is almost always above the threshold, most brands never use the low-value route after their first sample shipment.",
          "The value used is the customs value, and the declaration has to be lodged before the goods are released. Freight forwarders in Australia are licensed customs brokers, and the good ones will check your origin documentation before lodging rather than after - which is the difference between paying duty and not.",
        ],
      },
      {
        id: "chafta",
        h2: "ChAFTA: how the duty becomes zero",
        paras: [
          "The China-Australia Free Trade Agreement has been in force since December 2015 and eliminated or phased down tariffs on the large majority of apparel and textile lines. For a brand importing from China into Australia, this is the single biggest cost lever available, and it is entirely paperwork-driven: the preferential rate applies only if a valid certificate of origin or declaration of origin accompanies the shipment.",
          "We issue a Certificate of Origin through a Chinese issuing body, or a Declaration of Origin on the commercial invoice where that format is accepted, and we keep the records for the retention period in case the ABF audits. A shipment that arrives without it pays the general rate, and a refund claim afterwards is possible but slow and rarely worth the effort on a small order.",
          "The rule that trips people up is the regional value content test: the goods must meet the origin rule for their tariff line, and using imported fabric from a third country can affect that. For cut-and-sew apparel from Chinese fabric it is normally straightforward; for garments made from imported European or Japanese fabric, ask us to check the rule before you assume the preference applies.",
        ],
      },
      {
        id: "gst",
        h2: "GST and the landed cost",
        paras: [
          "GST is 10% and is calculated on the customs value plus duty plus international transport and insurance. If you are registered for GST you claim it back as a credit, so for a trading brand the real cost is the duty line, not the GST.",
          "Low-value imported goods sold directly to consumers have GST collected by the supplier at the point of sale; that applies to direct-to-consumer sales, not to a brand importing bulk stock into its own warehouse. As in the UK, the rule matters if you plan to ship single orders to customers from China.",
        ],
      },
      {
        id: "labelling",
        h2: "Labelling and consumer guarantees",
        paras: [
          "Australian labelling needs fibre content and country of origin. Care labelling follows AS/NZS 1957, which is technically a voluntary standard but is enforced in practice through the Australian Consumer Law: goods have to be fit for purpose, and a garment with no care instructions that shrinks on the first wash is a returns problem you own.",
          "Sizing is the other local detail. Australian women's sizes run differently from US sizes, and an AU 10 is not a US 10. Printing both without a conversion table creates confusion; printing the size system of the market you actually sell into does not.",
        ],
        list: [
          "Fibre content as a percentage, on a permanent label",
          "Country of origin, on the garment and the packaging",
          "Care instructions to AS/NZS 1957 - mandatory in practice through the ACL and retailer requirements",
          "Sizing per the Australian system if the stock is sold locally",
        ],
      },
      {
        id: "biosecurity",
        h2: "Biosecurity: where hat shipments get held",
        paras: [
          "Australia's biosecurity rules apply to plant material, which means straw hats, palm-leaf hats, timber buttons, wooden toggles, and any packaging that includes wood or plant fibre. A container of caps with a straw or paper-braid component can be held for inspection even when the rest of the order is synthetic.",
          "We use ISPM 15 treated timber for any wooden packaging and declare plant-based components on the packing list, so the broker knows what to expect. If you are developing a straw or panama-style hat for the Australian market, tell us at sampling: the treatment and documentation route is different and adds time before the goods sail, not after they land.",
        ],
      },
      {
        id: "routes",
        h2: "Routes and timing",
        paras: [
          "Sydney, Melbourne, Brisbane and Fremantle are the main ports, at roughly 16 to 22 days from South China - the shortest ocean leg of the four markets. Door to door with production is normally 6 to 7 weeks for a repeat and 8 to 9 weeks for a first order.",
          "Air freight runs 5 to 7 days door to door. Because the ocean transit is short, Australia is often the best market for a brand testing a new style, since a sell-out can be restocked within a month rather than two.",
        ],
      },
    ],
    checklist: [
      "ABN and a customs broker briefed before the container is booked",
      "ChAFTA certificate or declaration of origin issued with the shipment, not requested afterwards",
      "Plant-based trims and wooden packaging declared for biosecurity",
      ...SHARED_CHECKLIST_TAIL,
    ],
    faqs: [
      {
        q: "Can I really pay zero duty into Australia?",
        a: "On most apparel lines under ChAFTA, yes - if a valid certificate of origin or declaration of origin accompanies the goods and the origin rule for that tariff line is met. Without the paperwork the general rate applies, so the document is the difference.",
      },
      {
        q: "Is GST charged at the border?",
        a: "Yes, 10% on the customs value plus duty plus international transport and insurance. If you are GST-registered you claim it back as a credit, so it is a cash-flow item rather than a cost.",
      },
      {
        q: "Do straw hats need special clearance?",
        a: "They are subject to biosecurity inspection because they are plant material. Treated and correctly declared goods usually clear, but they can add days at the port. We declare plant-based components on the packing list and use ISPM 15 timber for packaging.",
      },
      {
        q: "What is the minimum order for the Australian market?",
        a: "50 pieces per style for apparel and 100 for caps, 21 to 30 days production, then 16 to 22 days at sea. Small enough to test a style without committing to a full season.",
      },
    ],
    officialTools: [
      { label: "ABF import declarations", url: "https://www.abf.gov.au/importing-exporting-and-manufacturing/importing" },
      { label: "ChAFTA text and origin rules", url: "https://www.dfat.gov.au/trade/agreements/in-force/chafta" },
    ],
  },
];

export function findMarket(slug: string): ImportMarket | undefined {
  return IMPORT_MARKETS.find((market) => market.slug === slug);
}

export const IMPORT_HUB = {
  title: "Importing Apparel From China: Brand Guide",
  description:
    "Landed cost, documents, labelling and clearance for brands importing custom apparel from China into the US, UK, EU, Canada and Australia - with country-specific rules.",
  h1: "Importing Apparel From China: What Decides Your Landed Cost",
  lede:
    "Most sourcing conversations start with the FOB unit price and then stall, because the unit price is only one of five lines that decide what the goods actually cost once they clear. This guide covers the mechanics that are the same in every market, then hands off to the country guides for the parts that are not.",
  sections: [
    {
      id: "four-levers",
      h2: "The four levers behind your landed cost",
      paras: [
        "First, the FOB price: what the factory charges to make and pack the goods, before they leave the country. Second, the duty base. The US and Canada generally assess duty on the transaction value without international freight; the UK, EU and Australia assess on a CIF value that includes freight and insurance. The same FOB quote therefore lands differently depending on destination.",
        "Third, the duty rate, which comes from the HS code. Knitted and woven garments sit in different chapters, and a hoodie classified as 6110 does not price like a jacket classified in 6201. Fourth, freight mode and route: ocean is 16 to 38 days depending on destination, air is 5 to 10, and the difference is usually more than the duty.",
      ],
      list: [
        "FOB price - the only line most quotes show",
        "Duty base - FOB-based in the US and Canada, CIF-based in the UK, EU and Australia",
        "Duty rate - decided by the HS code, not by the product name",
        "Freight and inland delivery - the line that moves most between quarters",
      ],
    },
    {
      id: "documents",
      h2: "The five documents every shipment needs",
      paras: [
        "A commercial invoice, a packing list, a bill of lading or air waybill, a certificate of origin, and a label and test pack. Four of those five are generated by the supplier, which is why a factory that treats documentation as an afterthought creates the delays its customers complain about.",
        "The invoice is the document that gets checked against everything else, so it has to match the packing list line for line: colour, size, quantity, unit price and HS code. Where those disagree, a broker cannot clear the shipment - they can only stop and ask, and every question costs a day.",
      ],
      list: [
        "Commercial invoice - value, HS code, origin, terms, line by line",
        "Packing list - cartons, dimensions, gross weight, contents per carton",
        "Bill of lading or air waybill",
        "Certificate of origin - required for any preferential duty claim, such as ChAFTA into Australia",
        "Label pack and test reports - fibre content, care, and REACH or CPSIA evidence where relevant",
      ],
    },
    {
      id: "where-brands-lose",
      h2: "Where brands lose money",
      paras: [
        "Under-declaring value is the classic one. It works until it does not, and when it does not the liability lands on the importer, not the supplier - plus penalties, plus the cost of a revaluation across previous entries. We do not under-declare, and we will decline a request to.",
        "Declaring samples as gifts to avoid duty is the second, and it fails as soon as the quantity looks commercial. The third is accepting DDP without asking who holds the entry: you get a clean delivered price, and you give up the entry summary, drawback eligibility and any ability to challenge a valuation later. For a 200-piece test that trade is fine. For a repeat programme it is not.",
      ],
    },
    {
      id: "how-we-quote",
      h2: "How we quote a first order",
      paras: [
        "FOB as the standard, with the line items shown separately: garment cost, decoration, labels and packaging, and sampling. If you want a delivered comparison we add a DDP option and show what is inside it, including the duty rate we assumed and the date it was checked.",
        "Production is 21 to 30 days from approved pre-production sample and confirmed fabric, for a minimum of 50 pieces per style in cut-and-sew apparel and 100 in caps. Sampling is normally two to three weeks including one revision round, so a first order into any of these five markets is a 6 to 10 week project depending on destination and whether fabric is developed or stock.",
      ],
    },
  ] as ImportSection[],
  faqs: [
    {
      q: "Which markets do you ship to most often?",
      a: "The United States, the UK, Germany and the wider EU, Canada and Australia. We ship worldwide and can quote any destination, but the documentation packs above are the ones we have refined through repeated shipments.",
    },
    {
      q: "Who is responsible for duty and clearance?",
      a: "You are, if you import under your own entity - that is what being the importer of record means. We can quote DDP so that clearance is handled by our forwarder, and we will tell you plainly what you give up by choosing it.",
    },
    {
      q: "Do you provide the HS code?",
      a: "Yes, we put the HS code we use on the commercial invoice so your broker can verify it against the current tariff before the goods sail. Classification is ultimately the importer's legal responsibility, so treat ours as a checked starting point rather than a ruling.",
    },
    {
      q: "How much does shipping cost?",
      a: "It depends on volume, destination and season, and quoting a number without those is guesswork. For an order of 500 to 1,000 pieces, ocean freight is normally a small fraction of the goods value and air is several times that. We quote freight separately so you can see which line is moving.",
    },
  ] as ImportFaq[],
};
