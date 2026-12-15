/** The beta registration form's choices, shared by the form and the route that checks it. */

export const businessTypes = [
  "Travel agency or tour operator",
  "Hotel, homestay or resort",
  "Health practice or wellness studio",
  "School, coaching or training institute",
  "Online store or brand (e-commerce)",
  "Cybersecurity firm",
  "Another kind of business",
] as const;

export const interests = [
  "A website built by Vinya AI",
  "Looking after my website (Care)",
  "Enquiries, quotes and bookings (Operate)",
  "Growing with campaigns and reviews (Grow)",
  "Connecting my apps (Connect)",
] as const;

/** What registering now gives a business. No prices, ever. */
export const perks = [
  {
    title: "A big early-registration discount",
    body: "Businesses that register before launch get a large discount when Tech Vinya opens.",
  },
  {
    title: "Early access",
    body: "Beta places open before launch day, in the order people register.",
  },
  {
    title: "Shape what we build",
    body: "Tell us how your business works, and the platform is built around it.",
  },
  {
    title: "A direct line to the team",
    body: "Beta businesses talk to the people building Tech Vinya, not a ticket queue.",
  },
] as const;
