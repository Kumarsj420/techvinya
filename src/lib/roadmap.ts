/**
 * The public roadmap (owner, 2026-12-25): V1 on 1 Jan 2027, then a version every month to about
 * mid-2027. Dates are the owner's; which version brings what is a DRAFT for the owner to confirm
 * (docs/redesign-plan.md §4). Keep every line a plan, never a promise, and update it each month.
 */
export type Version = {
  name: string;
  when: string;
  status: "open" | "next" | "later";
  title: string;
  items: string[];
};

export const versions: Version[] = [
  {
    name: "Version 1",
    when: "1 January 2027",
    status: "open",
    title: "Early access opens, for travel businesses",
    items: [
      "Vinya AI Studio writes your website from a description",
      "Trips with day-by-day plans, dates, prices and seats left",
      "Vinya Dashboard: enquiries, quotes, bookings, invoices and suppliers",
      "Campaign pages, reviews, a blog and search basics",
      "Vinya AI to answer questions and prepare work in the dashboard",
    ],
  },
  {
    name: "Version 2",
    when: "Mid-February 2027",
    status: "next",
    title: "Education opens",
    items: [
      "Websites for schools, coaching centres and training institutes",
      "Courses and batches, and admission enquiries in one list",
      "More website design styles to choose from",
    ],
  },
  {
    name: "Version 3",
    when: "Mid-March 2027",
    status: "later",
    title: "Travel goes deeper",
    items: [
      "Hotels and stays as a business of their own",
      "More connections to the apps businesses already use",
    ],
  },
  {
    name: "Version 4",
    when: "Mid-April 2027",
    status: "later",
    title: "The next industry",
    items: [
      "Real estate or health, chosen from what applicants tell us",
      "More website design styles",
    ],
  },
  {
    name: "Versions 5 and 6",
    when: "May and June 2027",
    status: "later",
    title: "More industries and dedicated infrastructure",
    items: [
      "Online stores",
      "Dedicated infrastructure for businesses that need their own",
      "Servers in more regions, closer to your customers",
    ],
  },
];
