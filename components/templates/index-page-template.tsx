export function IndexPageTemplate({
  title,
  description,
  children,
}: {
  title: string;
  description?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="text-3xl font-semibold text-foreground">{title}</h1>
      {description != null && (
        <div className="mt-3 text-muted-foreground">{description}</div>
      )}
      <div className="mt-10">{children}</div>
    </div>
  );
}
