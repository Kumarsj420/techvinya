/**
 * What Tech Vinya is, in data: the industries it has expertise in (their pages keep the old
 * /services/{slug} addresses, which search engines already know), the five parts of the
 * platform, and how a business gets from a description to a running business.
 *
 * Keep every claim true to what the platform does. No prices anywhere, no invented customers,
 * numbers or reviews.
 */

export type IconName =
  | "compass"
  | "pulse"
  | "shield"
  | "spark"
  | "code"
  | "phone"
  | "cloud"
  | "design"
  | "chart"
  | "plug"
  | "inbox"
  | "book"
  | "bag";

export type Service = {
  slug: string;
  name: string;
  short: string;
  icon: IconName;
  tagline: string;
  intro: string;
  /** What businesses in this industry tell us they struggle with. */
  problems: string[];
  /** What Tech Vinya does for them. */
  features: { title: string; body: string }[];
  /** Short labels for what's part of it. */
  included: string[];
  faqs: { q: string; a: string }[];
  /**
   * Where the industry stands (owner, 2026-12-25): travel is open in the beta, education is next,
   * the rest later. Hidden pages stay reachable at their address but leave menus and lists. Left
   * out for Vinya AI, which is the AI in every industry, not an industry.
   */
  status?: "open" | "next" | "later" | "hidden";
};

export const services: Service[] = [
  {
    slug: "travel",
    status: "open",
    name: "Travel businesses",
    short:
      "Build, run and grow your travel business with AI: a website that sells your trips, and the back office that runs them, from enquiry to voucher.",
    icon: "compass",
    tagline: "Build, run and grow your travel business with AI",
    intro:
      "Tech Vinya is the AI business operating system for travel businesses: agencies, tour operators and the people who sell trips. Describe your agency in plain words and Vinya AI writes your website with packages, day-by-day itineraries and photos. Behind it sits the back office your team runs every day, from the first enquiry to the voucher, and the campaigns that bring the next booking in.",
    problems: [
      "A website that looked good at launch and hasn't changed since",
      "Enquiries scattered across messaging apps, email and phone, and some never answered",
      "Quotes rebuilt by hand in spreadsheets, with taxes and margins worked out each time",
      "Bookings, travellers' documents and supplier confirmations kept in too many places",
    ],
    features: [
      {
        title: "Your website, written by Vinya AI",
        body: "Pages, packages with day-by-day itineraries, photos, reviews, a blog and your policies, written from your description and changed whenever you ask in the chat.",
      },
      {
        title: "Every enquiry in one inbox",
        body: "Website forms and campaign pages land as leads, one per person, with where they came from and who's following up.",
      },
      {
        title: "Quotes from your itineraries",
        body: "Turn an itinerary into a quote with your costs, margin and taxes worked out for you, and share it on a page in your website's style.",
      },
      {
        title: "Bookings, travellers and documents",
        body: "A booking from the accepted quote, with who's travelling, their documents kept private, and follow-ups for your team.",
      },
      {
        title: "Suppliers and vouchers",
        body: "Hotels, cabs and guides on each booking, with confirmations, what you owe them and vouchers your travellers can open.",
      },
      {
        title: "Campaigns that count",
        body: "Landing pages for an offer or an ad, with every enquiry and booking traced back to the campaign that brought it.",
      },
    ],
    included: [
      "Packages and itineraries",
      "Enquiry form with WhatsApp",
      "Leads and follow-ups",
      "Quotes with taxes worked out",
      "Bookings and travellers",
      "Suppliers and vouchers",
      "Invoices",
      "Campaign pages",
      "Blog and reviews",
      "Site search",
      "Your own domain",
    ],
    faqs: [
      {
        q: "Do I need to know anything about building websites?",
        a: "No. You describe your business the way you'd tell a new colleague, and Vinya AI builds the site. You change it by asking in the chat or by clicking on what you want to change.",
      },
      {
        q: "Can I keep my own domain?",
        a: "Yes. Connect the domain you already own and your website is served there.",
      },
      {
        q: "Does the AI set my trip prices?",
        a: "Never. Vinya AI can show example prices on sample trips while you build, so the site looks complete. Real prices are always the ones you type, and nothing goes live until you've checked it.",
      },
    ],
  },
  {
    slug: "medical",
    status: "later",
    name: "Health practices",
    short:
      "Build, run and grow your practice with AI: a website and daily tools for clinics, therapists, diagnostic centres and wellness studios.",
    icon: "pulse",
    tagline: "Build, run and grow your practice with AI that knows healthcare",
    intro:
      "Tech Vinya is the AI business operating system for health practices: clinics, therapists, diagnostic centres and wellness studios. Vinya AI writes a website for your practice, and the same workspace holds the daily tools your front desk needs. Apply for early access and tell us how your practice works.",
    problems: [
      "A website that doesn't say clearly what you treat, who you are and how to book",
      "Appointment requests arriving by phone, messaging apps and walk-in, with no single list",
      "Class and session timetables that are out of date the moment they're printed",
      "No time to keep the website, reviews and listings current",
    ],
    features: [
      {
        title: "A website written for your practice",
        body: "Your services, your team, your timings and how to reach you, written by Vinya AI and kept current by asking in the chat.",
      },
      {
        title: "Requests in one place",
        body: "Enquiries and requests from your website in one inbox, with who's following up on each.",
      },
      {
        title: "Timetables and lists you keep adding to",
        body: "Classes, sessions and services as lists your website shows and your team updates in one place.",
      },
      {
        title: "Shaped by the practices in the beta",
        body: "Practices in the beta tell us what their day looks like, and the tools are built around it.",
      },
    ],
    included: [
      "Practice website",
      "Services and team pages",
      "Timetables and lists",
      "Enquiry inbox",
      "Your own domain",
    ],
    faqs: [
      {
        q: "When can my practice start?",
        a: "Later in 2027: travel opens first on 1 January and education is next. Apply now and we'll tell you when health opens; your answers help us build it.",
      },
      {
        q: "Will it handle patient records?",
        a: "Not at first. Sensitive health records need protections we'll build and explain before we offer them. Tell us what you need when you register.",
      },
    ],
  },
  {
    slug: "education",
    status: "next",
    name: "Schools and educators",
    short:
      "Build, run and grow your institute with AI: a website and admissions inbox for schools, coaching centres, tutors and training institutes.",
    icon: "book",
    tagline: "Build, run and grow your institute with AI that knows education",
    intro:
      "Tech Vinya is the AI business operating system for education: schools, coaching centres, tutors, training institutes and online educators. Vinya AI writes a website that shows your courses, faculty and results clearly, and the same workspace gathers every admission enquiry so none are missed.",
    problems: [
      "A website that doesn't show courses, batches and fees clearly enough for parents and students",
      "Admission enquiries arriving by phone, messaging apps and walk-in, with no single list",
      "Timetables, batches and results that are out of date the moment they're shared",
      "No time to keep the website current during admission season",
    ],
    features: [
      {
        title: "A website written for your institute",
        body: "Your courses, batches, faculty, facilities and how to apply, written by Vinya AI and kept current by asking in the chat.",
      },
      {
        title: "Every admission enquiry in one inbox",
        body: "Enquiries from your website and campaign pages land in one inbox, with where they came from and who's following up.",
      },
      {
        title: "Courses and timetables you keep adding to",
        body: "Courses, batches and timetables as lists your website shows and your team updates in one place.",
      },
      {
        title: "Shaped by the educators in the beta",
        body: "Institutes in the beta tell us how admissions and classes run, and the tools are built around it.",
      },
    ],
    included: [
      "Institute website",
      "Courses and batches",
      "Timetables and lists",
      "Admission enquiry inbox",
      "Campaign pages",
      "Your own domain",
    ],
    faqs: [
      {
        q: "When can my institute start?",
        a: "Education is the next industry after travel, which opens on 1 January 2027. Apply now and we'll tell you when it opens; the roadmap shows the month.",
      },
      {
        q: "Will it handle fees and student records?",
        a: "Not at first. Tell us what you need when you register: what institutes in the beta ask for is what gets built next.",
      },
    ],
  },
  {
    slug: "ecommerce",
    status: "later",
    name: "Online stores",
    short:
      "Build, run and grow your online store with AI: a store website that shows off your products, with every customer enquiry in one place.",
    icon: "bag",
    tagline:
      "Build, run and grow your online store with AI that knows how products sell",
    intro:
      "Tech Vinya is the AI business operating system for e-commerce: brands, makers and shops selling online. Vinya AI writes a website that presents your products and your story, and the same workspace gathers every customer question so you can answer fast and sell more.",
    problems: [
      "A store that looks like every other template, with product pages nobody finishes reading",
      "Customer questions scattered across social media, messaging apps and email",
      "No time to write product descriptions, collections and policies",
      "Not knowing which campaign actually brought the customers in",
    ],
    features: [
      {
        title: "A store written for your brand",
        body: "Your products, collections, story and policies, written by Vinya AI and changed whenever you ask in the chat.",
      },
      {
        title: "Your catalogue, organised",
        body: "Products and collections as lists your website shows and you keep adding to, with search across them.",
      },
      {
        title: "Every customer question in one inbox",
        body: "Enquiries from your website, WhatsApp button and campaign pages in one place, with who's replying.",
      },
      {
        title: "Shaped by the stores in the beta",
        body: "Stores in the beta tell us how they sell, and the tools are built around it.",
      },
    ],
    included: [
      "Store website",
      "Products and collections",
      "Search across your catalogue",
      "Enquiry inbox with WhatsApp",
      "Campaign pages",
      "Your own domain",
    ],
    faqs: [
      {
        q: "When can my store start?",
        a: "Later in 2027: travel opens first on 1 January and education is next. Apply now and we'll tell you when online stores open.",
      },
      {
        q: "Will it take payments and orders?",
        a: "Tell us how you sell today when you register. Online checkout needs protections we'll build and explain before we offer it, and stores in the beta decide what comes first.",
      },
    ],
  },
  {
    slug: "cybersecurity",
    status: "hidden",
    name: "Security firms",
    short:
      "Build, run and grow your security firm with AI: a website buyers trust, and every enquiry tracked from first message to signed engagement.",
    icon: "shield",
    tagline:
      "Build, run and grow your security firm with AI that speaks your buyers' language",
    intro:
      "Tech Vinya is the AI business operating system for cybersecurity consultancies and service providers. A website that explains what you do in words buyers trust, written by Vinya AI, with every enquiry tracked from first message to signed engagement.",
    problems: [
      "Service pages that are either too technical or too vague for the people who buy",
      "Enquiries from forms, events and referrals that aren't tracked anywhere",
      "Proof of expertise (talks, write-ups, certifications) scattered across the web",
      "No time to keep the website current while delivering engagements",
    ],
    features: [
      {
        title: "A website buyers understand",
        body: "Your services, your approach and your credentials, written by Vinya AI in plain words, and changed by asking.",
      },
      {
        title: "Every enquiry tracked",
        body: "Website and campaign enquiries in one inbox, with where they came from and who's following up.",
      },
      {
        title: "Your expertise, organised",
        body: "Write-ups, talks and certifications as lists your website shows and you keep adding to.",
      },
      {
        title: "Shaped by the firms in the beta",
        body: "Firms in the beta tell us how they win and run engagements, and the tools are built around it.",
      },
    ],
    included: [
      "Firm website",
      "Service pages",
      "Write-ups and talks",
      "Enquiry inbox",
      "Your own domain",
    ],
    faqs: [
      {
        q: "When can my firm start?",
        a: "Not for now. Security firms aren't on the current roadmap. Apply anyway and tell us about your firm: requests help decide which industries come next.",
      },
      {
        q: "How is my data kept apart from other businesses?",
        a: "Every business's data is kept separate in the database itself, not just in the app's code, and every request is checked against who's asking.",
      },
    ],
  },
  {
    slug: "ai-chatbots",
    name: "Vinya AI",
    short:
      "The AI partner behind Tech Vinya: it builds your website in Vinya AI Studio, sets up Vinya Dashboard, and changes both whenever you ask.",
    icon: "spark",
    tagline:
      "Meet Vinya AI: the AI partner that builds, runs and grows your business",
    intro:
      "Vinya AI is the AI at the heart of Tech Vinya, the AI business operating system. It learns each industry before that industry opens, starting with travel, so it knows what a business like yours needs. Tell it about your business in plain words, and it plans your website, writes it, finds photos and fills in examples so you see the whole thing, with Vinya Dashboard behind it, where your team runs and grows the business. Then keep talking to it to change anything.",
    problems: [
      "Website builders that hand you a blank template and leave the writing to you",
      "Agencies that take weeks for every small change",
      "Generic AI that doesn't know how your industry works",
      "Websites that stop at launch while the business keeps moving",
      "A website builder, a CRM, spreadsheets and chat apps that never talk to each other",
    ],
    features: [
      {
        title: "Builds from a conversation",
        body: "Describe your business once. Vinya AI plans your pages, writes them, picks photos and adds examples, and you watch it happen.",
      },
      {
        title: "Changes whatever you ask",
        body: "New pages, sections, colours, fonts, spacing: ask in your own words and see it change. Undo is always one click away.",
      },
      {
        title: "Knows your industry",
        body: "It learns each industry before it opens, starting with travel: it knows a trip needs its itinerary, dates and prices. Education comes next.",
      },
      {
        title: "Remembers your business",
        body: "Your chats are saved, so Vinya AI picks up where you left off and knows what you've already decided.",
      },
      {
        title: "Shows examples, never makes things up",
        body: "Sample trips, reviews and enquiries are clearly marked, never go live, and wait for you to replace them with your own.",
      },
      {
        title: "You stay in charge",
        body: "Nothing is published until you say so. Vinya AI never sets your prices, and a harmful request is refused.",
      },
    ],
    included: [
      "Website from a description",
      "Changes by chat",
      "Edit by clicking",
      "Saved chats",
      "Marked sample content",
      "Free photo library",
      "One-click undo",
    ],
    faqs: [
      {
        q: "Is Vinya AI a chatbot for my website's visitors?",
        a: "Not at first. Vinya AI is the assistant that builds and changes your website with you, and answers your questions in Vinya Dashboard. Tell us when you apply if you'd like a visitor chat too.",
      },
      {
        q: "Will the AI publish things without me?",
        a: "No. Vinya AI drafts and changes; you check and publish. Anything it writes as an example is marked and never goes live.",
      },
      {
        q: "Which languages can I use?",
        a: "Write to it in English today. Tell us which other languages your customers use when you register.",
      },
    ],
  },
];

/** The industries shown in menus and lists, in roadmap order: open, next, later. */
const order = { open: 0, next: 1, later: 2 } as const;
export const industries = services
  .filter(
    (s): s is Service & { status: keyof typeof order } =>
      s.status !== undefined && s.status !== "hidden",
  )
  .sort((a, b) => order[a.status] - order[b.status]);

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

/** The five parts of the platform, as the home page and industry pages describe them. */
export const pillars: {
  id: string;
  icon: IconName;
  name: string;
  title: string;
  body: string;
  points: string[];
}[] = [
  {
    id: "studio",
    icon: "design",
    name: "Vinya AI Studio",
    title: "Build your online presence by talking",
    body: "Describe your business and Vinya AI writes your website: pages, photos, packages and examples. Keep changing it by chat, or click anything to edit it yourself.",
    points: [
      "A full website from one description",
      "Changes by chat, with one-click undo",
      "Click any text, photo or section to edit",
      "Publish when you're ready, on your own domain",
    ],
  },
  {
    id: "care",
    icon: "shield",
    name: "Care",
    title: "Everything kept healthy",
    body: "Hosting, security and speed are taken care of, so your website and workspace keep working while you run the business.",
    points: [
      "Hosting and secure connections included",
      "Fast pages that search engines can read",
      "Accessible to every visitor",
      "Each business's data kept apart",
    ],
  },
  {
    id: "operate",
    icon: "inbox",
    name: "Operate",
    title: "Run the daily work in one place",
    body: "Enquiries, follow-ups, quotes and bookings in Vinya Dashboard, next to your website: your business's operations, built for how your industry works.",
    points: [
      "Every enquiry in one inbox",
      "Follow-ups for each person on your team",
      "Tools built for your industry",
      "Your team with their own access",
    ],
  },
  {
    id: "grow",
    icon: "chart",
    name: "Grow",
    title: "Grow with what works",
    body: "Campaign pages, a blog and reviews bring people to you, and you see which ones turn into enquiries and bookings.",
    points: [
      "Campaign pages for every offer",
      "Each enquiry traced to its source",
      "Blog and reviews on your website",
      "Search engine basics done for you",
    ],
  },
  {
    id: "connect",
    icon: "plug",
    name: "Connect",
    title: "The apps that grow your business",
    body: "Connect Vinya Dashboard to the apps your business relies on: Google Ads, Meta Ads, WhatsApp, Google Analytics, Google Search Console and more.",
    points: [
      "Ads: Google Ads and Meta Ads",
      "Google Analytics and Search Console",
      "WhatsApp and email",
      "More connections through the beta",
    ],
  },
];

/** From a description to a running business. */
export const steps = [
  {
    step: "01",
    title: "Describe your business",
    body: "Tell Vinya AI what you do, who your customers are and where you work, in your own words.",
  },
  {
    step: "02",
    title: "Watch it build",
    body: "Vinya AI plans your pages, writes them, finds photos and adds marked examples, so you see your whole website straight away.",
  },
  {
    step: "03",
    title: "Make it yours",
    body: "Ask for changes in the chat or click anything to edit. Replace the examples with your real trips, reviews and details.",
  },
  {
    step: "04",
    title: "Publish",
    body: "Check it, publish it, and connect your own domain. Nothing goes live until you say so.",
  },
  {
    step: "05",
    title: "Run and grow",
    body: "Answer enquiries, send quotes, manage bookings and see what's working, all in Vinya Dashboard.",
  },
];
