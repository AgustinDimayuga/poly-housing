import type { Metadata } from "next";
import { redirect } from "next/navigation";
import CreatePostingForm from "../components/create-posting/create-posting-form";
import Footer from "../components/browse-listings/footer";
import { requireUser } from "../shared/auth";

export const metadata: Metadata = {
  title: "Create a listing | PolyHousing",
  description:
    "Make room for students. Share your off-campus rental with Cal Poly students."
};

export default async function CreatePostingPage() {
  const user = await requireUser();
  if (user.role === "STUDENT") redirect("/subleasings/post");

  return (
    <main className="flex flex-1 flex-col">
      <CreatePostingForm />
      <Footer />
    </main>
  );
}
