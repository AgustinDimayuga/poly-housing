"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE_MAX_AGE_SECONDS } from "../shared/constants";

type LoginState = { error?: string; email?: string };

export async function login(
  prevState: LoginState,
  formData: FormData
): Promise<LoginState> {
  const username = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!username || !password) {
    return {
      error: "Please enter your email and password.",
      email: username
    };
  }

  const res = await fetch(
    `${process.env.API_URL}/auth/tokens`,
    {
      method: "POST",
      body: new URLSearchParams({ username, password })
    }
  );

  if (!res.ok) {
    return {
      error: "Incorrect email or password.",
      email: username
    };
  }

  const { access_token } = await res.json();

  (await cookies()).set("session", access_token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_COOKIE_MAX_AGE_SECONDS
  });

  redirect("/listings"); // must be outside any try/catch
}
export async function logout() {
  (await cookies()).delete("session");
  redirect("/login");
}
