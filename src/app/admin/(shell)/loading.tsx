/** The skeleton between navigations, so the shell never looks frozen. */
export default function Loading() {
  return (
    <div className="animate-pulse space-y-8">
      <div className="space-y-3 border-b border-forest-900/8 pb-6">
        <div className="h-3 w-24 rounded-full bg-forest-900/10" />
        <div className="h-8 w-64 rounded-full bg-forest-900/10" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[0, 1, 2, 3].map((tile) => (
          <div
            key={tile}
            className="h-28 rounded-card border border-forest-900/8 bg-white"
          />
        ))}
      </div>
      <div className="h-64 rounded-card border border-forest-900/8 bg-white" />
    </div>
  );
}
