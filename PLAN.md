# План MVP

## Техническая структура

- `src/app/booking/page.tsx` — страница-обертка, подключает готовые блоки из `components/`.
- `src/components/booking/DateGate.tsx` — экран выбора даты (календарь, подсказки, блокировка занятых дней).
- `src/components/booking/ProductCatalog.tsx` — список услуг и аренды, сгруппированный по категориям (без фильтров).
- `src/components/booking/ProductCard.tsx` — карточка одной услуги/предмета.
- `src/components/booking/CartPanel.tsx` — выбранные позиции и итоговая сумма.
- `src/components/booking/WhatsAppButton.tsx` — кнопка формирования и открытия WhatsApp.
- `src/lib/supabase.ts` — клиент Supabase.
- `src/lib/bookingMessage.ts` — сбор текста сообщения для WhatsApp.
- `src/store/bookingStore.ts` — состояние заказа (без кастомных `use*` функций).
- `src/types/booking.ts` — типы для товаров и бронирований.
- `public/` — изображения для карточек товаров.

## Таблицы Supabase

- `products`: `id`, `name`, `price`, `type` (`service` | `rental`), `category`, `image_url`, `active`
- `bookings`: `id`, `date` (тип `date`), `status` (`blocked` | `confirmed`), `customer_info`, `created_at`

## План работ

1. Supabase
   - Создать проект и таблицы.
   - Включить RLS, разрешить только чтение для `anon` ключа.
   - Заполнить товары и занятые даты.

2. Конфигурация Next.js
   - Добавить `.env.local`: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_WHATSAPP_PHONE`.

3. Базовые модули
   - `src/lib/supabase.ts`
   - `src/types/booking.ts`
   - `src/lib/bookingMessage.ts`

4. Состояние заказа
   - `src/store/bookingStore.ts` на `zustand/vanilla`
   - Поля: `selectedDate`, `items`, `setDate`, `addItem`, `removeItem`, `clear`

5. UI: выбор даты
   - `DateGate.tsx` + календарь shadcn/ui
   - Загрузка занятых дат из Supabase и передача в `disabled`.

6. UI: каталог и корзина
   - `ProductCatalog.tsx`, `ProductCard.tsx`, `CartPanel.tsx`
   - Отображение всех товаров по категориям (например, «Пакеты услуг», «Машины», «Камеры»), без фильтров.

7. WhatsApp отправка
   - `WhatsAppButton.tsx` генерирует сообщение и открывает `wa.me`.

8. Сборка страницы
   - `app/booking/page.tsx` складывает блоки по шагам:
     дата → каталог → итог → отправка.

9. Проверка сценариев
   - Занятая дата недоступна.
   - Заказ без даты невозможен.
   - Ссылка WhatsApp содержит полные данные.
