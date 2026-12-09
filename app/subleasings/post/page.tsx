import type { Metadata } from "next";
import CreateSubleaseForm from "../../components/create-sublease/create-sublease-form";
import Footer from "../../components/browse-listings/footer";

export const metadata: Metadata = {
  title: "Post a sublease | PolyHousing",
  description:
    "Hand off your lease to another Cal Poly student with clear dates, cost and roommate details."
};

export default function PostSubleasePage() {
  return (
    <main className="flex flex-1 flex-col">
      <CreateSubleaseForm />
      <Footer />
    </main>
  );
}
