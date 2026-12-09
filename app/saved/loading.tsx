import Footer from "../components/browse-listings/footer";
import ListingCardSkeleton from "../components/browse-listings/listing-card-skeleton";
import Skeleton from "../components/skeleton";

export default function Loading() {
  return (
    <div className="flex flex-1 flex-col">
      <main className="shell flex-1 pt-10 pb-24 md:pt-16" aria-hidden="true">
        <Skeleton className="h-16 w-72" />
        <Skeleton className="mt-3 h-4 w-32" />
        <div className="mt-8 grid grid-cols-1 gap-5 min-[540px]:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }, (_, index) => (
            <ListingCardSkeleton key={index} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
