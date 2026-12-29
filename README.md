# DeMetron.kz

Корпоративный сайт транспортной компании ИП «DeMetron.kz». Этап 1: frontend без backend.

## Запуск

```bash
npm install
npm run dev          # разработка, http://localhost:3000
npm run build        # статическая сборка в out/
npm start            # просмотр out/, http://localhost:3000
npm run lint && npm run typecheck && npm run format:check
```

## Публикация на GitHub Pages

Адрес: https://almukhanbetov.github.io/demetron/

Каждый push в `main` запускает `.github/workflows/deploy.yml`: проверки, сборка, публикация `out/`. Один раз нужно включить Pages в репозитории: **Settings → Pages → Build and deployment → Source → GitHub Actions**.

| Переменная              | Локально              | GitHub Pages                               | Назначение      |
| ----------------------- | --------------------- | ------------------------------------------ | --------------- |
| `NEXT_PUBLIC_BASE_PATH` | пусто                 | `/demetron`                                | Подпапка сайта  |
| `NEXT_PUBLIC_SITE_URL`  | `https://demetron.kz` | `https://almukhanbetov.github.io/demetron` | Адрес для SEO   |
| `NEXT_PUBLIC_DEMO_MODE` | включён               | `true`                                     | Режим прототипа |

Next.js собирает сайт как набор статических файлов (`output: "export"`). Путь к фото в `<Image>` указывайте без префикса, например `/images/photo.jpg`: его добавляет `src/lib/image-loader.ts`. Уменьшенные WebP создаёт `scripts/optimize-images.mjs` перед `dev` и `build`; исходники — JPG в `public/images`.

## Режим прототипа

По умолчанию включён: в шапке видна плашка, страницы закрыты от индексации, форма заявки проверяет данные, но ничего не отправляет. Обычные ссылки на телефон, WhatsApp и почту компании работают. Выключить: `NEXT_PUBLIC_DEMO_MODE=false`.

## Структура

| Папка                     | Содержимое                                               |
| ------------------------- | -------------------------------------------------------- |
| `src/app`                 | Маршруты, метаданные, sitemap, robots                    |
| `src/components/layout`   | Header, Footer, шапка внутренних страниц                 |
| `src/components/sections` | Блоки страниц                                            |
| `src/components/forms`    | Калькулятор, форма заявки, поля                          |
| `src/components/ui`       | shadcn/ui и базовые элементы                             |
| `src/config`              | Контакты компании, маршруты, языки                       |
| `src/data`                | Локальные данные: услуги, автомобили, города, демо-заказ |
| `src/lib`                 | Расчёт, схемы Zod, форматирование                        |
| `src/lib/api`             | Граница с будущим backend                                |
| `src/styles/globals.css`  | Дизайн-токены и типографика                              |

## Что заменить перед запуском

- `src/data/vehicles.ts`: реальные автомобили, характеристики и тарифы.
- `src/data/cargo-types.ts`: коэффициенты по типам груза.
- `src/data/services.ts`: подтверждённый перечень услуг.
- `src/data/shipments.ts`: демонстрационный заказ `DEM-2026-001`.
- `public/images`: фотографии компании.
- `src/components/layout/logo.tsx`, `src/app/icon.svg`: фирменный логотип.
- `src/app/privacy/page.tsx`: текст, проверенный юристом.

ИИН и банковских реквизитов в репозитории нет: их публикация не согласована.

## Подключение backend (Go + Gin)

Компоненты не знают об источнике данных. Менять нужно три функции:

- `findShipment` в `src/lib/api/tracking.ts`
- `buildRequestLink` в `src/lib/api/requests.ts` (вне режима прототипа открывает WhatsApp или почту с готовым текстом)
- `estimateQuote` в `src/lib/quote.ts`

## Языки

Словари лежат в `src/config/dictionaries`, типы гарантируют одинаковый набор ключей. KZ и EN содержат черновой перевод меню и первого экрана и выключены флагом `enabled` в `src/config/i18n.ts`. Чтобы включить язык: перевести контент страниц и `src/data`, перенести страницы в `src/app/[lang]`, передавать `lang` в `getDictionary`.

## Изображения

Первый экран: фото грузовика DAF XF, предоставленное заказчиком. Это готовые кадры `demetron-truck-desktop.jpg` (16:9) и `demetron-truck-mobile.jpg` с удалённым госномером. Исходник с читаемым номером в репозиторий не добавлять.

Остальные фотографии CC0 со StockSnap, цвет изменён под палитру сайта. Исходники были доступны в ширине 960 px; полноразмерные файлы можно скачать на страницах:

- `hero-truck-mountains`: https://stocksnap.io/photo/road-truck-U02UKEL04U
- `truck-mountain-road`: https://stocksnap.io/photo/truck-transportation-L05LPK1M02
- `highway-convoy`: https://stocksnap.io/photo/highway-road-AOEI2XN99G
- `city-night`: https://stocksnap.io/photo/traffic-cars-A1B4D60E6C
- `mountain-highway`: https://stocksnap.io/photo/car-road-NGWA6GGQNM
- `canyon-road`: https://stocksnap.io/photo/roadtrip-usa-1NSWGNVTL1

Контур Казахстана: Natural Earth, public domain.

# demetron
