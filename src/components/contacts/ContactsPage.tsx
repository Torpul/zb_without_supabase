/*
 Этот файл определяет основной блок страницы контактов.
 Он показывает карту, режим работы и кнопки связи через Instagram, Telegram и WhatsApp.
 Здесь можно открыть карту и перейти в удобный мессенджер.
*/

import styles from "./ContactsPage.module.css";

/* Настройка шрифта для заголовков страницы. */

/* Адрес и ссылка на карту для страницы контактов. */
const CONTACT_LOCATION = {
  address: "г. Грозный, ул. Субры Кишиевой, 9",
  note: "Работаем по предварительной записи.",
  mapEmbedUrl:
    "https://yandex.com/map-widget/v1/?ll=45.712669%2C43.325679&mode=whatshere&whatshere%5Bpoint%5D=45.712669%2C43.325679&whatshere%5Bzoom%5D=17&z=17",
  mapCityUrl:
    "https://yandex.ru/maps/?ll=45.712669%2C43.325679&mode=whatshere&whatshere%5Bpoint%5D=45.712669%2C43.325679&whatshere%5Bzoom%5D=17&z=17",
  mapAddressUrl:
    "https://yandex.ru/maps/?ll=45.712669%2C43.325679&mode=whatshere&whatshere%5Bpoint%5D=45.712669%2C43.325679&whatshere%5Bzoom%5D=17&z=17",
};

/* Ссылка на Telegram берется из настроек проекта. */
const TELEGRAM_LINK =
  process.env.NEXT_PUBLIC_TELEGRAM_LINK ??
  "https://t.me/+r9UqW1ougUQ4YWRi?utm_source=ig&utm_medium=social&utm_content=link_in_bio";

/* Прямая ссылка на WhatsApp, если она задана в настройках. */
const RAW_WHATSAPP_LINK = process.env.NEXT_PUBLIC_WHATSAPP_LINK ?? "";
/* Номер WhatsApp берется из настроек проекта, если ссылки нет. */
const RAW_WHATSAPP_PHONE = process.env.NEXT_PUBLIC_WHATSAPP_PHONE ?? "";
/* Оставляем только цифры, чтобы ссылка работала корректно. */
const NORMALIZED_WHATSAPP_PHONE = RAW_WHATSAPP_PHONE.replace(/[^0-9]/g, "");
/* Ссылка для кнопки WhatsApp. */
const WHATSAPP_LINK =
  RAW_WHATSAPP_LINK.trim() ||
  (NORMALIZED_WHATSAPP_PHONE
    ? `https://wa.me/${NORMALIZED_WHATSAPP_PHONE}`
    : "https://wa.me");

/* Ссылки на соцсети и мессенджеры для блока кнопок. */
const SOCIAL_LINKS = [
  {
    id: "instagram",
    label: "Instagram",
    description: "@zolotayasvadbaa",
    href: "https://www.instagram.com/zolotayasvadbaa",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <circle
          cx="12"
          cy="12"
          r="4.2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: "telegram",
    label: "Telegram",
    description: "@zolotayasvadba",
    href: TELEGRAM_LINK,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path
          d="M20.9 5.3L4.6 11.7c-.7.3-.7 1.3.1 1.6l3.9 1.2 1.4 4.3c.2.7 1.1.9 1.6.3l2.5-2.6 4.4 3.2c.6.4 1.5.1 1.6-.7l2.2-12.2c.2-.8-.6-1.4-1.4-1.1z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M8.7 14.4l8.7-6.2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    description: "Написать сообщение",
    href: WHATSAPP_LINK,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path
          d="M7.6 20.4l1.1-3.2a8.2 8.2 0 1 1 3.3 1.2l-3.3 2z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M9.2 9.6c.2-.4.5-.5.8-.5.2 0 .5.1.6.3l.8 1c.2.2.2.5.1.7l-.4.7c.5.7 1.2 1.3 2 1.7l.7-.3c.2-.1.5 0 .7.2l1 .8c.2.1.3.4.3.6 0 .3-.1.6-.4.8-.6.4-1.3.5-2 .3-1.4-.4-2.7-1.3-3.7-2.4-1.1-1.1-1.9-2.4-2.3-3.8-.2-.7-.1-1.4.3-2z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

/* Основной блок страницы контактов. */
export default function ContactsPage() {
  return (
    <section className={styles.section} aria-label="Контакты">
      <div className={styles.container}>
        {/* Заголовок и краткое описание страницы. */}
        <header className={styles.header}>
          <h1 className={`${styles.title}`}>Контакты</h1>
          <p className={styles.subtitle}>
            Мы всегда на связи и готовы обсудить детали вашей свадьбы. Выберите
            удобный способ связи или посмотрите наше местоположение.
          </p>
        </header>

        {/* Основной блок с картой и контактной информацией. */}
        <div className={styles.grid}>
          {/* Карта с адресом и подсказкой. */}
          <div className={styles.mapCard}>
            <div className={styles.mapWidget}>
              <a
                className={styles.mapAttribution}
                href={CONTACT_LOCATION.mapCityUrl}
                target="_blank"
                rel="noreferrer"
              >
                Грозный
              </a>
              <a
                className={styles.mapAttributionSecondary}
                href={CONTACT_LOCATION.mapAddressUrl}
                target="_blank"
                rel="noreferrer"
              >
                Улица Шейха Али Митаева, 47 — Яндекс Карты
              </a>
              <iframe
                className={styles.mapFrame}
                src={CONTACT_LOCATION.mapEmbedUrl}
                title="Карта студии"
                loading="lazy"
                allowFullScreen
              />
            </div>
            <div className={styles.mapOverlay}>
              <span className={styles.mapLabel}>Адрес</span>
              <span className={styles.mapValue}>
                {CONTACT_LOCATION.address}
              </span>
            </div>
          </div>

          {/* Карточка с режимом работы и кнопками связи. */}
          <div className={styles.infoCard}>
            {/* Блок с режимом работы студии. */}
            <div className={styles.contactList}>
              <div className={styles.contactItem}>
                <span className={styles.contactLabel}>Режим работы</span>
                <span className={styles.contactValue}>
                  {CONTACT_LOCATION.note}
                </span>
              </div>
            </div>

            {/* Кнопки для связи через соцсети и мессенджеры. */}
            <div className={styles.socialGrid}>
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.id}
                  className={styles.socialButton}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className={styles.socialIcon} aria-hidden="true">
                    {item.icon}
                  </span>
                  <span className={styles.socialText}>
                    <span className={styles.socialLabel}>{item.label}</span>
                    <span className={styles.socialHint}>
                      {item.description}
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
