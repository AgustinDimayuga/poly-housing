import { getUser } from "../shared/auth";
import { logout } from "../login/actions";
import NavShell from "./nav/nav-shell";

export async function NavBar() {
  const user = await getUser();
  const isRealtor = user?.role === "REALTOR";

  const links = user
    ? [
        { label: "Find housing", href: "/listings" },
        { label: "Subleases", href: "/subleasings" },
        isRealtor
          ? { label: "List a home", href: "/posting" }
          : { label: "Saved", href: "/saved" },
        {
          label: isRealtor ? "Dashboard" : "My posts",
          href: "/dashboard"
        }
      ]
    : [];

  return (
    <NavShell
      links={links}
      loggedIn={Boolean(user)}
      canPost={isRealtor}
      logoutAction={logout}
    />
  );
}
