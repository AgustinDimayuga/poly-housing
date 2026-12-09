import Footer from "../components/browse-listings/footer";
import Skeleton from "../components/skeleton";

function RowSkeleton() {
  return (
    <li className="surface flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:p-5">
      <Skeleton className="aspect-4/3 w-full shrink-0 rounded-2xl sm:w-32" />
      <div className="min-w-0 flex-1">
        <Skeleton className="h-5 w-16 rounded-full" />
        <Skeleton className="mt-3 h-5 w-56" />
        <Skeleton className="mt-2 h-4 w-44" />
        <Skeleton className="mt-2 h-4 w-32" />
      </div>
      <div className="flex shrink-0 flex-row items-center gap-5 border-t border-line pt-4 sm:flex-col sm:items-end sm:gap-2 sm:border-t-0 sm:pt-0">
        <Skeleton className="h-7 w-20" />
        <Skeleton className="h-4 w-24" />
      </div>
    </li>
  );
}

export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="shell pt-10 pb-24 md:pt-16" aria-hidden="true">
        <section className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <Skeleton className="h-3 w-36" />
            <Skeleton className="mt-5 h-16 w-72" />
            <Skeleton className="mt-4 h-5 w-full max-w-lg" />
          </div>
          <Skeleton className="h-12 w-44 shrink-0 rounded-full" />
        </section>

        <section className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className="surface p-5">
              <Skeleton className="h-3 w-20" />
              <Skeleton className="mt-3 h-8 w-14" />
            </div>
          ))}
        </section>

        <section className="mt-10">
          <Skeleton className="h-6 w-32" />
          <ul className="mt-6 flex flex-col gap-4">
            {Array.from({ length: 3 }, (_, index) => (
              <RowSkeleton key={index} />
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
}
