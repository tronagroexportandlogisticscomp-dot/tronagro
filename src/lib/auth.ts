import { cookies } from "next/headers";

const COOKIE_NAME = "tronagro_admin";

export async function isAdminLoggedIn() {
  const cookieStore = await cookies();
  const c = cookieStore.get(COOKIE_NAME);
  return c?.value === "1";
}

export async function setAdminSession() {
  const cookieStore = await cookies();

  cookieStore.set(COOKIE_NAME, "1", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });
}

export async function clearAdminSession() {
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, "", { path: "/", maxAge: 0 });
}