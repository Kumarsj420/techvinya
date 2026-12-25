/** The early-access form's choices, shared by the form and the route that checks it. */

/** Industries in roadmap order (owner, 2026-12-25). Travel is open in the beta; the rest later. */
export const industries = [
  "Travel agency or tour operator",
  "School, coaching or training",
  "Real estate",
  "Health or wellness",
  "Online store or brand",
  "Another kind of business",
] as const;

/** What they'd use first, in the words of the product's pillars (Build, Run, Grow). */
export const firstUses = [
  "A website built by Vinya AI",
  "Running enquiries, quotes and bookings",
  "Bringing in customers with campaigns and reviews",
  "Not sure yet",
] as const;
