import { getUser } from "../shared/auth";
import { logout } from "../login/actions";
import NavShell from "./nav/nav-shell";

const links = [
  { label: "Find housing", href: "/listings", authOnly: true },
  { label: "Subleases", href: "/subleasings", authOnly: true },
  { label: "List a home", href: "/posting", authOnly: true },
  {label: "Saved", href: "/saved",authOnly:true}
];

export async function NavBar() {
  const user = await getUser();
  const visibleLinks = links
    .filter((l) => !l.authOnly || user)
    .map(({ label, href }) => ({ label, href }));

  return (
    <NavShell
      links={visibleLinks}
      loggedIn={Boolean(user)}
      logoutAction={logout}
    />
  );
}
