import Link from "next/link";
import type { RelatedLink } from "@/content/related";

export function RelatedLinks({
  title = "함께 보면 좋은 가이드",
  links,
}: {
  title?: string;
  links: RelatedLink[];
}) {
  if (links.length === 0) return null;

  return (
    <section className="mt-10 rounded-xl bg-[var(--surface-muted)] px-4 py-4">
      <h2 className="text-sm font-semibold text-[var(--ink)]">{title}</h2>
      <div className="mt-3 flex flex-wrap gap-3 text-sm">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="font-medium text-[var(--brand)] hover:underline"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </section>
  );
}
