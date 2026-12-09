import Footer from "../components/browse-listings/footer";
import Skeleton from "../components/skeleton";

export default function Loading() {
  return (
    <main className="flex flex-1 flex-col">
      <div className="shell pt-10 pb-24 md:pt-16" aria-hidden="true">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <Skeleton className="h-3 w-44" />
            <Skeleton className="mt-5 h-16 w-72" />
            <Skeleton className="mt-4 h-5 w-full max-w-lg" />
          </div>
          <Skeleton className="h-11 w-32 rounded-full" />
        </div>

        <Skeleton className="my-8 h-12 w-full rounded-full" />

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="flex min-w-0 flex-col gap-6">
            {Array.from({ length: 4 }, (_, index) => (
              <div key={index} className="surface p-6 sm:p-8">
                <Skeleton className="h-6 w-48" />
                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  <Skeleton className="h-11 w-full rounded-xl" />
                  <Skeleton className="h-11 w-full rounded-xl" />
                  <Skeleton className="h-11 w-full rounded-xl" />
                  <Skeleton className="h-11 w-full rounded-xl" />
                </div>
              </div>
            ))}
          </div>
          <aside className="space-y-5">
            <div className="surface p-6">
              <Skeleton className="h-6 w-40" />
              <Skeleton className="mt-5 aspect-[4/3] w-full rounded-[1.25rem]" />
            </div>
            <div className="surface p-6">
              <Skeleton className="h-5 w-32" />
              <div className="mt-5 flex flex-col gap-4">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
              </div>
            </div>
          </aside>
        </div>
      </div>
      <Footer />
    </main>
  );
}
