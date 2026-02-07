import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { DetailPageTemplate } from "@/components/templates/detail-page-template";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function WorkDetailPage({ params }: Props) {
  const { slug } = await params;
  const title = slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  return (
    <PageShell>
      <DetailPageTemplate
        title={title}
        backHref="/work"
        backLabel="Back to Work"
        meta="Placeholder date · Case study"
      >
        <p className="text-muted-foreground">
          Detail content for &quot;{title}&quot; – coming soon.
        </p>
        <p className="mt-4">
          <Link
            href="/work"
            className="text-foreground underline underline-offset-4 hover:text-muted-foreground"
          >
            Back to Work
          </Link>
        </p>
      </DetailPageTemplate>
    </PageShell>
  );
}
