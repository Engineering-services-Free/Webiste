export function PageSkeleton() {
  return (
    <div aria-busy="true">
      <div className="min-h-[60vh] animate-pulse bg-ink" />
      <div className="container-site grid gap-6 py-20 md:grid-cols-3">
        {[0, 1, 2].map((item) => (
          <div
            key={item}
            className="aspect-[4/5] animate-pulse rounded-md bg-muted"
          />
        ))}
      </div>
    </div>
  );
}
