# DeMeton.kz

Корпоративный сайт транспортной компании ИП «DeMeton.kz». Этап 1: frontend без backend.

## Запуск

```bash
npm install
npm run dev          # разработка, http://localhost:3000
npm run build && npm start
npm run lint && npm run typecheck && npm run format:check
```

Адрес сайта для SEO задаёт `NEXT_PUBLIC_SITE_URL` (по умолчанию `https://demeton.kz`).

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
- `buildRequestLink` в `src/lib/api/requests.ts` (сейчас открывает WhatsApp или почту с готовым текстом)
- `estimateQuote` в `src/lib/quote.ts`

## Языки

Словари лежат в `src/config/dictionaries`, типы гарантируют одинаковый набор ключей. KZ и EN содержат черновой перевод меню и первого экрана и выключены флагом `enabled` в `src/config/i18n.ts`. Чтобы включить язык: перевести контент страниц и `src/data`, перенести страницы в `src/app/[lang]`, передавать `lang` в `getDictionary`.

## Изображения

Фотографии CC0 со StockSnap, цвет изменён под палитру сайта. Исходники были доступны в ширине 960 px; полноразмерные файлы можно скачать на страницах:

- `hero-truck-mountains`: https://stocksnap.io/photo/road-truck-U02UKEL04U
- `truck-mountain-road`: https://stocksnap.io/photo/truck-transportation-L05LPK1M02
- `highway-convoy`: https://stocksnap.io/photo/highway-road-AOEI2XN99G
- `city-night`: https://stocksnap.io/photo/traffic-cars-A1B4D60E6C
- `mountain-highway`: https://stocksnap.io/photo/car-road-NGWA6GGQNM
- `canyon-road`: https://stocksnap.io/photo/roadtrip-usa-1NSWGNVTL1

Контур Казахстана: Natural Earth, public domain.
# demetron
