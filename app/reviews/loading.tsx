import Footer from "../components/browse-listings/footer";
import Skeleton from "../components/skeleton";

export default function Loading() {
  return (
    <div className="flex flex-1 flex-col bg-[#f7f8f4]">
      <main
        className="mx-auto w-full max-w-[1320px] flex-1 px-5 pb-10 pt-8 sm:px-8 sm:pt-11 lg:px-10"
        aria-hidden="true">
        <Skeleton className="h-3 w-64" />
        <div className="mb-6 mt-7">
          <Skeleton className="h-3 w-48" />
          <Skeleton className="mt-3 h-9 w-full max-w-lg" />
          <Skeleton className="mt-2 h-4 w-64" />
        </div>
        <div className="grid items-start gap-7 md:grid-cols-[240px_minmax(0,1fr)] lg:grid-cols-[288px_minmax(0,1fr)]">
          <div className="rounded-[10px] border border-border-inputs bg-white p-5">
            <Skeleton className="aspect-[4/3] w-full rounded-lg" />
            <Skeleton className="mt-4 h-5 w-full" />
            <Skeleton className="mt-2 h-4 w-2/3" />
          </div>
          <div className="flex flex-col gap-5">
            {Array.from({ length: 3 }, (_, index) => (
              <div
                key={index}
                className="rounded-[10px] border border-border-inputs bg-white p-5">
                <Skeleton className="h-6 w-40" />
                <div className="mt-5 flex flex-col gap-4">
                  <Skeleton className="h-11 w-full rounded-md" />
                  <Skeleton className="h-11 w-full rounded-md" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
