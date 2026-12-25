import Image from "next/image";

/** The Vinya AI mark: the Tech Vinya V with its spark. Decorative unless given a label. */
export function VinyaMark({
  className = "size-10",
  label,
  priority = false,
}: {
  className?: string;
  label?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src="/brand/vinya-ai.png"
      alt={label ?? ""}
      aria-hidden={label ? undefined : true}
      width={939}
      height={857}
      sizes="(min-width: 1024px) 320px, 160px"
      priority={priority}
      className={`object-contain ${className}`}
    />
  );
}
