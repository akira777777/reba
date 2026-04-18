import Image from "next/image";
import Link from "next/link";

const photos = [
  {
    id: "photo-1518173946687-a4c8892bbd9f",
    alt: "Деревянный интерьер с мягким светом",
    span: "row-span-2",
  },
  { id: "photo-1528913775512-624d24b27b96", alt: "Окно с видом на еловый лес" },
  { id: "photo-1555396273-367ea4eb4db5", alt: "Деревянный дом в лесу" },
  { id: "photo-1542541864-4abf21a55761", alt: "Книга, чай и окно" },
  { id: "photo-1511497584788-876760111969", alt: "Хвойный лес" },
  { id: "photo-1469474968028-56623f02e42e", alt: "Горная тропа" },
];

export function Place() {
  return (
    <section className="section-y">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <h2>Где всё происходит</h2>
          <p className="mt-6 text-[var(--color-ink-soft)]">
            Отдельное здание в еловом лесу, собственная территория 2 га. Без
            соседей и случайных людей. Одно- и двухместные комнаты, общая
            гостиная с камином, зал для групп, тренажёрный зал, зона для
            прогулок.
          </p>
          <p className="mt-4 text-[var(--color-ink-soft)]">
            Это не «клиника». Это частный дом в горах, где есть тишина, режим и
            люди, которые знают, что с вами происходит.
          </p>
          <Link
            href="/gallery"
            className="mt-8 inline-block text-sm underline underline-offset-4 hover:text-[var(--color-accent)]"
          >
            Смотреть всю галерею →
          </Link>
        </div>

        <div className="grid auto-rows-[180px] grid-cols-3 gap-3">
          {photos.map((p) => (
            <div
              key={p.id}
              className={`relative overflow-hidden rounded-2xl ${p.span ?? ""}`}
            >
              <Image
                src={`https://images.unsplash.com/${p.id}?w=900&q=80`}
                alt={p.alt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 33vw, 25vw"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
