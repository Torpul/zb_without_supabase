-- Optional seed data. Replace with real items before production.

insert into public.product_categories (code, label, sort_index)
values
  ('packages', 'Пакеты услуг', 1),
  ('cars', 'Машины', 2),
  ('cameras', 'Камеры', 3),
  ('drones', 'Дроны', 4),
  ('services', 'Доп. услуги', 5),
  ('lights', 'Свет', 6),
  ('audio', 'Звук', 7)
on conflict (code) do update
set label = excluded.label,
    sort_index = excluded.sort_index;

insert into public.products (name, price, type, category_id, description, options, image_url, active)
values
  ('Basic Photo Package', 1200, 'service', (select id from public.product_categories where code = 'packages'), 'Фото 6 часов, мягкая обработка и онлайн-галерея.', ARRAY['Фото 6 часов', '150+ обработанных фото', 'Онлайн-галерея'], '/images/packages/basic.jpg', true),
  ('Premium Photo + Video', 2200, 'service', (select id from public.product_categories where code = 'packages'), 'Полный день съемки с клипом и фильмом.', ARRAY['Фото + видео', 'Клип 3-5 мин', 'Фильм 10-20 мин'], '/images/packages/premium.jpg', true),
  ('Classic Wedding Car', 300, 'rental', (select id from public.product_categories where code = 'cars'), 'Классический свадебный автомобиль с водителем.', ARRAY['Водитель включен', 'Украшение по запросу'], '/images/cars/classic.jpg', true),
  ('4K Cinema Camera', 180, 'rental', (select id from public.product_categories where code = 'cameras'), 'Камера с киношным профилем и мягкой картинкой.', ARRAY['4K запись', 'Стабилизация'], '/images/cameras/4k.jpg', true),

  ('Silver Photo Package', 900, 'service', (select id from public.product_categories where code = 'packages'), 'Фото 8 часов с базовой обработкой.', ARRAY['Фото 8 часов', '200+ фото', 'Онлайн-галерея'], '/images/packages/silver.jpg', true),
  ('Gold Photo Package', 1400, 'service', (select id from public.product_categories where code = 'packages'), 'Фото полный день, расширенная обработка.', ARRAY['Фото 12 часов', '350+ фото', 'Премиум-ретушь'], '/images/packages/gold.jpg', true),
  ('Luxury Photo + Video', 2600, 'service', (select id from public.product_categories where code = 'packages'), 'Полный день фото и видео с фильмом.', ARRAY['Фото + видео', 'Фильм 15-25 мин', 'Клип 4-6 мин'], '/images/packages/luxury.jpg', true),
  ('Intimate Wedding Pack', 700, 'service', (select id from public.product_categories where code = 'packages'), 'Короткая съемка для камерных свадеб.', ARRAY['Фото 4 часа', '120+ фото', 'Онлайн-галерея'], '/images/packages/intimate.jpg', true),

  ('Retro Limousine', 420, 'rental', (select id from public.product_categories where code = 'cars'), 'Ретро-лимузин для торжественного выезда.', ARRAY['Водитель включен', 'Украшение по запросу'], '/images/cars/retro-limo.jpg', true),
  ('Modern Sedan', 220, 'rental', (select id from public.product_categories where code = 'cars'), 'Современный седан, комфортная поездка.', ARRAY['Водитель включен', 'Кондиционер'], '/images/cars/sedan.jpg', true),
  ('Classic Cabrio', 350, 'rental', (select id from public.product_categories where code = 'cars'), 'Кабриолет для фотосессии и выезда.', ARRAY['Водитель включен', 'Идеально для фотосессии'], '/images/cars/cabrio.jpg', true),

  ('Mirrorless 4K Kit', 200, 'rental', (select id from public.product_categories where code = 'cameras'), 'Компактная камера 4K с объективом.', ARRAY['4K запись', 'Объектив 24-70'], '/images/cameras/mirrorless.jpg', true),
  ('Cinema Lens Set', 260, 'rental', (select id from public.product_categories where code = 'cameras'), 'Набор кинообъективов для мягкой картинки.', ARRAY['3 объектива', 'Киношный рисунок'], '/images/cameras/lens-set.jpg', true),

  ('4K Drone', 300, 'rental', (select id from public.product_categories where code = 'drones'), 'Аэросъемка с плавной стабилизацией.', ARRAY['4K запись', 'Стабилизация'], '/images/drones/4k-drone.jpg', true),
  ('FPV Drone', 350, 'rental', (select id from public.product_categories where code = 'drones'), 'Динамичные пролеты и эффектные планы.', ARRAY['FPV пролеты', 'Экшен-кадры'], '/images/drones/fpv.jpg', true),

  ('Love Story съемка', 450, 'service', (select id from public.product_categories where code = 'services'), 'Отдельная съемка до свадьбы.', ARRAY['2-3 часа', '70+ фото'], '/images/services/lovestory.jpg', true),
  ('Дополнительный час', 90, 'service', (select id from public.product_categories where code = 'services'), 'Продление съемки на 1 час.', ARRAY['Фото и/или видео', 'Гибкое время'], '/images/services/extra-hour.jpg', true),
  ('Второй оператор', 250, 'service', (select id from public.product_categories where code = 'services'), 'Второй оператор для разных ракурсов.', ARRAY['Доп. камера', 'Больше кадров'], '/images/services/second-operator.jpg', true),

  ('Light Kit', 120, 'rental', (select id from public.product_categories where code = 'lights'), 'Комплект света для вечерней съемки.', ARRAY['2 источника', 'Стойки в комплекте'], '/images/lights/light-kit.jpg', true),
  ('Sound Recorder', 80, 'rental', (select id from public.product_categories where code = 'audio'), 'Запись чистого звука для церемонии.', ARRAY['Радиопетлички', 'Рекордер'], '/images/audio/recorder.jpg', true),

  ('Platinum Photo + Film', 3200, 'service', (select id from public.product_categories where code = 'packages'), 'Премиальный пакет с упором на киношный стиль.', ARRAY['Фото + видео', 'Фильм 20-30 мин', 'Премиум-цвет'], '/images/packages/platinum.jpg', true),
  ('Express Ceremony Package', 500, 'service', (select id from public.product_categories where code = 'packages'), 'Короткая съемка церемонии и пары.', ARRAY['Фото 2 часа', '60+ фото', 'Галерея за 5 дней'], '/images/packages/express.jpg', true),
  ('All-Day Documentary', 1800, 'service', (select id from public.product_categories where code = 'packages'), 'Документальный стиль на весь день.', ARRAY['Фото 12 часов', 'Минимум постановки', 'Онлайн-галерея'], '/images/packages/documentary.jpg', true),
  ('City Love Story', 520, 'service', (select id from public.product_categories where code = 'packages'), 'Love story в городе с подбором локаций.', ARRAY['2-3 часа', '90+ фото', 'Гайд по локациям'], '/images/packages/city-love.jpg', true),
  ('Sunset Engagement', 480, 'service', (select id from public.product_categories where code = 'packages'), 'Закатная съемка пары.', ARRAY['2 часа', '70+ фото', 'Романтический стиль'], '/images/packages/sunset.jpg', true),
  ('Family Photo Session', 380, 'service', (select id from public.product_categories where code = 'packages'), 'Семейная съемка до свадьбы.', ARRAY['1.5 часа', '50+ фото', 'Сценарий съемки'], '/images/packages/family.jpg', true),
  ('Minimal Photo Only', 650, 'service', (select id from public.product_categories where code = 'packages'), 'Только фото без видеосъемки.', ARRAY['Фото 6 часов', '150+ фото', 'Онлайн-галерея'], '/images/packages/minimal.jpg', true),
  ('Premium Storytelling', 2100, 'service', (select id from public.product_categories where code = 'packages'), 'История дня с акцентом на эмоции.', ARRAY['Фото 10 часов', 'Фильм 12-18 мин', 'Клип 2-4 мин'], '/images/packages/storytelling.jpg', true),

  ('White Limousine', 500, 'rental', (select id from public.product_categories where code = 'cars'), 'Белый лимузин для торжественного выезда.', ARRAY['Водитель включен', 'Бар по запросу'], '/images/cars/white-limo.jpg', true),
  ('Vintage Sedan 60s', 360, 'rental', (select id from public.product_categories where code = 'cars'), 'Винтажный седан 60-х годов.', ARRAY['Водитель включен', 'Уникальный стиль'], '/images/cars/vintage-sedan.jpg', true),
  ('Luxury SUV', 280, 'rental', (select id from public.product_categories where code = 'cars'), 'Комфортный внедорожник для всей команды.', ARRAY['Водитель включен', 'Климат-контроль'], '/images/cars/suv.jpg', true),
  ('Executive Black Van', 260, 'rental', (select id from public.product_categories where code = 'cars'), 'Черный минивэн для гостей и команды.', ARRAY['Водитель включен', '7 мест'], '/images/cars/black-van.jpg', true),
  ('Electric Coupe', 240, 'rental', (select id from public.product_categories where code = 'cars'), 'Современное купе с тихим ходом.', ARRAY['Водитель включен', 'Тихая поездка'], '/images/cars/electric-coupe.jpg', true),
  ('Classic Minibus', 230, 'rental', (select id from public.product_categories where code = 'cars'), 'Классический микроавтобус для группы.', ARRAY['Водитель включен', '8 мест'], '/images/cars/minibus.jpg', true),

  ('Full Frame 6K Kit', 280, 'rental', (select id from public.product_categories where code = 'cameras'), 'Полнокадровая камера с записью 6K.', ARRAY['6K запись', 'Объектив 24-105'], '/images/cameras/6k-kit.jpg', true),
  ('Slow Motion Camera', 240, 'rental', (select id from public.product_categories where code = 'cameras'), 'Камера для плавных замедлений.', ARRAY['120fps', 'Стабилизация'], '/images/cameras/slowmo.jpg', true),
  ('Stabilized Gimbal Cam', 190, 'rental', (select id from public.product_categories where code = 'cameras'), 'Камера на стабилизаторе для движения.', ARRAY['Стабилизация', 'Гладкие проходы'], '/images/cameras/gimbal.jpg', true),
  ('Backup Camera Body', 120, 'rental', (select id from public.product_categories where code = 'cameras'), 'Запасной корпус камеры на площадке.', ARRAY['Запасной корпус', 'Поддержка карт'], '/images/cameras/backup.jpg', true),
  ('Cinema Prime Lens Set', 260, 'rental', (select id from public.product_categories where code = 'cameras'), 'Набор кинооптики для красивого боке.', ARRAY['3 фикса', 'Киношный рисунок'], '/images/cameras/primes.jpg', true),

  ('Mini Drone', 220, 'rental', (select id from public.product_categories where code = 'drones'), 'Компактный дрон для городских локаций.', ARRAY['4K запись', 'Компактный'], '/images/drones/mini.jpg', true),
  ('Long Range Drone', 360, 'rental', (select id from public.product_categories where code = 'drones'), 'Дрон для дальних пролетов.', ARRAY['Дальние пролеты', 'Устойчивость'], '/images/drones/longrange.jpg', true),
  ('Cine Drone Pro', 420, 'rental', (select id from public.product_categories where code = 'drones'), 'Кинодрон для плавных красивых кадров.', ARRAY['Киношная стабилизация', '4K запись'], '/images/drones/cine-pro.jpg', true),
  ('Quiet Drone', 320, 'rental', (select id from public.product_categories where code = 'drones'), 'Тихий дрон для деликатных моментов.', ARRAY['Низкий шум', 'Плавные кадры'], '/images/drones/quiet.jpg', true),

  ('Album Design', 260, 'service', (select id from public.product_categories where code = 'services'), 'Дизайн свадебного фотоальбома.', ARRAY['20-30 разворотов', 'Печать по запросу'], '/images/services/album.jpg', true),
  ('Same-Day Edit', 350, 'service', (select id from public.product_categories where code = 'services'), 'Монтаж короткого клипа в день свадьбы.', ARRAY['Клип 1-2 мин', 'Показ на банкете'], '/images/services/sameday.jpg', true),
  ('Photo Booth', 300, 'service', (select id from public.product_categories where code = 'services'), 'Фотобудка для гостей.', ARRAY['Печать фото', 'Реквизит'], '/images/services/photobooth.jpg', true),
  ('Express Delivery 7 days', 200, 'service', (select id from public.product_categories where code = 'services'), 'Ускоренная сдача материалов.', ARRAY['Фото за 7 дней', 'Видео за 10 дней'], '/images/services/express.jpg', true),

  ('LED Panel Kit', 140, 'rental', (select id from public.product_categories where code = 'lights'), 'Набор LED панелей для равномерного света.', ARRAY['2 панели', 'Регулировка температуры'], '/images/lights/led-panels.jpg', true),
  ('Softbox Kit', 160, 'rental', (select id from public.product_categories where code = 'lights'), 'Мягкий свет для портретов.', ARRAY['2 софтбокса', 'Стойки'], '/images/lights/softbox.jpg', true),
  ('Tube Lights', 110, 'rental', (select id from public.product_categories where code = 'lights'), 'Трубчатый свет для атмосферных кадров.', ARRAY['RGB режим', 'Магниты'], '/images/lights/tubes.jpg', true);
