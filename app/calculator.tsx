"use client";
import { useActionState, useState } from "react";
import { book } from "./actions";
import { BODIES, calc, money, type Item } from "@/lib/store";

export default function Calculator({ items }: { items: Item[] }) {
  const [body, setBody] = useState("sedan");
  const [ids, setIds] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const [msg, action, busy] = useActionState(book, "");
  const r = calc(items, ids, body);
  const text = `Здравствуйте! Хочу точный расчёт.\nКузов: ${r.body.name}\nУслуги: ${r.picked.map((i) => i.name).join(", ") || "нужна консультация"}${r.total ? `\nОриентир на сайте: ${money(r.total)}` : ""}`;
  const row = (on: boolean) => `flex min-h-12 cursor-pointer items-center gap-3 rounded-sm border p-3 ${on ? "border-amber bg-amber/10" : "border-steel"}`;
  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_340px]">
      <div className="card space-y-6">
        <fieldset><legend className="mb-3 font-bold">1. Ваш кузов</legend>
          <div className="grid gap-2 sm:grid-cols-3">{BODIES.map((b) => (
            <label key={b.id} className={row(body === b.id)}><input type="radio" name="b" className="accent-amber" checked={body === b.id} onChange={() => setBody(b.id)} /><span>{b.name}<small className="block text-zinc-400">{b.note}</small></span></label>))}</div>
        </fieldset>
        <fieldset><legend className="mb-3 font-bold">2. Услуги (от 2 услуг скидка 10%)</legend>
          <div className="grid gap-2">{items.map((i) => (
            <label key={i.id} className={row(ids.includes(i.id))}><input type="checkbox" className="h-5 w-5 accent-amber" checked={ids.includes(i.id)} onChange={() => setIds((s) => s.includes(i.id) ? s.filter((x) => x !== i.id) : [...s, i.id])} /><span className="flex-1">{i.name}</span><span className="whitespace-nowrap text-sm">от {money(Math.round(i.price * r.body.k))}</span></label>))}</div>
        </fieldset>
      </div>
      <aside className="card h-fit space-y-3 lg:sticky lg:top-4">
        <p className="text-zinc-400">Ориентировочно</p>
        <p aria-live="polite" className="font-head text-4xl text-amber">{r.total ? "от " + money(r.total) : "Выберите услуги"}</p>
        {r.discount > 0 && <p><s className="text-zinc-500">{money(r.full)}</s> скидка {money(r.discount)}</p>}
        <a className="btn w-full" target="_blank" rel="noreferrer" href={`https://wa.me/77716060615?text=${encodeURIComponent(text)}`}>Рассчитать точно в WhatsApp</a>
        <button type="button" className="ghost w-full" onClick={() => setOpen(!open)}>Записаться на осмотр на сайте</button>
        {open && (<form action={action} className="space-y-2">
          <input type="hidden" name="body" value={body} />{ids.map((id) => <input key={id} type="hidden" name="service" value={id} />)}
          <input className="field" name="name" placeholder="Ваше имя" aria-label="Ваше имя" required />
          <input className="field" name="phone" type="tel" placeholder="+7 ___ ___-__-__" aria-label="Телефон" required />
          <button className="btn w-full" disabled={busy}>{busy ? "Отправляем…" : "Отправить заявку"}</button>
          <p role="status">{msg}</p></form>)}
        <p className="text-xs text-zinc-500">Точную цену называем после осмотра автомобиля.</p>
      </aside>
    </div>);
}
