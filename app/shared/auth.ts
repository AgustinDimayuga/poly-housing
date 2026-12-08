// lib/auth.ts
import "server-only";
<<<<<<< HEAD
=======

>>>>>>> 0b03238028a5d5a9d71ddd6e09b0a0b897422068
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function getUser() {
  const token = (await cookies()).get("session")?.value;

<<<<<<< HEAD
  console.log("token", token);
  if (!token) return null;

  const res = await fetch(
    // `${process.env.API_URL}/user/me`, {
    `http://127.0.0.1:8000/user/me`,
    {
      // match your route path
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store"
    }
  );
  console.log(res.ok);
=======
  if (!token) return null;

  const res = await fetch(`${process.env.API_URL}/user/me`, {
    // match your route path
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store"
  });
>>>>>>> 0b03238028a5d5a9d71ddd6e09b0a0b897422068
  return res.ok ? res.json() : null;
}

export async function requireUser() {
  const user = await getUser();
  if (!user) redirect("/login");
  return user;
}
