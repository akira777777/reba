# Таулы Жолы — marketing site

Частный реабилитационный центр в предгорьях Заилийского Алатау. Next.js 15 + React 19 + Tailwind v4.

## Разработка

```bash
npm install
npm run dev      # :3000
npm run build
npm run start
npm run lint
```

## Стек

- **Next.js 15** (App Router, Server Components по умолчанию)
- **React 19**
- **TypeScript** (strict)
- **Tailwind CSS v4** через `@tailwindcss/postcss` — токены в `app/globals.css` под `@theme { ... }`, `tailwind.config.js` отсутствует намеренно
- **Шрифты**: Inter + Fraunces через `next/font/google`
- **Иконки**: `lucide-react` (без emoji в UI)
- **Формы**: `react-hook-form` + `zod` (`@hookform/resolvers`)
- **Анимация**: `framer-motion` (только fade-up на `whileInView`)

## Структура

- `app/` — страницы App Router. Корневые маршруты: `/`, `/about`, `/programs/*`, `/methods`, `/team`, `/gallery`, `/reviews`, `/prices`, `/faq`, `/contacts`, `/articles/*`, `/glossary`, `/stories/[slug]`, `/downloads`, `/ethics`, `/privacy`, `/license`.
- `components/layout/` — постоянный хром (EmergencyBar, Header, Footer).
- `components/sections/` — секции главной, часть переиспользуется на внутренних страницах.
- `components/ui/` — примитивы в стиле shadcn (Button, Card, Dialog, Accordion, Badge).
- `components/forms/LeadForm.tsx` — единая форма с вариантами `anonymous | family | consultation | review`.
- `lib/` — `site.ts` (константы), `validators.ts` (zod + phone mask), `articles.ts`, `stories.ts`, `cn.ts`.
- `app/api/lead/route.ts` — заглушка приёма заявок. Логирует и возвращает `{ ok: true }`. Подключить к реальному каналу (CRM / email / Telegram bot) перед релизом.

## SEO

- `app/sitemap.ts` и `app/robots.ts` — стандартная Metadata API.
- JSON-LD: `MedicalOrganization` в root layout, `Article` на странице статьи.

## Сейчас не реализовано (TODO)

- **i18n**: сейчас только ru. По спецификации должна быть пара `ru/kk` через `next-intl`, со структурой `app/[locale]/...`. Строки — вынести в `messages/ru.json` / `messages/kk.json`.
- **Реальные PDF**: в `public/downloads/` сейчас не лежат файлы — ссылки идут на предполагаемые пути.
- **Реальные фото**: сейчас используется Unsplash по `images.remotePatterns`. Перед публикацией — заменить на собственные снимки территории и сотрудников (с разрешения).
- **Реквизиты и номера**: BIN, телефон, лицензия в `lib/site.ts` — placeholder. Перед продом — заменить.
- **Приём лидов**: `app/api/lead/route.ts` — заглушка. Нужна интеграция с CRM/почтой + ретраи, rate-limit.
- **Аналитика**: не подключена. По спецификации — Яндекс.Метрика / GA4 с cookies-баннером.
- **Аудио-отзывы**: компоненты есть, файлов в `public/audio/` пока нет.

## Правила, которые нельзя нарушать

Перечислены в [CLAUDE.md](./CLAUDE.md) и в спецификации. Кратко:

- Нет обещаний «гарантии излечения», «100% результата». Противоречит ст. 21 Кодекса РК «О здоровье народа».
- Нет фото реальных пациентов в кадре.
- Отзывы только под инициалами и с согласия, дисклеймер стоит всегда.
- У каждой формы — чекбокс PD-согласия со ссылкой на `/privacy` (Закон РК № 94-V).
- Телефон линии 24/7 виден и кликабелен на каждой странице (`EmergencyBar`).
- Красный цвет — только для `--color-danger`, не для призывов.
- Никаких манипулятивных UX-паттернов (exit intent, таймеры акций, pop-up-подписки).
- Статистика только с указанием выборки и метода.

## Перед мерджом

Проверьте по чек-листу из спецификации (`prompt-rehab-center-almaty.md`, раздел «Проверочный чек-лист»). Особое внимание — мобильный бриф на 375px и видимость телефона 24/7 с любой страницы.
