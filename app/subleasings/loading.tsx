import Footer from "../components/browse-listings/footer";
import Skeleton from "../components/skeleton";
import SubleaseCardSkeleton from "../components/subleasings/sublease-card-skeleton";

export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="shell pt-10 pb-24 md:pt-16">
        <section
          aria-hidden="true"
          className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="w-full max-w-3xl">
            <Skeleton className="h-3 w-32" />
            <Skeleton className="mt-5 h-16 w-full" />
            <Skeleton className="mt-4 h-5 w-full max-w-xl" />
          </div>
          <Skeleton className="h-12 w-44 shrink-0 rounded-full" />
        </section>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
          <div
            aria-hidden="true"
            className="surface hidden p-6 lg:block">
            <Skeleton className="h-6 w-36" />
            <div className="mt-5 flex flex-col gap-5">
              <Skeleton className="h-11 w-full rounded-2xl" />
              <Skeleton className="h-11 w-full rounded-2xl" />
              <Skeleton className="h-11 w-full rounded-2xl" />
              <Skeleton className="h-28 w-full rounded-2xl" />
              <Skeleton className="h-11 w-full rounded-full" />
            </div>
          </div>

          <section aria-hidden="true" className="min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Skeleton className="h-6 w-56" />
              <Skeleton className="h-10 w-36 rounded-full" />
            </div>
            <div className="mt-6 grid grid-cols-1 gap-5 min-[600px]:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 9 }, (_, index) => (
                <SubleaseCardSkeleton key={index} />
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
