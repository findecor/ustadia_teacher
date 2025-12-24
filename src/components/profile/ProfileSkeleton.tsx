export function ProfileSkeleton() {
  return (
    <div className="space-y-6">
      {/* Header Skeleton */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Profile Card Skeleton */}
        <div className="flex-1">
          <div className="rounded-lg border border-border bg-card overflow-hidden">
            <div className="h-32 bg-gradient-to-r from-muted via-background to-muted animate-pulse" />
            <div className="relative px-6 pb-6">
              <div className="flex flex-col sm:flex-row gap-6 -mt-16 sm:-mt-12">
                {/* Avatar Skeleton */}
                <div className="flex flex-col items-center sm:items-start gap-4 pt-4">
                  <div className="h-28 w-28 rounded-full bg-muted border-4 border-card animate-pulse" />
                  <div className="h-10 w-24 rounded-md bg-muted animate-pulse" />
                </div>
                {/* Text Skeletons */}
                <div className="flex-1 space-y-3 pt-8">
                  <div className="space-y-2">
                    <div className="h-8 w-56 rounded bg-muted animate-pulse" />
                    <div className="h-5 w-40 rounded bg-muted animate-pulse" />
                  </div>
                  <div className="space-y-2 pt-4">
                    <div className="h-4 w-72 rounded bg-muted animate-pulse" />
                    <div className="h-4 w-64 rounded bg-muted animate-pulse" />
                    <div className="h-4 w-60 rounded bg-muted animate-pulse" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats Skeleton */}
        <div className="grid grid-cols-2 lg:grid-cols-1 gap-4 lg:w-64">
          {[1, 2].map((i) => (
            <div key={i} className="rounded-lg border border-border bg-card p-4 hover:border-primary/20 transition-colors">
              <div className="flex gap-3">
                <div className="p-2 rounded-lg bg-muted h-12 w-12 animate-pulse" />
                <div className="flex-1 space-y-2">
                  <div className="h-7 w-16 rounded bg-muted animate-pulse" />
                  <div className="h-3 w-24 rounded bg-muted animate-pulse" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Grid Skeleton */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="rounded-lg border border-border bg-card p-4 hover:border-primary/20 transition-colors">
            <div className="flex gap-3">
              <div className="p-2 rounded-lg bg-muted h-12 w-12 animate-pulse" />
              <div className="flex-1 space-y-2">
                <div className="h-7 w-20 rounded bg-muted animate-pulse" />
                <div className="h-3 w-28 rounded bg-muted animate-pulse" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs Section Skeleton */}
      <div className="space-y-4">
        {/* Tab Headers */}
        <div className="border-b border-border flex gap-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-10 w-28 rounded-t-lg bg-muted animate-pulse" />
          ))}
        </div>

        {/* Tab Content - Grid of Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {[1, 2].map((i) => (
            <div key={i} className="rounded-lg border border-border bg-card overflow-hidden">
              <div className="p-6 space-y-4">
                <div className="h-6 w-40 rounded bg-muted animate-pulse" />
                <div className="space-y-3">
                  {[1, 2, 3, 4, 5].map((j) => (
                    <div key={j} className="flex gap-3 items-center">
                      <div className="h-2 w-full rounded bg-muted animate-pulse" />
                      <div className="h-4 w-12 rounded bg-muted animate-pulse" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Activity Section */}
        <div className="rounded-lg border border-border bg-card overflow-hidden">
          <div className="p-6 space-y-4">
            <div className="h-6 w-40 rounded bg-muted animate-pulse" />
            <div className="space-y-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex gap-3 p-3 rounded-lg bg-muted/30">
                  <div className="h-10 w-10 rounded-lg bg-muted animate-pulse flex-shrink-0" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 w-48 rounded bg-muted animate-pulse" />
                    <div className="h-3 w-32 rounded bg-muted animate-pulse" />
                  </div>
                  <div className="h-4 w-16 rounded bg-muted animate-pulse flex-shrink-0" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
