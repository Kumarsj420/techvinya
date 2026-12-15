/** The pieces the site's forms share: field styling, a labelled field, the chevron select and the honeypot. */

export const fieldClass =
  "w-full rounded-xl border border-line bg-ink/60 px-4 py-3 text-sm text-white placeholder:text-faint transition outline-none focus:border-brand/70 focus:ring-2 focus:ring-brand/20";

export const selectClass = `${fieldClass} appearance-none bg-[length:1rem] bg-[right_1rem_center] bg-no-repeat pr-10`;

export const selectChevron = {
  backgroundImage:
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2' stroke-linecap='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
};

export function Field({
  label,
  htmlFor,
  children,
  className = "",
  optional = false,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
  className?: string;
  optional?: boolean;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="mb-2 block text-sm font-medium text-body">
        {label}
        {optional ? <span className="ml-1.5 text-xs text-faint">optional</span> : null}
      </label>
      {children}
    </div>
  );
}

/** Hidden from people, irresistible to bots; the routes ignore a submission that fills it. */
export function Honeypot() {
  return (
    <div className="absolute -left-[9999px]" aria-hidden="true">
      <label htmlFor="company_website">Do not fill this in</label>
      <input
        id="company_website"
        name="company_website"
        type="text"
        tabIndex={-1}
        autoComplete="off"
      />
    </div>
  );
}

/** Posts a form's fields as JSON; resolves to an error message, or null when it was sent. */
export async function postForm(url: string, payload: unknown): Promise<string | null> {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    return res.ok ? null : (data.error ?? "Something went wrong. Please try again.");
  } catch {
    return "We couldn't reach Tech Vinya. Check your connection and try again.";
  }
}
