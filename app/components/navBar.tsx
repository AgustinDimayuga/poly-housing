import { getUser } from "../shared/auth";
import { logout } from "../login/actions";
import NavShell from "./nav/nav-shell";

const links = [
  { label: "Find housing", href: "/listings", authOnly: true },
  { label: "Subleases", href: "/subleasings", authOnly: true },
  {
    label: "List a home",
    href: "/posting",
    authOnly: true,
    hideFor: "STUDENT"
  },
  { label: "Saved", href: "/saved", authOnly: true, hideFor: "REALTOR" }
];

export async function NavBar() {
  const user = await getUser();
  const visibleLinks = links
    .filter((l) => !l.authOnly || user)
    .filter((l) => !l.hideFor || user?.role !== l.hideFor)
    .map(({ label, href }) => ({ label, href }));

  return (
    <NavShell
      links={visibleLinks}
      loggedIn={Boolean(user)}
      canPost={user?.role === "REALTOR"}
      logoutAction={logout}
    />
  );
}
