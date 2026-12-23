export type ProductStatus = "live" | "development-preview";

export type Product = {
  id: string;
  name: string;
  category: string;
  /** Official destination. A path starting with "/" is an overview page on dcw.co.in. */
  href: string;
  status: ProductStatus;
  statusLabel: string;
  summary: string;
  ctaLabel: string;
  relationshipLabel?: string;
  detailsHref?: string;
  highlights?: readonly string[];
};

export const products: readonly Product[] = [
  {
    id: "fastque",
    name: "FastQue",
    category: "Salon and barbershop platform",
    href: "https://fastque.com",
    status: "live",
    statusLabel: "Live product",
    summary:
      "A platform for discovering salons, booking services, managing queues, and running shop operations.",
    ctaLabel: "Visit FastQue",
  },
  {
    id: "irish",
    name: "IRISH",
    category: "AI project-execution platform",
    href: "https://irish.dcw.co.in",
    status: "development-preview",
    statusLabel: "Development preview",
    summary:
      "Local-first AI that plans and carries out software work, shows evidence for each step, and waits for the owner's approval. Try the public read-only demo.",
    ctaLabel: "Explore IRISH",
  },
  {
    id: "lam360",
    name: "LAM360",
    category: "Privacy-first remote monitoring platform",
    href: "/products/lam360",
    status: "development-preview",
    statusLabel: "In development",
    summary:
      "Turns supported phones into a visible camera and a live viewer. Monitoring only starts when the owner starts it.",
    ctaLabel: "Explore LAM360",
    relationshipLabel: "DCW product · In development",
  },
  {
    id: "ashengrid",
    name: "ASHENGRID: SURVIVAL",
    category: "Portrait survival shooter",
    href: "/products/ashengrid",
    status: "development-preview",
    statusLabel: "In development",
    summary:
      "An original one-handed 3D survival shooter by DCW Games: fast combat, relay missions and a shelter worth rebuilding.",
    ctaLabel: "Explore ASHENGRID",
    relationshipLabel: "DCW Games · In development",
  },
  {
    id: "swarnanjali-jewels",
    name: "Swarnanjali Jewels",
    category: "Luxury jewellery e-commerce platform",
    href: "https://swarnanjalijewels.in",
    status: "live",
    statusLabel: "Live commerce site",
    summary:
      "A complete jewellery store online: bridal, diamond, gold and silver collections, customer accounts, checkout and the KISNA catalogue.",
    ctaLabel: "Visit Swarnanjali Jewels",
    relationshipLabel: "Designed & developed by DCW Technology",
    detailsHref: "/products/swarnanjali-jewels",
    highlights: [
      "Full e-commerce shopping experience",
      "Product catalogue, collections, search and discovery",
      "Customer account, wishlist, cart and checkout flows",
      "KISNA authorized dealer catalogue integration",
      "Responsive, SEO-ready luxury storefront",
    ],
  },
];

export type DcwCapability = {
  title: string;
  body: string;
  /** A real build that demonstrates this capability. */
  proof: { label: string; href: string };
};

export const dcwCapabilities: readonly DcwCapability[] = [
  {
    title: "Web platforms",
    body: "Websites and operational platforms that load quickly, work with a keyboard or screen reader, and can be found in search.",
    proof: { label: "FastQue", href: "https://fastque.com" },
  },
  {
    title: "Online stores",
    body: "Catalogue, search, customer accounts, wishlist, cart and checkout, joined to the way the shop already sells.",
    proof: { label: "Swarnanjali Jewels", href: "/products/swarnanjali-jewels" },
  },
  {
    title: "Mobile apps",
    body: "Android and iOS products designed for a phone from the first sketch, not desktop screens squeezed down.",
    proof: { label: "LAM360", href: "/products/lam360" },
  },
  {
    title: "AI workflows",
    body: "AI that does a defined job, shows evidence for what it did, and stops for a person where judgement matters.",
    proof: { label: "IRISH", href: "https://irish.dcw.co.in" },
  },
  {
    title: "Business automation",
    body: "Bookings, queues and other repeated daily work handled by software, with approvals and exceptions kept in view.",
    proof: { label: "FastQue", href: "https://fastque.com" },
  },
  {
    title: "Games",
    body: "Original games by DCW Games, from the world and story to the combat loop and the builds.",
    proof: { label: "ASHENGRID: SURVIVAL", href: "/products/ashengrid" },
  },
];

export const dcwPrinciples = [
  {
    title: "The owner stays in control",
    body: "High-risk actions wait for a clear yes. Describing what you want is never treated as permission to do it.",
  },
  {
    title: "Evidence before claims",
    body: "Work is done when a test, a report or a visible result shows it, not when someone, or some model, says so.",
  },
  {
    title: "Nothing you cannot replace",
    body: "Hosting, AI models and vendors can be swapped, so a product survives when a supplier changes.",
  },
  {
    title: "Automate the repeatable part",
    body: "Software takes the routine path and stops at the risky step, where a person decides.",
  },
  {
    title: "Practical over impressive",
    body: "Built for real customers and the people running the business, and judged by whether the work gets easier.",
  },
  {
    title: "Secure by design",
    body: "Access is limited, can be withdrawn, and private controls are kept apart from public websites.",
  },
  {
    title: "Yours for the long term",
    body: "Source, data and operating knowledge stay understandable and in the owner's hands.",
  },
] as const;
