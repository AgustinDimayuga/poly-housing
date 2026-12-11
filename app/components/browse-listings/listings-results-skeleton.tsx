import ListingCardSkeleton from "./listing-card-skeleton";
import { PAGE_SIZE } from "./listings-results";
import Skeleton from "../skeleton";

export default function ListingsResultsSkeleton() {
  return (
    <div aria-hidden="true">
      <div className="flex items-center justify-between gap-3">
        <Skeleton className="h-6 w-48" />
        <Skeleton className="h-10 w-36 rounded-full" />
      </div>
      <div className="mt-6 grid grid-cols-1 gap-5 min-[540px]:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: PAGE_SIZE }, (_, index) => (
          <ListingCardSkeleton key={index} />
        ))}
      </div>
    </div>
  );
}
