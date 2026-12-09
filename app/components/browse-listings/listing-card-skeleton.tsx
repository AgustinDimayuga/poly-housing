import Skeleton from "../skeleton";

export default function ListingCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="surface flex flex-col overflow-hidden p-2">
      <Skeleton className="aspect-[4/3] w-full rounded-[1.25rem]" />
      <div className="flex flex-1 flex-col gap-3 px-3 pt-4 pb-3">
        <div className="flex items-baseline justify-between gap-3">
          <Skeleton className="h-7 w-20" />
          <Skeleton className="h-3 w-10" />
        </div>
        <Skeleton className="h-4 w-4/5" />
        <Skeleton className="h-3 w-3/5" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="mt-2 h-3 w-1/2" />
      </div>
    </div>
  );
}
