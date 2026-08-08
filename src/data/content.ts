export const navLinks = [
  {
    label: "Elevators",
    href: "#services",
    children: [
      "Home Lifts",
      "Residential Lifts",
      "Commercial Lifts",
      "Hospital Lifts",
      "Industrial Lifts",
      "Dumbwaiter",
      "Passenger Elevators",
      "Goods Elevators",
    ],
  },
  {
    label: "Parking Systems",
    href: "#services",
    children: [
      "Automated Parking Systems",
      "Stack Parking System",
      "Puzzle Parking System",
      "Tower Parking System",
    ],
  },
  {
    label: "Service",
    href: "#services",
    children: [
      "Elevator Maintenance / AMC",
      "Elevator Modernization",
      "Car Parking Systems Maintenance",
      "Consultancy",
    ],
  },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Careers", href: "#contact" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  brand: "ELEVA",
  tagline: "Elevators & Automated Parking Systems",
  title: "Elevators, Escalators & Parking Systems | Designed, Built & Maintained In-House",
  description:
    "10 years in business. 2000+ elevators and parking spaces installed and managed across Goa and Maharashtra. Engineering, manufacturing, installation, and maintenance kept under one chain.",
  primaryCta: "Discuss your project",
  secondaryCta: "Request brochure access",
  note: "If the requirement is still early, that is fine. A short brief on the site, floors served, or parking pressure is enough to start.",
  points: [
    "Engineering-led execution from design to handover",
    "Site-first planning for constrained and non-standard conditions",
    "Service and AMC support after handover",
  ],
};

export const heroCube = [
  {
    key: "residential",
    kind: "panel",
    title: "Private Residential",
    body: "Luxury Home Elevators & Mobility Solutions for Personal Comfort and Design",
    cta: "Go Residential",
    href: "#services",
    art: "cube-face--art-residential",
    position: "cube-face--front",
  },
  {
    key: "glass-door",
    kind: "door",
    title: "Glass door systems",
    body: "Frameless glass doors for homes where the lift has to sit inside the architecture.",
    cta: "",
    href: "#services",
    art: "cube-face--art-glass-door",
    position: "cube-face--right",
  },
  {
    key: "commercial",
    kind: "panel",
    title: "Commercial Systems",
    body: "High-Capacity Passenger & Freight Lifts for Integrated Business Environments",
    cta: "Go Commercial",
    href: "#services",
    art: "cube-face--art-commercial",
    position: "cube-face--back",
  },
  {
    key: "commercial-door",
    kind: "door",
    title: "Commercial door systems",
    body: "Stainless landing doors specified for daily traffic and long service life.",
    cta: "",
    href: "#services",
    art: "cube-face--art-commercial-door",
    position: "cube-face--left",
  },
] as const;

export const services = {
  eyebrow: "What Eleva plans and supports",
  title: "Useful when the site, traffic pattern, or parking requirement needs careful thinking.",
  items: [
    {
      title: "Home elevators",
      body: "For villas, private homes, and retrofit situations where access must fit the architecture without becoming awkward to use or maintain.",
    },
    {
      title: "Passenger and goods elevators",
      body: "For apartments, commercial buildings, and service movement where cabin size, traffic pattern, and long-term maintainability matter.",
    },
    {
      title: "Automated parking systems",
      body: "For constrained plots that need stack, puzzle, or tower parking after the footprint, circulation, and parking target are reviewed properly.",
    },
    {
      title: "Service and AMC",
      body: "For building owners who need preventive discipline, response clarity, and continuity after handover.",
    },
  ],
};

export const stats = {
  title: "A few figures that matter when you are comparing capability, scale, and response discipline.",
  items: [
    {
      value: "2,000+",
      label: "Elevators & parking spaces",
      detail:
        "Installed and managed across villas, residential buildings, commercial sites, and parking-led project conditions.",
    },
    {
      value: "75%",
      label: "Key components manufactured in-house",
      detail:
        "Supported through the Pune factory across elevator and parking-system execution.",
    },
    {
      value: "10+ years",
      label: "Execution track record",
      detail:
        "Built on engineering, manufacturing, installation, and long-term service continuity.",
    },
    {
      value: "Sub-3-hour",
      label: "Breakdown response time",
      detail:
        "For lifts under Eleva AMC where urgent attendance matters to uptime and user confidence.",
    },
  ],
};

export const about = {
  eyebrow: "Company overview",
  title: "Designed, built, and maintained in-house.",
  paragraphs: [
    "Eleva started in 2016 with a single idea: an elevator company that controls the full chain - design, engineering, manufacturing, installation, and maintenance - so nothing falls between the cracks.",
    "A decade later, Eleva has 2000+ elevators and parking spaces installed and managed across Goa and Maharashtra, from compact villa elevators with zero-pit designs to the largest passenger lifts in Goa at ONGC. Our Pune factory builds parking systems and key elevator components in-house, which means shorter lead times and fewer supply chain surprises.",
    "Our service team operates from multiple locations in order to provide the fastest turnaround time.",
  ],
};

export const certifications = [
  { title: "Quality management", code: "ISO 9001" },
  { title: "Environmental management", code: "ISO 14001" },
  { title: "Quality evaluation", code: "ISO 25000" },
];

export const clients = [
  { name: "ONGC", note: "Goa's largest passenger lifts" },
  { name: "Government of Goa", note: "Public-sector project delivery" },
  { name: "Ashray Developers", note: "Premium villa builders" },
  { name: "Taj", note: "Luxury hospitality" },
  { name: "Vicco", note: "" },
  { name: "MR.DIY", note: "" },
  { name: "DoubleTree by Hilton", note: "" },
  { name: "Vedanta", note: "" },
  { name: "Concrete Builders", note: "" },
  { name: "Unichem", note: "" },
  { name: "Hero", note: "" },
  { name: "Adwalpalkar", note: "" },
  { name: "Aldeia de Goa", note: "" },
  { name: "B&F", note: "" },
  { name: "Bharatgas", note: "" },
  { name: "Bina Punjani", note: "" },
  { name: "CDM", note: "" },
  { name: "ESG", note: "" },
  { name: "Jubilant Foodworks", note: "" },
  { name: "South Realty", note: "" },
];

export const audiences = {
  eyebrow: "Who Eleva works with",
  title: "Different projects ask different questions.",
  intro:
    "A villa owner, developer, commercial operator, and institutional buyer do not evaluate the same way. Eleva approaches each with the planning questions that matter to that type of project.",
  items: [
    {
      title: "Private homes and villas",
      body: "Home elevators for new villas and retrofits where comfort, compact planning, and clean integration all matter.",
    },
    {
      title: "Builders and developers",
      body: "Lift and parking planning that supports approvals, sellable layouts, and long-term operability without avoidable redesign.",
    },
    {
      title: "Commercial projects",
      body: "Passenger and goods movement planned around user flow, service access, and dependable daily operation.",
    },
    {
      title: "Government and institutions",
      body: "Structured solutions for public-use environments where clarity, accountability, and service continuity matter.",
    },
  ],
};

export const projects = {
  eyebrow: "Selected projects",
  title: "A few examples of where planning mattered.",
  intro:
    "These are not gallery pieces. Each assignment started with a practical constraint such as limited shaft space, insufficient parking from a ramp layout, or the need for a maintainable lift package.",
  items: [
    {
      location: "South Goa",
      category: "Commercial passenger lift installation",
      title: "Commercial passenger lift package",
      body: "The building needed a passenger lift package suited to daily user traffic, but the selection also had to stay serviceable over the long term.",
    },
    {
      location: "Panaji, Goa",
      category: "Elevator Modernization case study",
      title: "Commercial elevator modernization in Panaji",
      body: "The building had a 12-year-old commercial lift from a multinational elevator brand with manual swing doors, ageing controls, rising service costs, and a growing risk of full replacement.",
    },
    {
      location: "Panaji, Goa",
      category: "Puzzle parking system for constrained plot",
      title: "Puzzle parking for a constrained mixed-use plot",
      body: "The site needed more parking than a ramp-based layout could deliver, but circulation still had to work cleanly for mixed-use users and vehicles.",
    },
  ],
};

export const contactOptions = {
  eyebrow: "Direct contact options",
  title: "Use the quickest route for the current stage.",
  intro:
    "Call if the requirement is urgent, WhatsApp if a quick exchange will help, or email if you want to share drawings, notes, or a more detailed brief.",
  items: [
    {
      label: "Call Eleva",
      value: "1800 121 7765",
      href: "tel:18001217765",
      detail: "Speak with the team directly",
    },
    {
      label: "WhatsApp Eleva",
      value: "Quick exchange",
      href: "https://wa.me/918007267765",
      detail: "For drawings, layout notes, or first questions",
    },
    {
      label: "Email project details",
      value: "care@eleva.in",
      href: "mailto:care@eleva.in",
      detail: "Share a more detailed brief",
    },
  ],
  note: "If you are still early in planning, a short call or brief message is enough. You do not need a full drawing set to start.",
};

export const helpfulPaths = {
  title: "Start with the closest requirement.",
  intro:
    "If you are still narrowing the requirement, use one of these pages to move into the most relevant product or service discussion.",
  items: [
    "Home elevator planning",
    "Puzzle parking systems",
    "Service and AMC support",
  ],
};

export const testimonials = {
  eyebrow: "What our clients say",
  title: "The real review starts after the installation.",
  intro:
    "These are from clients who've worked with us through installation, handover, and years of ongoing maintenance.",
  ratingLabel: "5-star rated.",
  ratingNote: "Not launch-day impressions. Years of service, reviewed.",
  items: [
    {
      quote:
        "I am happy about the services rendered. During any emergency, at a call they attend immediately. The team is very good, courteous and polite. It has been nearly eight years since the maintenance services started. Very good. Keep it up.",
      name: "Mr Rajendra",
      role: "AMC client — 8 years",
    },
    {
      quote:
        "We have been their customers for over 4 years. Team Eleva is quick and professional.",
      name: "Miss Cheryl",
      role: "Elevator client — 4+ years",
    },
    {
      quote:
        "They keep customers in the loop and attend complaints very promptly and efficiently.",
      name: "Mr Prabhu",
      role: "AMC client, Goa",
    },
  ],
};

export const insights = {
  eyebrow: "Planning insights",
  title: "Useful reading before specifications are finalized.",
  intro:
    "These articles are meant to help owners, developers, and building teams ask better questions before lift or parking decisions are locked in.",
  items: [
    {
      category: "Parking Systems",
      tag: "Constrained-plot parking planning",
      title: "Parking planning for constrained urban plots",
      body: "Shows how to review parking density, circulation, and system fit on a tight urban plot before locking the layout.",
    },
    {
      category: "Modernization",
      tag: "Modernization planning insight",
      title: "What elevator audits sometimes uncover before modernization",
      body: "A look at the hidden installation, alignment, and wear issues that can sit underneath squeaks, jerks, and repeated lift complaints.",
    },
    {
      category: "Elevator Planning",
      tag: "Retrofit elevator planning",
      title: "Elevator considerations for retrofit buildings",
      body: "Explains how retrofit elevator decisions change when the building is already occupied or largely complete.",
    },
  ],
};

export const enquiryTypes = [
  "Home elevator",
  "Passenger elevator",
  "Goods elevator",
  "Custom elevator solution",
  "Parking system",
  "Modernization / Lift upgrade",
  "Service / AMC",
  "Tenders",
  "Consultancy / Audit",
  "Other",
];

export const footer = {
  blurb: "Built for projects where standard solutions are not enough.",
  description:
    "Elevators, automated parking systems, and long-term service support shaped around site conditions, usage, and engineering practicality.",
  company: "Eleva Elevators & Escalators Pvt. Ltd.",
  phone: "1800 121 7765",
  email: "care@eleva.in",
  explore: [
    "Projects",
    "Government Tenders",
    "Safety",
    "Investors",
    "Careers",
    "Blog",
    "FAQ",
  ],
};
