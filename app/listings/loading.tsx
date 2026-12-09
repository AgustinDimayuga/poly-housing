import Footer from "../components/browse-listings/footer";
import ListingCardSkeleton from "../components/browse-listings/listing-card-skeleton";
import Skeleton from "../components/skeleton";

export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="shell max-w-[1520px] pt-10 pb-24 md:pt-16">
        <section aria-hidden="true">
          <Skeleton className="h-3 w-40" />
          <Skeleton className="mt-5 h-16 w-full max-w-2xl" />
          <Skeleton className="mt-4 h-5 w-full max-w-xl" />
        </section>

        <Skeleton
          aria-hidden="true"
          className="mt-8 h-16 w-full rounded-full"
        />

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
          <div
            aria-hidden="true"
            className="surface hidden p-6 lg:block">
            <Skeleton className="h-6 w-36" />
            <div className="mt-5 flex flex-col gap-5">
              <Skeleton className="h-11 w-full rounded-2xl" />
              <Skeleton className="h-10 w-full rounded-full" />
              <Skeleton className="h-11 w-full rounded-2xl" />
              <Skeleton className="h-28 w-full rounded-2xl" />
              <Skeleton className="h-24 w-full rounded-2xl" />
              <Skeleton className="h-11 w-full rounded-full" />
            </div>
          </div>

          <section aria-hidden="true" className="min-w-0">
            <div className="flex items-center justify-between gap-3">
              <Skeleton className="h-6 w-48" />
              <Skeleton className="h-10 w-36 rounded-full" />
            </div>
            <div className="mt-6 grid grid-cols-1 gap-5 min-[540px]:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 9 }, (_, index) => (
                <ListingCardSkeleton key={index} />
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
