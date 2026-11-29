# ЧистоПро

Одностраничный сайт о клининге в Москве с калькулятором, формой заявки, двумя отдельными юридическими страницами и маршрутом отправки в Telegram. Поддерживает ширину от 360 px.

## Установка и запуск

Требуется Node.js 22 или 24 и npm.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Откройте http://localhost:3000. В Windows PowerShell вместо `cp` можно использовать `Copy-Item .env.example .env.local`.

```sh
npm run typecheck
npm run build
npm start
```

`npm run build:sites` собирает дополнительный Worker для размещения сайта. Для обычного запуска Next.js достаточно команд выше.

## Перед запуском

1. В `lib/content.ts` заполните телефон для показа и `phoneHref` в формате `tel:+7…`, часы работы, регион, адрес, Telegram и WhatsApp. В демоверсии основной второй CTA ведёт к форме. После добавления телефона он станет ссылкой для звонка.
2. Добавьте полное наименование, ОГРН или ОГРНИП, адрес и email оператора. Уточните географию выездов и при необходимости замените ссылки карты.
3. Замените `public/cleaner-640.webp` и `public/cleaner-1200.webp` на фото команды. Обновите alt и размеры в `app/page.tsx` и OG в `app/layout.tsx`, если пропорции изменились. Демо-фото — [Liliana Drew, Pexels](https://www.pexels.com/photo/a-woman-cleaning-a-kitchen-9462746/), [лицензия Pexels](https://www.pexels.com/license/). Manrope поставляется с OFL в `public/fonts/OFL.txt`.
4. Замените три демонстрационных отзыва на опубликованные с разрешения клиентов. Подтвердите часы, время уборки, условия страхования, проверку сотрудников, экомаркировку, оплату и приёмку.
5. Утвердите цены в `lib/prices.json`. Один санузел включён, доплаты применяются только к указанным опциям. Формула: максимум из ставки за площадь и минимума заказа, затем плюс дополнительные санузлы и опции. Тип, диапазон значений и формула находятся в `lib/prices.ts`. В таблице для офиса указан разовый выезд. Исследование находится в [docs/market-prices.md](docs/market-prices.md).
6. Замените демонстрационные тексты политики и согласия в `lib/content.ts`. Согласуйте с оператором хранение данных и передачу заявок в Telegram, включая применимые требования к локализации и трансграничной передаче ([152-ФЗ](https://rosguard.gov.ru/document/article/federalnyj-zakon-ot-27-iyulya-2006-g--152fz)). Проверьте, подходит ли выбранная инфраструктура для приёма персональных данных.
7. Укажите публичный адрес сайта в `SITE_URL`. Создайте бота через BotFather, добавьте его в закрытый чат для заявок или откройте личный чат с ботом и отправьте ему `/start`. Укажите `TELEGRAM_BOT_TOKEN` и `TELEGRAM_CHAT_ID` в `.env.local` или серверных переменных окружения хостинга. См. [руководство Telegram](https://core.telegram.org/bots/tutorial). После заполнения данных и утверждения условий поменяйте `business.demo` на `false`, пересоберите сайт и отправьте тестовую заявку в ваш закрытый чат. Пока включено демо, сервер проверяет данные и не обращается к Telegram. Прямой режим отправки передаёт данные формы в Telegram и не включает локальную базу данных.

Сервер пересчитывает сумму по своему прайсу, проверяет согласие и не пишет данные заявки в журнал. При ответе Telegram с ошибкой форма сохраняет введённые значения. В запросах с заполненной ловушкой `website` маршрут отвечает успехом без отправки.

## Референсы 21st.dev

- [Split Hero With Image Cards](https://dev.21st.dev/%40felipemenezes098/components/hero-08) — разделённый первый экран, фото с подписью.
- [Feature Comparison Table](https://docs.21st.dev/%40olewandowski1/components/comparison-3) — сравнение тарифов в общей сетке.
- [Staggered Testimonials Grid](https://docs.21st.dev/%40efferd/components/testimonials-3) — карточки отзывов, адаптированные в ровный ряд и мобильный столбец.

- [Container Scroll Animation](https://alifawad_91.21st.dev/%40manuarora700/components/container-scroll-animation) и [3D Card Effect](https://mcp.21st.dev/%40manuarora700/components/3d-card-effect) — поворот карточек при прокрутке и появление фото и подписи на разной глубине. Реализовано средствами CSS с учётом настроек уменьшенного движения.

## Анимации плашек

Карточки услуг, этапов, преимуществ и отзывов, дополнительные опции калькулятора, плашки прайса и вопросы появляются с лёгким 3D-поворотом. При наведении карточки откликаются наклоном. Анимации учитывают настройку уменьшенного движения.

## Дерево проекта

- `.env.example`
- `.gitignore`
- `.openai/hosting.json`
- `README.md`
- `app/api/lead/route.ts`
- `app/consent/page.tsx`
- `app/globals.css`
- `app/icon.svg`
- `app/layout.tsx`
- `app/motion.css`
- `app/page.tsx`
- `app/privacy/page.tsx`
- `components.json`
- `components/legal-page.tsx`
- `components/motion-playback.tsx`
- `components/quote.tsx`
- `components/site-controls.tsx`
- `components/ui/button.tsx`
- `components/ui/card.tsx`
- `docs/market-prices.md`
- `lib/content.ts`
- `lib/lead.ts`
- `lib/prices.json`
- `lib/prices.ts`
- `lib/site.ts`
- `lib/utils.ts`
- `next-env.d.ts`
- `next.config.ts`
- `open-next.config.ts`
- `package-lock.json`
- `package.json`
- `postcss.config.mjs`
- `public/cleaner-1200.webp`
- `public/cleaner-640.webp`
- `public/fonts/OFL.txt`
- `public/fonts/manrope-cyrillic.woff2`
- `public/fonts/manrope-latin.woff2`
- `scripts/build-sites.mjs`
- `scripts/dev.mjs`
- `tsconfig.json`
- `wrangler.jsonc`
