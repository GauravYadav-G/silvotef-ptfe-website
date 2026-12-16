import { harness, spool } from "./media";
import aerospaceImg from "./assets/images/aerospace.jpg";
import railImg from "./assets/images/rail.jpg";
import radarImg from "./assets/images/radar.jpg";
import steelImg from "./assets/images/steel.jpg";
import powerImg from "./assets/images/power.jpg";
import marineImg from "./assets/images/marine.jpg";
import cablesColourImg from "./assets/images/cables-colour.jpg";
import sheathedImg from "./assets/products/sheathed.jpg";
import sleevesImg from "./assets/products/sleeves.jpg";
import hightempImg from "./assets/products/hightemp.jpg";
import thermoImg from "./assets/products/thermo.jpg";
import rtdImg from "./assets/products/rtd.jpg";
import hvImg from "./assets/products/hv.jpg";
import coaxImg from "./assets/products/coax.jpg";

export const photos = { spool, harness };

export const stock = {
  aerospace: aerospaceImg,
  rail: railImg,
  radar: radarImg,
  steel: steelImg,
  power: powerImg,
  marine: marineImg,
  cablesA: cablesColourImg,
};

export const LINKS = {
  certificate: "https://www.silvotef.com/ISO.jpg",
  catalogue: "https://www.silvotef.com/Cat_PTFE_gzb.pdf",
};

export const mainNav = [
  { label: "Home", to: "/" },
  { label: "Profile", to: "/profile" },
  { label: "Products", to: "/products" },
  { label: "Quality", to: "/quality" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", to: "/contact" },
];

export const extraLinks = [
  { label: "Specify a cable", to: "/specify" },
  { label: "Director’s message", to: "/directors-message" },
  { label: "Policy", to: "/policy" },
  { label: "Site map", to: "/sitemap" },
];

export const pageTitles: Record<string, string> = {
  "/": "Silvotef — PTFE Electronics",
  "/profile": "Profile — Silvotef",
  "/products": "Products — Silvotef",
  "/quality": "Quality — Silvotef",
  "/gallery": "Gallery — Silvotef",
  "/contact": "Contact — Silvotef",
  "/specify": "Specify a cable — Silvotef",
  "/directors-message": "Director’s message — Silvotef",
  "/policy": "Policy — Silvotef",
  "/sitemap": "Site map — Silvotef",
};

export type Family = {
  id: string;
  name: string;
  short: string;
  group: "Wires" | "Cables" | "Sleeves" | "Sensing";
  img: string;
  summary: string;
  uses: string;
  build: string[];
  standards: string[];
  temp: string;
  voltage: string;
  specs: [string, string][];
};

export const families: Family[] = [
  {
    id: "hookup",
    name: "Hook-up & equipment wires",
    short: "Hook-up",
    group: "Wires",
    img: cablesColourImg,
    summary:
      "PTFE insulated wires in small-to-large gauge, solid or stranded, used for internal connections inside electrical and electronic equipment.",
    uses: "Equipment wiring in defence, aerospace, marine, rail signalling and power supplies.",
    build: [
      "Annealed bare, tin, silver or nickel plated copper conductors",
      "PTFE tape wrapped and sintered (TWS) insulation",
      "ET 250 V, E 600 V and EE 1000 V walls, plus ET+ between ET and E",
      "Eleven solid standard colours, natural opaque, bicolour and striping",
    ],
    standards: ["MIL-W-16878", "BS 3G 210", "JSS 51034"],
    temp: "−65°C to +260°C",
    voltage: "250 / 600 / 1000 V",
    specs: [
      ["Conductor", "Annealed bare, tin, silver or nickel plated copper"],
      ["Insulation", "PTFE tape wrapped & sintered (TWS)"],
      ["Voltage types", "ET 250 V · E 600 V · EE 1000 V · ET+"],
      ["Temperature", "−65°C to +260°C"],
      ["Conductor size", "All sizes up to 95 sq mm"],
      ["Colours", "11 solid standard colours and natural opaque; bicolour and striping"],
      ["Properties", "Resistant to fire, chemicals, acids, sunlight, moisture and corona"],
    ],
  },
  {
    id: "multicore",
    name: "Multicore & multipair cables",
    short: "Multicore",
    group: "Cables",
    img: harness,
    summary:
      "PTFE insulated multicore signal and control cables for extreme environments and rough usage, built for high-reliability, high-temperature interconnections.",
    uses: "Aerospace and industrial interconnects needing ultimate physical and electrical performance.",
    build: [
      "Any number of pairs, triads or quads in one cable",
      "Shielding on individual elements, overall, or both",
      "Silver plated, bare or tin plated copper, or stainless steel shield wire",
      "Jacket in PTFE, PVC, fiberglass or to customer requirement",
    ],
    standards: ["MIL-W-16878", "JSS 51034", "JSS 51038"],
    temp: "−65°C to +260°C",
    voltage: "250 / 600 / 1000 V",
    specs: [
      ["Construction", "Pairs, triads and quads, with or without shielding"],
      ["Primary insulation", "PTFE"],
      ["Shielding", "Silver plated, annealed bare or tin plated copper; stainless steel wire"],
      ["Jackets", "PTFE, PVC, fiberglass or as required"],
      ["Voltage", "250 / 600 / 1000 V or to requirement"],
      ["Temperature", "−65°C to +260°C"],
      ["Cores", "All combinations up to 100 cores"],
    ],
  },
  {
    id: "sheathed",
    name: "Sheathed cables",
    short: "Sheathed",
    group: "Cables",
    img: sheathedImg,
    summary:
      "PTFE insulated cores under a protective sheath, including PVC sheathed PTFE cable and LCSO approved multicore constructions.",
    uses: "Plant, vehicles, outdoor equipment and excavators where the run leaves the enclosure.",
    build: [
      "PTFE insulated cores",
      "Optional overall shield",
      "PVC or other sheath chosen for the environment",
      "Core count and colour code to order",
    ],
    standards: ["JSS 51034", "JSS 51038"],
    temp: "−65°C to +260°C on the core",
    voltage: "250 / 600 / 1000 V",
    specs: [
      ["Cores", "PTFE insulated, number and colours to order"],
      ["Sheath", "PVC or other sheath to the duty"],
      ["Shield", "Optional overall shield"],
      ["Core temperature", "−65°C to +260°C"],
      ["Approval", "LCSO approved multicore constructions available"],
    ],
  },
  {
    id: "sleeves",
    name: "PTFE electrical sleeves",
    short: "Sleeves",
    group: "Sleeves",
    img: sleevesImg,
    summary:
      "Sleeves and tubing to Indian defence standard JSS 54802, made by PTFE tape wrapping and sintering — more flexible, with high tear resistance.",
    uses: "Harness protection, lead covering and high-temperature dressing.",
    build: [
      "PTFE tape wrapped and sintered",
      "RoHS compliant constructions available",
      "Bore and wall to requirement",
      "Natural and coloured",
    ],
    standards: ["JSS 54802"],
    temp: "Up to +260°C",
    voltage: "As specified",
    specs: [
      ["Standard", "JSS 54802"],
      ["Process", "PTFE tape wrapping and sintering"],
      ["Character", "Flexible, high tear resistance, mechanically strong"],
      ["Compliance", "RoHS approved sleeves available"],
      ["Sizes", "To order — 20, 22 and 24 mm sleeves among those listed"],
    ],
  },
  {
    id: "hightemp",
    name: "High temperature cables",
    short: "High temp",
    group: "Wires",
    img: hightempImg,
    summary:
      "Custom-designed cables for duties beyond ordinary wire. Constructions are designed to the temperature you name, up to 1500°C.",
    uses: "Industrial heaters, furnaces, ovens, steel and cement plants.",
    build: [
      "PTFE where the duty stays inside its range",
      "Other constructions designed for higher duty",
      "Plated conductors suited to the hot end",
      "Built to your stated temperature, not a catalogue guess",
    ],
    standards: ["JSS 51034", "Customer specification"],
    temp: "Custom, up to 1500°C",
    voltage: "To specification",
    specs: [
      ["Duty", "Custom designed, sustainable up to 1500°C"],
      ["PTFE window", "−65°C to +260°C for PTFE insulated wires"],
      ["Design", "Per customer requirement, by in-house R&D"],
      ["Typical use", "Fireproof wiring in furnaces, ovens, steel and cement plants"],
    ],
  },
  {
    id: "thermo",
    name: "Thermocouple cables",
    short: "Thermocouple",
    group: "Sensing",
    img: thermoImg,
    summary:
      "Thermocouple extension and compensating cables with PTFE insulation, for runs that are hot, chemical or both.",
    uses: "Process heat, temperature sensors, industrial heaters and plant instrumentation.",
    build: [
      "Calibration matched conductors",
      "PTFE insulation with optional shield",
      "Types K, E, T, J and N",
      "Solid or stranded",
    ],
    standards: ["JSS where specified"],
    temp: "−60°C to +260°C (listed example)",
    voltage: "Signal",
    specs: [
      ["Types", "K, E, T, J and N"],
      ["Listed example", "Type K · 7/0.2 mm copper · PTFE · shielded"],
      ["Temperature", "−60°C to +260°C"],
      ["Application", "Industrial and commercial"],
    ],
  },
  {
    id: "rtd",
    name: "RTD & compensating cables",
    short: "RTD",
    group: "Sensing",
    img: rtdImg,
    summary:
      "Leads for resistance temperature detectors and compensating runs, specified core by core and insulated in PTFE.",
    uses: "PT100 and related sensors, control panels and test stands.",
    build: [
      "Conductors as the sensor requires",
      "PTFE insulation",
      "Optional shield",
      "Two, three or four wire",
    ],
    standards: ["Customer drawing"],
    temp: "−65°C to +260°C",
    voltage: "Signal",
    specs: [
      ["Use", "RTD (PT100) and compensating cables"],
      ["Insulation", "PTFE"],
      ["Temperature", "−65°C to +260°C"],
      ["Construction", "Cores, shield and jacket to order"],
    ],
  },
  {
    id: "hv",
    name: "High voltage, corona-resistant",
    short: "High voltage",
    group: "Wires",
    img: hvImg,
    summary:
      "PTFE insulated wires and cables for high-voltage duty, where resistance to corona is the reason PTFE is chosen.",
    uses: "High voltage supplies, radar, test equipment and corona-prone runs.",
    build: [
      "Heavier PTFE wall to the voltage",
      "Plated copper to the temperature",
      "Spark and dielectric tested before dispatch",
      "Wall and voltage to drawing",
    ],
    standards: ["MIL-W-16878", "JSS 51034"],
    temp: "−65°C to +260°C",
    voltage: "To specification",
    specs: [
      ["Resistance", "Corona-resistant PTFE insulation"],
      ["Voltage", "To customer specification"],
      ["Temperature", "−65°C to +260°C"],
      ["Testing", "100% of production tested, report kept"],
    ],
  },
  {
    id: "coax",
    name: "RF coaxial cable",
    short: "RF coaxial",
    group: "Cables",
    img: coaxImg,
    summary:
      "Coaxial cable with a PTFE dielectric, whose dielectric constant stays independent of temperature and whose dissipation factor is among the lowest of any flexible insulation.",
    uses: "Radio and microwave communication equipment, instrumentation and defence electronics.",
    build: [
      "Centre conductor, solid or stranded",
      "PTFE dielectric",
      "Braid shield",
      "Jacket to the duty",
    ],
    standards: ["Customer specification"],
    temp: "−65°C to +260°C",
    voltage: "To specification",
    specs: [
      ["Dielectric", "PTFE — constant 2.1, dissipation factor below 0.0003"],
      ["Construction", "Centre conductor, dielectric, braid, jacket"],
      ["Temperature", "−65°C to +260°C"],
      ["Use", "Radio and microwave communication equipment"],
    ],
  },
];

export const familyGroups = ["All", "Wires", "Cables", "Sleeves", "Sensing"] as const;

export const alsoSupplied = [
  "PTFE (Teflon*) tapes",
  "FEP insulated wire",
  "FEP insulated tin plated copper wire",
  "Silicone rubber wire & sleeves",
  "PVC sheathed PTFE cable",
  "RoHS PTFE wire & sleeves",
];

export const voltages = [
  { id: "ET", name: "Type ET", volts: "250 V", spark: "2.5 kVAC", dielectric: "1.5 kVAC", sparkKv: 2.5, dielKv: 1.5 },
  { id: "ET+", name: "Type ET+", volts: "Between ET & E", spark: "To drawing", dielectric: "To drawing" },
  { id: "E", name: "Type E", volts: "600 V", spark: "3.4 kVAC", dielectric: "2.0 kVAC", sparkKv: 3.4, dielKv: 2.0 },
  { id: "EE", name: "Type EE", volts: "1000 V", spark: "5.0 kVAC", dielectric: "3.0 kVAC", sparkKv: 5.0, dielKv: 3.0 },
] as const;

export const platings = ["Annealed bare copper", "Tin plated", "Silver plated", "Nickel plated"];

export const colours = [
  { name: "Black", hex: "#1a1a1a" },
  { name: "Brown", hex: "#6b3a22" },
  { name: "Red", hex: "#c0392b" },
  { name: "Orange", hex: "#e07a2f" },
  { name: "Yellow", hex: "#e2c044" },
  { name: "Green", hex: "#2f7d4a" },
  { name: "Blue", hex: "#2f5f9e" },
  { name: "Violet", hex: "#6c4c8a" },
  { name: "Grey", hex: "#8d9398" },
  { name: "White", hex: "#f4f1ea" },
  { name: "Pink", hex: "#d98aa0" },
  { name: "Natural", hex: "#efe6d2" },
];

export const standards = [
  {
    id: "mil",
    code: "MIL-W-16878",
    title: "Hook-up wire",
    text: "The international reference for PTFE equipment wire, which the Indian standards below are equivalent to.",
  },
  {
    id: "bs",
    code: "BS 3G 210",
    title: "Aircraft equipment wire",
    text: "British practice for aircraft equipment wire, quoted alongside MIL-W-16878 for aerospace and defence looms.",
  },
  {
    id: "jss34",
    code: "JSS 51034",
    title: "Indian defence wire",
    text: "The Indian standard the hook-up wires are made to, equivalent in intent to MIL-W-16878 and BS 3G 210.",
  },
  {
    id: "jss02",
    code: "JSS 54802",
    title: "PTFE sleeves",
    text: "The defence standard for tape-wrapped, sintered sleeves: flexible, tear-resistant and made for harness dressing.",
  },
  {
    id: "jss38",
    code: "JSS 51038",
    title: "Cable constructions",
    text: "Referenced with JSS 51034 for multicore and sheathed constructions supplied to defence drawings.",
  },
  {
    id: "jss45",
    code: "JSS 6145-24",
    title: "Defence specification",
    text: "One of the Indian defence specifications the production is stated to meet, equivalent to the international standards above.",
  },
];

export const commitmentList = [
  "Testing of 100% supplies.",
  "Quick and cost effective delivery.",
  "Our designed wires and cables sustainable even up to 1500°C.",
  "Customized designing of complex requirements of the customers.",
];

export const commitments = [
  { title: "100% tested", text: "Every supply is proved in the laboratory and the report is kept." },
  { title: "Built to the drawing", text: "Complex requirements are designed in-house." },
  { title: "Up to 1500°C", text: "Custom high-temperature constructions, quoted to the duty." },
  { title: "Delivery that is costed", text: "Quick, and cost effective even on small orders." },
];

export const applications = [
  { id: "defence", title: "Defence", text: "LCSO-certified production. JSS wire, sleeves and cables, 100% tested, report retained." },
  { id: "aero", title: "Aerospace", text: "High-reliability interconnects with PTFE cores, shields and jackets that do not relax with heat." },
  { id: "marine", title: "Marine", text: "Salt, oil and sun. PTFE does not take up moisture, and the sheath is chosen for the deck." },
  { id: "rail", title: "Rail, radar & signalling", text: "Lighting and signalling runs on railways and radars." },
  { id: "power", title: "Power supplies", text: "Hook-up inside the chassis, and corona-resistant leads where the voltage rises." },
  { id: "plant", title: "Excavators & precision plant", text: "Flex, heat and abrasion in machines that do not work in a clean room." },
];

export const keyApplications = [
  { id: "defence", title: "Defence electronics", text: "Defence electronics, radar applications, satellites and missiles.", img: stock.radar },
  { id: "aero", title: "Aerospace & aircraft", text: "OEMs for defence, marine, naval and aerospace applications and aircraft.", img: stock.aerospace },
  { id: "rail", title: "Railway signalling", text: "Railway signalling and lighting.", img: stock.rail },
  { id: "plant", title: "Steel & cement plants", text: "Fire-proof wiring and wire harness in furnaces, ovens, steel plants and cement plants.", img: stock.steel },
  { id: "power", title: "Power & UPS", text: "Power-stations, UPS, transformers and other power supply instruments.", img: stock.power },
  { id: "marine", title: "Marine & naval", text: "Marine and naval applications where salt, oil and moisture are constant.", img: stock.marine },
];

export const alsoSpecifiedFor = [
  "High precision electrical equipment",
  "Limited space and high current applications",
  "Nuclear power systems and control equipment",
  "Radio and microwave communication equipment",
  "Excavators, lifts and high performance automobiles",
  "Industrial heaters and other high temperature applications",
  "Temperature sensors, transducers and flow meters",
];

export const tests = [
  "Dimensional & HV test",
  "Dielectric withstand",
  "Solderability",
  "Heat resistance (290°C for 96 hours)",
  "Continuity of coating",
  "Continuity of conductor",
  "Insulation resistance",
  "Flammability",
  "Tensile strength / elongation",
  "Conductor resistance",
  "Silver coating thickness",
  "Capacitance",
];

export const advantages = [
  {
    id: "thermal",
    label: "Thermal",
    big: "260°C",
    note: "upper service limit",
    points: [
      "Excellent thermal stability, from −200°C to +260°C",
      "Electrical properties are not affected by long-term heating",
      "No damage on exposure to a hot soldering iron",
      "Withstands overheating from temporary current overloads, reducing the risk of flash-over in tightly bundled control wiring",
    ],
  },
  {
    id: "electrical",
    label: "Electrical",
    big: "2.1",
    note: "dielectric constant",
    points: [
      "Best dielectric properties of any flexible insulation",
      "Lowest dielectric constant (2.1) and dissipation factor below 0.0003",
      "Dielectric constant independent of temperature",
      "Excellent surface arc resistivity",
    ],
  },
  {
    id: "chemical",
    label: "Chemical",
    big: "Inert",
    note: "to almost all chemicals",
    points: [
      "Inert to almost all chemicals, even at elevated temperature (except fluorine)",
      "Unaffected by lubricants, hydraulic fluids and aircraft fuels",
      "Immune to ageing, fungus and water absorption",
      "Halogen-free insulation and sheath",
    ],
  },
  {
    id: "fire",
    label: "Fire & size",
    big: "No fuel",
    note: "does not propagate flame",
    points: [
      "Does not propagate flame or serve as a fuel to fire",
      "Smaller size, more flexible, lighter weight",
      "Much higher reliability in crowded harnesses",
      "Resistant to fire, chemicals, acids, sunlight, moisture and corona",
    ],
  },
];

export const steps = [
  { n: "01", title: "Specify", text: "Voltage, cores, plating, colour, length, and the place the cable has to live." },
  { n: "02", title: "Conductor", text: "Copper, bare, tin, silver or nickel plated; solid or stranded; to the section on the drawing." },
  { n: "03", title: "Wrap", text: "PTFE tape wrapped to the wall the voltage demands: ET, E, EE or between." },
  { n: "04", title: "Sinter", text: "The tape is sintered into a continuous insulation. Sleeves follow the same route." },
  { n: "05", title: "Gather", text: "Shield, jacket, pairs and triads only if the construction asks for them." },
  { n: "06", title: "Prove", text: "Spark and dielectric and the full test list on 100% of supplies, then the report, the reel and dispatch." },
];

export const rawMaterials = [
  { name: "Copper", text: "Conductors in bare, tin, silver or nickel finishes." },
  { name: "PTFE resin", text: "Superior grade resin for tape and extrusion." },
  { name: "Silver", text: "Plating for the high-reliability conductors." },
];

export const strengths = [
  "Testing of 100% supplies",
  "Quick and cost effective delivery of small orders",
  "Plant equipped with modern machinery and testing equipment",
  "Quick delivery of orders supported by large manufacturing capacity",
  "Custom designing of high temperature cables sustainable even up to 1500°C",
  "Seasoned professional experts for designing complex and critical customer needs",
];

export const packaging = [
  "Reel packing and coil packaging",
  "Each product packed individually in polythene packets",
  "Bulk packed in corrugated or wooden boxes",
  "Packed in HDPE bags if required",
];

export const exportsTo = [
  "Nepal",
  "United States",
  "Saudi Arabia",
  "Sri Lanka",
  "Bangladesh",
  "Finland",
  "UAE",
  "Malaysia",
  "Spain",
  "France",
];

export const stats = [
  { end: 260, suffix: "°C", label: "PTFE service limit" },
  { end: 1500, suffix: "°C", label: "Custom high-temperature builds" },
  { end: 100, suffix: "", label: "Cores — all combinations up to" },
  { end: 95, suffix: "", label: "sq mm conductors, all sizes up to" },
  { end: 11, suffix: "", label: "Solid standard colours" },
  { end: 100, suffix: "%", label: "Production tested" },
];

export const faqs = [
  {
    q: "What temperature range do the wires cover?",
    a: "PTFE insulated wires and cables are published for −65°C to +260°C. PTFE itself is stable from −200°C to +260°C. For higher duty, custom high-temperature cables are designed to the temperature you name, up to 1500°C.",
  },
  {
    q: "Which standards do you work to?",
    a: "MIL-W-16878 and BS 3G 210 internationally, and the Indian defence standards JSS 51034, JSS 54802, JSS 51038 and JSS 6145-24. Production is certified by LCSO, Ministry of Defence.",
  },
  {
    q: "What voltage ratings are available?",
    a: "Type ET at 250 V, type E at 600 V and type EE at 1000 V, plus ET+ between ET and E. Spark test (one second) and dielectric test (one minute) values are published on the Quality page.",
  },
  {
    q: "What colours can I order?",
    a: "All eleven solid standard colours and natural opaque. Bicolour and colour striping are also available. The product catalogue lists the colour codes.",
  },
  {
    q: "Can you build to my drawing?",
    a: "Yes. Customized designing of complex requirements is part of the offer, backed by in-house capabilities and R&D laboratories. Conductor sizes go up to 95 sq mm and cores up to 100 in all combinations.",
  },
  {
    q: "Is every reel tested?",
    a: "100% of production is tested in a laboratory built for the purpose. A test report is prepared and kept for records.",
  },
  {
    q: "How do I order?",
    a: "Build the line on the Specify page, add it to your enquiry, and send it by email. As a matter of policy, products are marketed directly against specific purchase orders, so the works confirms the specification before a quotation.",
  },
  {
    q: "Do you export?",
    a: "Yes. PTFE insulated wires have been exported to countries including Finland, UAE, Malaysia, Sri Lanka, Bangladesh, the United States, Spain and France, among others.",
  },
];

export const letter = [
  "Dear Customer,",
  "We would like to express our deep gratitude to all our customers for their unconditional support and trust shown to us for quality products. You all have made PTFE Electronics a leading designer, the manufacturer of High Voltage, High Temperature & High-Frequency Specialty Wires, Cables and Sleeves under PTFE (Teflon*) Insulation. We have complete in-house capabilities to design & develop a cable as per your requirements. Also, our manufacturing facilities are efficient and streamlined to gear up for the future. We assure to deliver you quality products and our best attention to your demands and orders, to be one of your reliable suppliers.",
  "Our production facility has been certified by LCSO, Ministry of Defence, India. Our consistent approach towards delivering superior quality in our products has enabled us to manufacture products that meet the requisite Indian standard JSS-51034, JSS-54802, JSS-51038 and JSS-6145-24, these are equivalent to international standards like MIL-W-16878 & BS3G210. With experience gained over the years, we understand technical requirements of industry and are involved in the development of various new products that are more cost-effective and efficient than the products that are popular in the market.",
  "To be a preferred supplier of quality products in the industry 100% production is tested in laboratory specially designed for the purpose and test report is prepared and kept for records. The salient features of our wire products include heat resistant, chemical inertness, fire resistant, flame retardant, higher shelf life in controlled atmospheric conditions (−200°C to +260°C), halogen free insulation and sheath.",
  "At PTFE Electronics business model is evolving. We are regularly enhancing our key internal operations to ensure a consistent and positive experience for our customers. Our business processes begin and end with the customers. We are confident that your confidence and trust in us will keep us ahead and win in our constant endeavor to continue to be the preferred supplier in this competitive global market.",
  "We are improving each day to serve you better.",
];

export const offices = [
  {
    id: "corr",
    label: "Corporate & registered office",
    sub: "Correspondence at",
    lines: ["M-179, Maharana Pratap Nagar", "Shastri Nagar, Ghaziabad 201002", "Uttar Pradesh, India"],
    query: "M-179 Maharana Pratap Nagar Shastri Nagar Ghaziabad 201002",
  },
  {
    id: "prod",
    label: "Production facility",
    sub: "Plant",
    lines: ["F-3, Sector 17, Kavi Nagar Industrial Area", "Ghaziabad 201002", "Uttar Pradesh, India"],
    query: "F 3 Sector 17 Kavi Nagar Industrial Area Ghaziabad 201002",
  },
];

export const contactInfo = {
  person: "Mr. M. K. Agarwal",
  mobiles: ["+91 98913 46111", "+91 98913 44111"],
  phone: "+91 120 6484111",
  emails: ["ptfeelectronics@gmail.com", "info@ptfeelectronics.com"],
};

export const policy = [
  {
    title: "Quality policy",
    text: "A preferred supplier is one that proves its product. One hundred percent of production is tested in a laboratory built for the purpose, and the test report is prepared and kept for records. Production follows the quality norms and guidelines mandated for LCSO approval for defence electronics equipment and systems.",
  },
  {
    title: "Customer policy",
    text: "Business processes begin and end with the customer. Continuous growth along with satisfied customers is the stated motive, and continual improvement of products and services is pursued through research and development. Repeat orders are the measure.",
  },
  {
    title: "Business policy",
    text: "As a policy, products are marketed directly against specific purchase orders. That lets the works offer the most cost-effective and suitable product after understanding the application and use.",
  },
  {
    title: "Packing & dispatch",
    text: "Storage, packaging and transport are treated as part of quality: reel and coil packing, individual polythene packets, bulk packing in corrugated or wooden boxes, and HDPE bags when required.",
  },
  {
    title: "About this website",
    text: "This site stores your enquiry list only in your own browser. Nothing is transmitted until you choose to send an email from your own mail client. Teflon is a registered trademark of Chemours; PTFE Electronics supplies PTFE insulated products.",
  },
];

export type GalleryItem = {
  id: string;
  kind: "Constructions" | "Applications" | "Details";
  title: string;
  caption: string;
  ratio: "tall" | "wide" | "square";
  src?: string;
  art?: string;
  credit?: string;
};

export const gallery: GalleryItem[] = [
  { id: "g-spool", kind: "Details", title: "Insulated wire on the reel", caption: "Illustrative render of PTFE insulated copper wire on a steel reel.", ratio: "tall", src: spool, credit: "Illustrative render" },
  { id: "g-hookup", kind: "Constructions", title: "Hook-up wire", caption: "Stranded copper, PTFE tape wrapped and sintered wall.", ratio: "square", art: "hookup" },
  { id: "g-aero", kind: "Applications", title: "Aerospace", caption: "Interconnects for aircraft and aerospace OEMs.", ratio: "wide", src: stock.aerospace, credit: "Pexels" },
  { id: "g-multi", kind: "Constructions", title: "Multicore cable", caption: "Pairs, triads and quads in one jacketed cable.", ratio: "square", art: "multicore" },
  { id: "g-harness", kind: "Details", title: "Equipment loom", caption: "Illustrative render of a loomed equipment harness.", ratio: "tall", src: photos.harness, credit: "Illustrative render" },
  { id: "g-rail", kind: "Applications", title: "Railway signalling", caption: "Signalling and lighting runs.", ratio: "wide", src: stock.rail, credit: "Pexels" },
  { id: "g-sheath", kind: "Constructions", title: "Sheathed cable", caption: "PTFE cores under shield and sheath.", ratio: "square", art: "sheathed" },
  { id: "g-steel", kind: "Applications", title: "Steel plants", caption: "Fireproof wiring where heat is constant.", ratio: "tall", src: stock.steel, credit: "Pexels" },
  { id: "g-sleeve", kind: "Constructions", title: "PTFE sleeve", caption: "Tape wrapped and sintered to JSS 54802.", ratio: "square", art: "sleeves" },
  { id: "g-radar", kind: "Applications", title: "Radar & satellites", caption: "Defence electronics and communications.", ratio: "wide", src: stock.radar, credit: "Pexels" },
  { id: "g-hightemp", kind: "Constructions", title: "High temperature", caption: "Custom builds designed to the stated duty.", ratio: "square", art: "hightemp" },
  { id: "g-power", kind: "Applications", title: "Power stations", caption: "Transformers, UPS and power supply instruments.", ratio: "wide", src: stock.power, credit: "Pexels" },
  { id: "g-thermo", kind: "Constructions", title: "Thermocouple cable", caption: "Matched conductors with PTFE insulation.", ratio: "square", art: "thermo" },
  { id: "g-marine", kind: "Applications", title: "Marine", caption: "Salt, oil and sun on the deck.", ratio: "wide", src: stock.marine, credit: "Pexels" },
  { id: "g-hv", kind: "Constructions", title: "Corona-resistant", caption: "Heavy PTFE wall for high-voltage duty.", ratio: "square", art: "hv" },
  { id: "g-cablesA", kind: "Details", title: "Colour coding", caption: "Eleven solid standard colours, plus bicolour and stripes.", ratio: "wide", src: stock.cablesA, credit: "PTFE Wire Palette" },
  { id: "g-coax", kind: "Constructions", title: "RF coaxial", caption: "PTFE dielectric, braid and jacket.", ratio: "square", art: "coax" },
  { id: "g-rtd", kind: "Constructions", title: "RTD cable", caption: "Leads specified core by core.", ratio: "square", art: "rtd" },
];

export function isEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
}
