import { isAdmin, login, logout, savePrices } from "../actions";
import { db, money } from "@/lib/store";
export const dynamic = "force-dynamic";

export default async function Admin() {
  if (!(await isAdmin())) return (
    <form action={login} className="card mx-auto mt-24 max-w-sm space-y-3"><h1 className="text-2xl">Вход в админку</h1>
      <input className="field" type="password" name="password" aria-label="Пароль" placeholder="Пароль" required /><button className="btn w-full">Войти</button></form>);
  return (
    <main className="mx-auto max-w-3xl space-y-6 p-4">
      <form action={logout} className="flex justify-between"><h1 className="text-3xl">Админ-панель</h1><button className="ghost">Выйти</button></form>
      <form action={savePrices} className="card space-y-3"><h2>Базовые цены, ₸</h2>{db.items.map((i) => (
        <label key={i.id} className="block">{i.name}<input key={i.price} className="field" type="number" min="1" name={i.id} defaultValue={i.price} required /></label>))}
        <button className="btn">Сохранить цены</button></form>
      <section><h2>Заявки: {db.leads.length}</h2>{db.leads.length === 0 && <p>Заявок пока нет. Они появятся после отправки формы на сайте.</p>}{db.leads.map((l) => (
        <article key={l.id} className="card mb-2"><b>{l.name}</b>, <a className="text-amber" href={`tel:${l.phone}`}>{l.phone}</a><p className="text-sm text-zinc-400">{l.date}, {l.body}</p><p>{l.services.join(", ") || "Услуги не выбраны"}</p><p>{money(l.total)}</p></article>))}</section>
    </main>);
}
