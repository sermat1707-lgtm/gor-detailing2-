export type Item = { id: string; name: string; price: number };
export type Lead = { id: string; date: string; name: string; phone: string; body: string; services: string[]; total: number };
export const BODIES = [
  { id: "sedan", name: "Седан / Хэтчбек", note: "базовая цена", k: 1 },
  { id: "cross", name: "Кроссовер / Универсал", note: "+15%", k: 1.15 },
  { id: "suv", name: "Внедорожник / Минивэн", note: "+30%", k: 1.3 },
];
export function calc(items: Item[], ids: string[], bodyId: string) {
  const body = BODIES.find((b) => b.id === bodyId) ?? BODIES[0];
  const picked = items.filter((i) => ids.includes(i.id));
  const full = Math.round(picked.reduce((s, i) => s + i.price * body.k, 0));
  const discount = picked.length >= 2 ? Math.round(full * 0.1) : 0;
  return { body, picked, full, discount, total: full - discount };
}
export const money = (n: number) => n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " ₸";
const initial = (): { items: Item[]; leads: Lead[] } => ({ leads: [], items: [
  { id: "clean", name: "Комплексная химчистка салона", price: 35000 },
  { id: "polish", name: "Полировка кузова", price: 45000 },
  { id: "ceramic", name: "Керамика кузова, 2 слоя", price: 60000 },
  { id: "film", name: "Бронеплёнка на зоны риска", price: 75000 },
  { id: "lights", name: "Полировка и бронь фар", price: 15000 },
  { id: "tint", name: "Тонирование задней полусферы", price: 18000 },
  { id: "noise", name: "Шумоизоляция дверей / салона", price: 40000 },
] });
const g = globalThis as unknown as { gor?: ReturnType<typeof initial> };
export const db = (g.gor ??= initial());
