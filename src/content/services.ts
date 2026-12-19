export type ServiceIconName =
  | "code"
  | "layers"
  | "mobile"
  | "spark"
  | "search"
  | "megaphone"
  | "layout"
  | "frame";

export type Service = {
  slug: string;
  name: string;
  /** Shorter label for compact tiles. */
  shortName: string;
  icon: ServiceIconName;
  /** One line for tiles and lists. */
  summary: string;
  /** Opening paragraph on the detail page. */
  intro: string;
  problems: string[];
  deliverables: string[];
  approach: { title: string; text: string }[];
  /** Completes "Let's talk about your …" */
  ctaNoun: string;
  /** Optional honest caveat shown on the detail page. */
  note?: string;
  metaDescription: string;
};

export const services: Service[] = [
  {
    slug: "web-development",
    ctaNoun: "website",
    name: "Web Development",
    shortName: "Web Development",
    icon: "code",
    summary: "Websites and web applications built to load fast and last.",
    intro:
      "Company websites, web applications and customer portals that load quickly, work on every screen and stay easy to update long after launch.",
    problems: [
      "Your website looks dated, loads slowly or falls apart on a phone.",
      "Changing a single page means waiting on a developer.",
      "Visitors arrive but leave without understanding what you do or how to start.",
    ],
    deliverables: [
      "Company and marketing websites",
      "Web applications, dashboards and customer portals",
      "Content management your team can use without help",
      "Responsive, accessible front-end engineering",
      "Performance and technical SEO built in from the start",
      "Deployment, hosting setup and handover documentation",
    ],
    approach: [
      { title: "Content and structure", text: "We map what visitors need to find and in what order before anything is designed." },
      { title: "Design system", text: "Type, colour, spacing and components defined once, so every page stays consistent." },
      { title: "Build in releases", text: "Working previews you can click through and comment on as the site takes shape." },
      { title: "Launch properly", text: "Redirects, metadata, analytics and monitoring checked before the switch, not after." },
    ],
    metaDescription:
      "Web development by Solswall: fast, accessible company websites, web applications and portals that your team can keep current.",
  },
  {
    slug: "software-development",
    ctaNoun: "software",
    name: "Software Development",
    shortName: "Software Development",
    icon: "layers",
    summary: "Custom software shaped around how your business really works.",
    intro:
      "Internal tools, platforms and integrations designed around your actual workflow, not a template your team has to work around.",
    problems: [
      "A critical process is held together by spreadsheets, email threads and memory.",
      "Off-the-shelf tools almost fit, so your team keeps building workarounds.",
      "Systems don't talk to each other, so the same data gets typed in twice.",
    ],
    deliverables: [
      "Internal tools and admin systems",
      "SaaS platforms and digital products",
      "APIs and third-party integrations",
      "Role-based access, permissions and audit trails",
      "Data migration from existing tools",
      "Documented, maintainable source code",
    ],
    approach: [
      { title: "Map the workflow", text: "We follow the real process step by step, including the exceptions people rarely mention." },
      { title: "Smallest useful release", text: "We agree the first version that removes the most friction, and what waits for later." },
      { title: "Iterate with demos", text: "Short cycles, each ending with working software you can try." },
      { title: "Release and extend", text: "Go live, watch real usage, then improve based on evidence." },
    ],
    metaDescription:
      "Custom software development by Solswall: internal tools, platforms, APIs and integrations built around your real workflow.",
  },
  {
    slug: "mobile-app-development",
    ctaNoun: "app",
    name: "Mobile App Development",
    shortName: "Mobile Apps",
    icon: "mobile",
    summary: "iOS and Android apps, from first prototype to store release.",
    intro:
      "Mobile applications for iOS and Android, designed around the few things people need to do quickly, and connected to the systems your business already runs.",
    problems: [
      "Customers or staff need to do something on the move that your website handles badly.",
      "You have an app idea but no clear route from concept to the app stores.",
      "An existing app is unstable, slow or painful to update.",
    ],
    deliverables: [
      "App UX, interface design and interactive prototypes",
      "iOS and Android applications",
      "Back-end services and APIs to support the app",
      "Authentication, notifications and offline behaviour where needed",
      "App Store and Google Play submission support",
      "Post-launch updates and maintenance",
    ],
    approach: [
      { title: "Core journeys", text: "We define the handful of tasks the app must make effortless." },
      { title: "Prototype first", text: "A clickable prototype tested on real devices before development starts." },
      { title: "Build and beta", text: "Development in sprints with test builds you can install and try." },
      { title: "Release and iterate", text: "Store submission, monitoring and updates driven by how people use it." },
    ],
    metaDescription:
      "Mobile app development by Solswall: iOS and Android applications from prototype to app store release.",
  },
  {
    slug: "ai-machine-learning",
    ctaNoun: "AI project",
    name: "AI & Machine Learning",
    shortName: "AI / ML",
    icon: "spark",
    summary: "Practical AI, built into the work your team already does.",
    intro:
      "We help businesses apply AI where it earns its place: taking repetitive work off people's desks, making knowledge easier to find and adding genuinely useful intelligence to products.",
    problems: [
      "Your team spends hours reading, sorting or re-typing information by hand.",
      "Useful knowledge is buried in documents nobody can search properly.",
      "You want AI in your product but aren't sure where it would genuinely help.",
    ],
    deliverables: [
      "Use-case discovery and feasibility assessment",
      "Assistants and search over your own documents and data",
      "Document processing, extraction and classification",
      "Integration with AI model providers",
      "Evaluation, guardrails and cost controls",
      "Automation around AI outputs, with human review where it matters",
    ],
    approach: [
      { title: "Find the real use case", text: "We start with a task worth improving, not with a model looking for a problem." },
      { title: "Prototype on real data", text: "A small working version tested against your own examples." },
      { title: "Measure quality", text: "We check accuracy, failure cases and cost before anything goes live." },
      { title: "Integrate and monitor", text: "Built into your tools, with oversight and a way to correct mistakes." },
    ],
    note: "AI output can be wrong. We design every AI feature with review steps and fallbacks suited to the risk involved.",
    metaDescription:
      "AI and machine learning services by Solswall: practical assistants, document processing and AI features integrated into real workflows.",
  },
  {
    slug: "seo-aeo-geo",
    ctaNoun: "search visibility",
    name: "SEO, AEO & GEO",
    shortName: "SEO / AEO / GEO",
    icon: "search",
    summary: "Visibility in search engines, answer engines and AI assistants.",
    intro:
      "Search engine, answer engine and generative engine optimisation: making your site easy for search engines and AI assistants to crawl, understand and cite.",
    problems: [
      "Your services are strong but your site barely appears in search.",
      "AI assistants and answer boxes describe your competitors, not you.",
      "Technical problems quietly stop important pages from being indexed.",
    ],
    deliverables: [
      "Technical SEO audit and fixes",
      "Site structure and internal linking",
      "Content shaped around the questions people actually ask",
      "Structured data (schema markup)",
      "Readiness for answer engines and AI search",
      "Plain-language reporting",
    ],
    approach: [
      { title: "Audit", text: "Crawlability, indexing, speed, structure and content, checked page by page." },
      { title: "Prioritise", text: "Fixes ranked by likely impact and effort, so the important work happens first." },
      { title: "Implement", text: "We make the changes ourselves or alongside your team." },
      { title: "Measure", text: "We track what changed and report it without inflating the numbers." },
    ],
    note: "Nobody can honestly guarantee rankings or AI citations. We remove the obstacles and make your content the clearest answer available.",
    metaDescription:
      "SEO, AEO and GEO by Solswall: technical SEO, structured data and content that search engines and AI assistants can understand and cite.",
  },
  {
    slug: "digital-marketing",
    ctaNoun: "marketing",
    name: "Digital Marketing",
    shortName: "Digital Marketing",
    icon: "megaphone",
    summary: "Campaigns planned around measurable goals, not vanity metrics.",
    intro:
      "Digital marketing that starts with a clear goal: reaching the right people, sending them somewhere worth landing, and measuring what actually brings in business.",
    problems: [
      "Ad spend isn't clearly linked to enquiries or sales.",
      "Social channels are busy but aren't building anything.",
      "Nobody can say with confidence which channel drives results.",
    ],
    deliverables: [
      "Marketing strategy and channel planning",
      "Paid search and paid social campaigns",
      "Social media content",
      "Landing pages built for conversion",
      "Analytics and conversion tracking",
      "Regular performance reporting",
    ],
    approach: [
      { title: "Goals and audience", text: "We agree what success means and who we need to reach." },
      { title: "Channel plan", text: "Budget placed where your audience is, not spread thin across every platform." },
      { title: "Launch and test", text: "Campaigns go live with tracking in place and variations to learn from." },
      { title: "Report and refine", text: "Clear reporting and steady adjustments based on what performs." },
    ],
    metaDescription:
      "Digital marketing by Solswall: campaign strategy, paid search and social, landing pages and conversion tracking tied to measurable goals.",
  },
  {
    slug: "ui-ux-design",
    ctaNoun: "product design",
    name: "UI/UX Design",
    shortName: "UI/UX Design",
    icon: "layout",
    summary: "Interfaces that are clear first and memorable second.",
    intro:
      "Research, interface design and design systems for websites, apps and software, so products are easy to understand and straightforward to build.",
    problems: [
      "Users get lost or give up halfway through a task.",
      "Every screen looks slightly different from the last.",
      "Developers are left guessing at design decisions.",
    ],
    deliverables: [
      "User flows and information architecture",
      "Wireframes and interactive prototypes",
      "Visual interface design",
      "Design systems and component libraries",
      "Usability reviews of existing products",
      "Developer-ready handoff",
    ],
    approach: [
      { title: "Understand", text: "Who uses the product, what they're trying to do and where they get stuck." },
      { title: "Structure", text: "Flows and layouts settled in low fidelity, where changes are cheap." },
      { title: "Design and prototype", text: "High-fidelity screens and prototypes you can click through and test." },
      { title: "Handoff", text: "Documented components and close support while the product is built." },
    ],
    metaDescription:
      "UI/UX design by Solswall: user flows, prototypes, interface design and design systems for websites, apps and software.",
  },
  {
    slug: "photo-video-editing",
    ctaNoun: "visual content",
    name: "Photo & Video Editing",
    shortName: "Photo & Video Editing",
    icon: "frame",
    summary: "Imagery and video, consistent across every channel.",
    intro:
      "Professional photo retouching and video editing that keeps your brand consistent across your website, social channels and campaigns.",
    problems: [
      "Product and brand photography looks inconsistent from one image to the next.",
      "Raw footage sits unused because nobody has time to edit it.",
      "Images are too heavy for the web and slow your site down.",
    ],
    deliverables: [
      "Photo retouching and colour correction",
      "Background removal and consistent product sets",
      "Brand and promotional video editing",
      "Social cuts in every aspect ratio",
      "Captions, titles and sound clean-up",
      "Web-optimised exports",
    ],
    approach: [
      { title: "Brief and references", text: "We agree the look, the formats and where the assets will be used." },
      { title: "Sample edit", text: "A few pieces edited first to lock the style before the full set." },
      { title: "Full edit", text: "The remaining work, edited consistently to the agreed style." },
      { title: "Review and deliver", text: "Revisions, then delivery in every size and format you need." },
    ],
    metaDescription:
      "Photo and video editing by Solswall: retouching, colour correction, product image sets and brand video editing for web and social.",
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
