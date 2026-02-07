import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export function DetailPageTemplate({
  title,
  backHref,
  backLabel,
  meta,
  children,
}: {
  title: string;
  backHref?: string;
  backLabel?: string;
  meta?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      {backHref != null && (
        <Link
          href={backHref}
          className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm"
          aria-label={backLabel ?? "Go back"}
        >
          <ArrowLeft className="size-4 shrink-0" />
          Back
        </Link>
      )}
      <h1 className="text-3xl font-semibold text-foreground">{title}</h1>
      {meta != null && (
        <div className="mt-2 text-sm text-muted-foreground">{meta}</div>
      )}
      <div className="mt-10">{children}</div>
    </div>
  );
}
