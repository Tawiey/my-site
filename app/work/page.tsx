import { PageShell } from "@/components/page-shell";
import { IndexPageTemplate } from "@/components/templates/index-page-template";

export default function WorkPage() {
  return (
    <PageShell>
      <IndexPageTemplate
        title="Work"
        description="Selected case studies and product design work."
      >
        <p className="text-muted-foreground">
          Work listing placeholder – content coming soon.
        </p>
      </IndexPageTemplate>
    </PageShell>
  );
}
