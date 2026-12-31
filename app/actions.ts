"use server";
import { createHash } from "crypto";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { calc, db } from "@/lib/store";

const password = () => process.env.ADMIN_PASSWORD || (process.env.NODE_ENV === "development" ? "gor-admin" : "");
const token = () => createHash("sha256").update("gor:" + password()).digest("hex");
export async function isAdmin() {
  return !!password() && (await cookies()).get("gor_admin")?.value === token();
}
export async function book(_: string, f: FormData): Promise<string> {
  const name = String(f.get("name") ?? "").trim().slice(0, 60);
  const phone = String(f.get("phone") ?? "").trim().slice(0, 30);
  if (!name || phone.replace(/\D/g, "").length < 10) return "Укажите имя и телефон (минимум 10 цифр).";
  const r = calc(db.items, f.getAll("service").map(String), String(f.get("body")));
  db.leads.unshift({ id: crypto.randomUUID(), date: new Date().toLocaleString("ru-RU", { timeZone: "Asia/Almaty" }), name, phone, body: r.body.name, services: r.picked.map((i) => i.name), total: r.total });
  db.leads.splice(500);
  return "Заявка отправлена. Мы перезвоним, чтобы согласовать время осмотра.";
}
export async function login(f: FormData) {
  if (password() && f.get("password") === password())
    (await cookies()).set("gor_admin", token(), { httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production", maxAge: 28800 });
  revalidatePath("/admin");
}
export async function logout() {
  (await cookies()).delete("gor_admin");
  revalidatePath("/admin");
}
export async function savePrices(f: FormData) {
  if (!(await isAdmin())) return;
  for (const i of db.items) {
    const n = Number(f.get(i.id));
    if (Number.isInteger(n) && n > 0) i.price = n;
  }
  revalidatePath("/"); revalidatePath("/admin");
}
