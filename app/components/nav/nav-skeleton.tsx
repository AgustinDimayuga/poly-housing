import Skeleton from "../skeleton";

// Mirrors NavShell's layout while the server component above it
// (NavBar) resolves the signed-in user over the network.
export default function NavSkeleton() {
  return (
    <header
      aria-hidden="true"
      className="sticky top-0 z-50 h-20">
      <div className="shell flex h-full items-center justify-between gap-4">
        <Skeleton className="h-11 w-40 rounded-full" />
        <Skeleton className="hidden h-11 w-80 rounded-full md:block" />
        <Skeleton className="hidden h-11 w-40 rounded-full md:block" />
        <Skeleton className="size-11 rounded-full md:hidden" />
      </div>
    </header>
  );
}
