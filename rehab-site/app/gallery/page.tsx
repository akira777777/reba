import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Галерея",
  description:
    "Территория, корпус, комнаты, зал для групп, природа вокруг. Фото — только нейтральные сюжеты, без реальных пациентов.",
};

const groups = [
  {
    title: "Территория и природа",
    photos: [
      {
        id: "photo-1469474968028-56623f02e42e",
        alt: "Горная тропа в утреннем свете",
      },
      {
        id: "photo-1511497584788-876760111969",
        alt: "Хвойный лес, вид вверх",
      },
      {
        id: "photo-1441974231531-c6227db76b6e",
        alt: "Еловый лес на склоне",
      },
      {
        id: "photo-1500534314209-a25ddb2bd429",
        alt: "Горы на рассвете",
      },
    ],
  },
  {
    title: "Корпус и интерьер",
    photos: [
      {
        id: "photo-1518173946687-a4c8892bbd9f",
        alt: "Деревянный интерьер с мягким светом",
      },
      {
        id: "photo-1555396273-367ea4eb4db5",
        alt: "Деревянный дом в лесу",
      },
      {
        id: "photo-1542541864-4abf21a55761",
        alt: "Книга, чай и окно",
      },
      {
        id: "photo-1528913775512-624d24b27b96",
        alt: "Окно с видом на еловый лес",
      },
    ],
  },
  {
    title: "Зоны практик",
    photos: [
      {
        id: "photo-1604881991720-f91add269bed",
        alt: "Светлая комната для групповых сессий",
      },
      {
        id: "photo-1519741497674-611481863552",
        alt: "Камин в гостиной",
      },
      {
        id: "photo-1483321565683-414e7ee88db3",
        alt: "Тропа в тени деревьев",
      },
      {
        id: "photo-1494526585095-c41746248156",
        alt: "Окно и деревянный стол",
      },
    ],
  },
];

export default function GalleryPage() {
  return (
    <article className="section-y">
      <div className="container-x max-w-6xl">
        <h1>Галерея</h1>
        <p className="mt-6 max-w-2xl text-lg text-[var(--color-ink-soft)]">
          Снимки территории, интерьеров и природы вокруг. Пациентов в кадре
          нет — это наша постоянная политика, даже если человек согласен. Так
          спокойнее и ему, и тем, кто смотрит.
        </p>

        <div className="mt-14 flex flex-col gap-16">
          {groups.map((g) => (
            <section key={g.title}>
              <h2>{g.title}</h2>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {g.photos.map((p) => (
                  <li
                    key={p.id}
                    className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[var(--color-bg-alt)]"
                  >
                    <Image
                      src={`https://images.unsplash.com/${p.id}?w=900&q=80`}
                      alt={p.alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
