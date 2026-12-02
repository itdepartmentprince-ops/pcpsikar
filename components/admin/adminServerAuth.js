import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ensureDatabaseSchema } from "@/app/api/config/db.js";
import * as loginModel from "@/app/api/models/loginModel.js";
import {
  SESSION_COOKIE_NAME,
  verifySessionToken,
} from "@/app/api/utils/cryptoAuth.js";

export async function getAdminSessionUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;

  const payload = verifySessionToken(token);
  if (!payload?.sub) return null;

  await ensureDatabaseSchema();
  const user = await loginModel.findById(payload.sub);
  if (!user || user.status !== "active") return null;

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    username: user.username,
    role: user.role,
    status: user.status,
    last_login_at: user.last_login_at ? String(user.last_login_at) : null,
  };
}

export async function requireAdminPageUser() {
  const user = await getAdminSessionUser();
  if (!user) {
    redirect("/admin/login");
  }
  return user;
}
