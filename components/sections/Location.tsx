import { MapPin, Car, Plane } from "lucide-react";
import { site } from "@/lib/site";

export function Location() {
  return (
    <section className="section-y">
      <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <h2>Как добраться</h2>
          <p className="mt-4 text-[var(--color-ink-soft)]">
            {site.address}. Ориентир — поворот на Каменское плато, дальше по
            указателям.
          </p>

          <ul className="mt-8 flex flex-col gap-5 text-sm">
            <li className="flex gap-3">
              <MapPin
                size={18}
                className="shrink-0 text-[var(--color-accent)]"
                aria-hidden
              />
              <span>
                <strong>На машине:</strong> ~40 минут от проспекта Аль-Фараби.
                Парковка на территории, охраняемая.
              </span>
            </li>
            <li className="flex gap-3">
              <Plane
                size={18}
                className="shrink-0 text-[var(--color-accent)]"
                aria-hidden
              />
              <span>
                <strong>Трансфер:</strong> бесплатный от аэропорта Алматы
                (ALA), ж/д вокзала Алматы-2. Организуем к рейсу.
              </span>
            </li>
            <li className="flex gap-3">
              <Car
                size={18}
                className="shrink-0 text-[var(--color-accent)]"
                aria-hidden
              />
              <span>
                <strong>Зимой:</strong> подъём чистится круглосуточно, но
                полноприводный автомобиль предпочтителен.
              </span>
            </li>
          </ul>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[var(--color-bg-alt)]">
          <iframe
            title="Карта расположения центра"
            src="https://2gis.kz/almaty?m=76.950%2C43.150%2F12"
            className="absolute inset-0 h-full w-full border-0"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
