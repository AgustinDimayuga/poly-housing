import Skeleton from "../skeleton";

export default function SubleaseCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="surface flex min-w-0 flex-col overflow-hidden p-2">
      <Skeleton className="aspect-[4/3] w-full rounded-[1.25rem]" />
      <div className="flex flex-1 flex-col gap-3 px-3 pt-4 pb-3">
        <div className="flex items-baseline justify-between gap-2">
          <Skeleton className="h-7 w-20" />
          <Skeleton className="h-5 w-24 rounded-full" />
        </div>
        <Skeleton className="h-4 w-4/5" />
        <Skeleton className="h-3 w-3/5" />
        <Skeleton className="mt-1 h-3 w-1/2" />
        <Skeleton className="h-3 w-2/5" />
      </div>
    </div>
  );
}
