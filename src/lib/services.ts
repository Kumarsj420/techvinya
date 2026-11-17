/**
 * What TechVinya is, in data: the industries it's trained for (their pages keep the old
 * /services/{slug} addresses, which search engines already know), the five parts of the
 * platform, and how a business gets from a description to a running website.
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
  /** What TechVinya does for them. */
  features: { title: string; body: string }[];
  /** Short labels for what's part of it. */
  included: string[];
  faqs: { q: string; a: string }[];
};

/** Every industry is being built at the same time, and all are part of the beta. */
export const industryLabel = "In the beta";

export const services: Service[] = [
  {
    slug: "travel",
    name: "Travel businesses",
    short:
      "A website that sells your trips, and the back office that runs them: enquiries, quotes, bookings and suppliers.",
    icon: "compass",
    tagline: "Your travel website and back office, built by AI in one conversation",
    intro:
      "TechVinya is trained for travel businesses: agencies, tour operators and the people who sell trips. Describe your agency in plain words and Vinya AI writes your website with packages, day-by-day itineraries and photos. Behind it sits the back office your team works in every day, from the first enquiry to the voucher.",
    problems: [
      "A website that looked good at launch and hasn't changed since",
      "Enquiries scattered across WhatsApp, email and phone, and some never answered",
      "Quotes rebuilt by hand in spreadsheets, with GST and margins worked out each time",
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
        body: "Turn an itinerary into a quote with your costs, margin, GST and TCS worked out for you, and share it on a page in your website's style.",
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
      "Quotes with GST and TCS",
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
    name: "Health practices",
    short:
      "A website and daily tools for clinics, therapists, diagnostic centres and wellness studios.",
    icon: "pulse",
    tagline: "Your practice's website and front desk, built by AI that knows healthcare",
    intro:
      "TechVinya is trained for health practices: clinics, therapists, diagnostic centres and wellness studios. Vinya AI writes a website for your practice, and the same workspace holds the daily tools your front desk needs. Register for the beta and tell us how your practice works.",
    problems: [
      "A website that doesn't say clearly what you treat, who you are and how to book",
      "Appointment requests arriving by phone, WhatsApp and walk-in, with no single list",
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
        a: "Health practices are part of the beta, launching 1 January 2027. Practices that register now get early access and the early-registration discount.",
      },
      {
        q: "Will it handle patient records?",
        a: "Not at first. Sensitive health records need protections we'll build and explain before we offer them. Tell us what you need when you register.",
      },
    ],
  },
  {
    slug: "education",
    name: "Schools and educators",
    short:
      "A website and admissions inbox for schools, coaching centres, tutors and training institutes.",
    icon: "book",
    tagline: "Your institute's website and admissions, built by AI that knows education",
    intro:
      "TechVinya is trained for education: schools, coaching centres, tutors, training institutes and online educators. Vinya AI writes a website that shows your courses, faculty and results clearly, and the same workspace gathers every admission enquiry so none are missed.",
    problems: [
      "A website that doesn't show courses, batches and fees clearly enough for parents and students",
      "Admission enquiries arriving by phone, WhatsApp and walk-in, with no single list",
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
        a: "Education is part of the beta, launching 1 January 2027. Institutes that register now get early access and the early-registration discount.",
      },
      {
        q: "Will it handle fees and student records?",
        a: "Not at first. Tell us what you need when you register: what institutes in the beta ask for is what gets built next.",
      },
    ],
  },
  {
    slug: "ecommerce",
    name: "Online stores",
    short:
      "A store website that shows off your products, with every customer enquiry in one place.",
    icon: "bag",
    tagline: "Your online store's website, built by AI that knows how products sell",
    intro:
      "TechVinya is trained for e-commerce: brands, makers and shops selling online. Vinya AI writes a website that presents your products and your story, and the same workspace gathers every customer question so you can answer fast and sell more.",
    problems: [
      "A store that looks like every other template, with product pages nobody finishes reading",
      "Customer questions scattered across Instagram, WhatsApp and email",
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
        a: "E-commerce is part of the beta, launching 1 January 2027. Stores that register now get early access and the early-registration discount.",
      },
      {
        q: "Will it take payments and orders?",
        a: "Tell us how you sell today when you register. Online checkout needs protections we'll build and explain before we offer it, and stores in the beta decide what comes first.",
      },
    ],
  },
  {
    slug: "cybersecurity",
    name: "Security firms",
    short:
      "A website buyers trust, and every enquiry tracked, for cybersecurity consultancies and service providers.",
    icon: "shield",
    tagline: "A website that wins security buyers, built by AI that speaks their language",
    intro:
      "TechVinya is trained for cybersecurity consultancies and service providers. A website that explains what you do in words buyers trust, written by Vinya AI, with every enquiry tracked from first message to signed engagement.",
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
        a: "Security firms are part of the beta, launching 1 January 2027. Firms that register now get early access and the early-registration discount.",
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
      "The AI behind TechVinya: it builds your website from a conversation and changes it whenever you ask.",
    icon: "spark",
    tagline: "Meet Vinya AI: describe your business, and watch your website come together",
    intro:
      "Vinya AI is the assistant at the heart of TechVinya. It's trained for several industries at once, so it already knows what a travel agency, a clinic, a school, an online store or a security firm needs from its website. Tell it about your business in plain words, and it plans the pages, writes them, finds photos and fills in examples so you see the whole thing. Then keep talking to it to change anything.",
    problems: [
      "Website builders that hand you a blank template and leave the writing to you",
      "Agencies that take weeks for every small change",
      "Generic AI that doesn't know how your industry works",
      "Websites that stop at launch while the business keeps moving",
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
        body: "Trained for travel, health, education, e-commerce and security businesses side by side, so it knows a trip needs an itinerary, a course needs its batches and a product needs its story.",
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
        a: "Not at first. Vinya AI is the assistant that builds and changes your website with you. Tell us when you register if you'd like a visitor chat too.",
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
    title: "Build your website by talking",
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
    title: "Your website, looked after",
    body: "Hosting, security and speed are taken care of, so your website keeps working while you run the business.",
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
    title: "The daily work, in one place",
    body: "Enquiries, follow-ups, quotes and bookings in the same workspace as your website, built for how your industry works.",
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
    title: "See what brings business in",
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
    title: "The apps you already use",
    body: "Your website and workspace connect to the apps your business already relies on, starting with WhatsApp and email.",
    points: [
      "WhatsApp on your website",
      "Email for enquiries and updates",
      "Your own domain",
      "More connections through the beta",
    ],
  },
];

/** From a description to a running website. */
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
    body: "Answer enquiries, send quotes, manage bookings and see what's working, from the same workspace.",
  },
];
