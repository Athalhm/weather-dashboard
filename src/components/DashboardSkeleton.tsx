import { Skeleton } from '@/components/ui/skeleton'

export function DashboardSkeleton() {
  return (
    <div className="space-y-4" aria-busy="true" aria-live="polite">
      <span className="sr-only">Memuat data cuaca...</span>
      <Skeleton className="h-40 w-full rounded-xl" />
      <div className="space-y-3">
        <div className="flex flex-wrap justify-between gap-2">
          <Skeleton className="h-9 w-64" />
          <Skeleton className="h-9 w-36" />
        </div>
        <Skeleton className="h-72 w-full rounded-lg" />
      </div>
      <div className="grid grid-flow-col auto-cols-[minmax(5rem,1fr)] gap-2 overflow-hidden pb-2">
        {Array.from({ length: 7 }, (_, i) => (
          <Skeleton key={i} className="h-28 rounded-lg" />
        ))}
      </div>
    </div>
  )
}