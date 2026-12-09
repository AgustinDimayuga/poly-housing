import Footer from "../components/browse-listings/footer";
import Skeleton from "../components/skeleton";

export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="shell pt-8 pb-24 md:pt-12" aria-hidden="true">
        <Skeleton className="h-10 w-32 rounded-full" />

        <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <Skeleton className="h-10 w-full max-w-md" />
            <Skeleton className="mt-3 h-4 w-48" />
            <div className="mt-5 flex flex-wrap gap-2">
              <Skeleton className="h-7 w-28 rounded-full" />
              <Skeleton className="h-7 w-32 rounded-full" />
              <Skeleton className="h-7 w-36 rounded-full" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Skeleton className="size-9 rounded-full" />
            <Skeleton className="h-11 w-32 rounded-full" />
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3">
          <Skeleton className="col-span-2 aspect-[4/3] rounded-[1.75rem] md:row-span-2 md:aspect-auto" />
          <Skeleton className="aspect-[4/3] rounded-[1.75rem]" />
          <Skeleton className="aspect-[4/3] rounded-[1.75rem]" />
          <Skeleton className="aspect-[4/3] rounded-[1.75rem]" />
          <Skeleton className="aspect-[4/3] rounded-[1.75rem]" />
        </div>

        <div className="mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-8">
          <div className="flex min-w-0 flex-col gap-6">
            <section className="surface p-6 md:p-8">
              <div className="flex flex-wrap gap-x-8 gap-y-3 border-b border-line pb-6">
                <Skeleton className="h-9 w-20" />
                <Skeleton className="h-9 w-20" />
                <Skeleton className="h-9 w-20" />
              </div>
              <Skeleton className="mt-6 h-7 w-56" />
              <div className="mt-3 flex flex-col gap-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
              </div>
            </section>
            <section className="surface p-6 md:p-8">
              <Skeleton className="h-6 w-48" />
              <div className="mt-4 flex flex-col gap-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
              </div>
            </section>
            <section className="surface p-6 md:p-8">
              <Skeleton className="h-6 w-40" />
              <div className="mt-4 flex flex-col gap-3">
                <Skeleton className="h-10 w-full rounded-xl" />
                <Skeleton className="h-10 w-full rounded-xl" />
                <Skeleton className="h-10 w-full rounded-xl" />
              </div>
            </section>
          </div>
          <aside className="order-first lg:sticky lg:top-24 lg:order-none">
            <div className="surface p-6">
              <Skeleton className="h-9 w-32" />
              <Skeleton className="mt-3 h-4 w-40" />
              <div className="mt-6 flex flex-col gap-3">
                <Skeleton className="h-11 w-full rounded-full" />
                <Skeleton className="h-11 w-full rounded-full" />
              </div>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
}
