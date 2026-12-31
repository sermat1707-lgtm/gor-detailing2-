import Calculator from "./calculator";
import { db, money } from "@/lib/store";
export const dynamic = "force-dynamic";

export default function Home() {
  const p = (id: string) => "от " + money(db.items.find((i) => i.id === id)!.price);
  const services = [
    ["Полировка кузова и фар", "Абразивными пастами снимаем тонкий слой лака: уходят паутинка и неглубокие царапины, фарам возвращается прозрачность.", "1–2 дня", `Кузов ${p("polish")}, фары ${p("lights")}`],
    ["Керамическое покрытие", "Готовим и обезжириваем ЛКП, наносим 2 слоя состава. Защита, гидрофобный эффект и глубокий блеск.", "2–3 дня", p("ceramic")],
    ["Бронеплёнка и тонировка", "Антигравийная плёнка на капот, бампер, фары, стойки или весь кузов. Тонируем стёкла в пределах действующих норм.", "1–5 дней", `Плёнка ${p("film")}, тонировка ${p("tint")}`],
    ["Химчистка салона и озонация", "С разбором салона или без: ткань, кожа, пластик. Запахи убираем «сухим туманом» и озоном.", "1–2 дня", p("clean")],
    ["Шумоизоляция и тюнинг", "Вибро- и шумоизоляция, утепление дверей и салона, антихром, локальный тюнинг.", "1–3 дня", `Шумоизоляция ${p("noise")}, антихром и тюнинг по запросу`],
  ];
  const faq = [
    ["Можно ли присутствовать при работах?", "Напишите нам заранее: мастер подскажет, на каких этапах это возможно."],
    ["Сколько держится керамика?", "Обычно от 1 года до 3 лет: зависит от состава, мойки и пробега. Срок для вашего авто назовём на осмотре."],
    ["Есть ли гарантия на плёнку?", "Условия и срок зависят от выбранной плёнки. Уточните их до начала работ."],
  ];
  return (<>
    <header className="mx-auto flex max-w-6xl items-center justify-between p-4">
      <b className="font-head text-2xl">GOR <span className="text-amber">DETAILING</span></b>
      <a href="tel:+77716060615" className="font-bold">+7 771 606-06-15</a>
    </header>
    <main className="mx-auto max-w-6xl space-y-20 px-4 pb-16">
      <section className="border-b-4 border-amber bg-[repeating-linear-gradient(115deg,transparent_0_38px,rgba(255,255,255,.035)_38px_40px)] py-16 sm:py-24">
        <h1 className="max-w-3xl text-5xl leading-tight sm:text-7xl">Блеск и защита вашего автомобиля в Темиртау</h1>
        <p className="mt-5 max-w-xl text-lg text-zinc-300">Полировка, керамика, бронеплёнка и химчистка. Рейтинг 4.9 в 2ГИС, награды 2ГИС Awards, парковка на 12 мест.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row"><a href="#calc" className="btn">Рассчитать стоимость</a><a href="#services" className="ghost">Смотреть услуги</a></div>
      </section>
      <section id="services"><h2>Услуги</h2>
        <div className="grid gap-4 md:grid-cols-2">{services.map(([t, d, time, price]) => (
          <article key={t} className="card last:md:col-span-2"><h3 className="text-xl">{t}</h3><p className="my-3 text-zinc-300">{d}</p><p className="text-sm text-zinc-400">Срок: {time}</p><p className="font-bold text-amber">{price}</p></article>))}</div>
      </section>
      <section id="calc"><h2>Калькулятор стоимости</h2><Calculator items={db.items} /></section>
      <section><h2>Частые вопросы</h2>{faq.map(([q, a]) => (
        <details key={q} className="card mb-2"><summary className="cursor-pointer font-bold">{q}</summary><p className="mt-3 text-zinc-300">{a}</p></details>))}</section>
      <footer className="card space-y-2"><h2>Приезжайте</h2>
        <p>г. Темиртау, просп. Мира, 46 (7-й микрорайон)</p><p>Ежедневно с 10:00 до 19:00</p>
        <p className="flex flex-wrap gap-4 text-amber"><a href="https://wa.me/77716060615">WhatsApp</a><a href="https://instagram.com/detailing_gor">Instagram @detailing_gor</a><a href="https://2gis.kz/temirtau/search/Gor%20Detailing">Найти в 2ГИС</a></p>
      </footer>
    </main>
  </>);
}
