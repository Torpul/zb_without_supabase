/*
 Этот файл определяет панель корзины бронирования.
 Он показывает выбранные позиции, дату, итоговую сумму и кнопки отправки заявки.
 Он позволяет менять количество, удалять позиции, очищать выбор и отправить заявку.
*/
"use client";

import { useSyncExternalStore } from "react";

import { buildBookingMessage } from "@/lib/bookingMessage";
import { bookingStore } from "@/store/bookingStore";
import type { CartItem } from "@/types/booking";

import styles from "./CartPanel.module.css";

/* Ссылка на Telegram для отправки заявки берется из настроек проекта. */
const TELEGRAM_SHARE_URL =
  process.env.NEXT_PUBLIC_TELEGRAM_SHARE_URL ?? "https://t.me/YunusFireWithin";

/* Прямая ссылка на WhatsApp, если она задана в настройках. */
const RAW_WHATSAPP_LINK = process.env.NEXT_PUBLIC_WHATSAPP_LINK ?? "";
/* Номер WhatsApp берется из настроек проекта, если ссылки нет. */
const RAW_WHATSAPP_PHONE = process.env.NEXT_PUBLIC_WHATSAPP_PHONE ?? "";
/* Оставляем только цифры, чтобы ссылка работала корректно. */
const NORMALIZED_WHATSAPP_PHONE = RAW_WHATSAPP_PHONE.replace(/[^0-9]/g, "");
/* Готовим базовую ссылку WhatsApp из настроек. */
const WHATSAPP_BASE_LINK = RAW_WHATSAPP_LINK.trim()
  ? RAW_WHATSAPP_LINK.trim()
  : NORMALIZED_WHATSAPP_PHONE
    ? `https://wa.me/${NORMALIZED_WHATSAPP_PHONE}`
    : "";

/* Форматируем цену для аккуратного вывода. */
const formatMoney = (amount: number, currency: string) => {
  try {
    return new Intl.NumberFormat("ru-RU", {
      style: "currency",
      currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(amount);
  } catch {
    return `${amount.toFixed(2)} ${currency}`;
  }
};

/* Форматируем выбранную дату для показа в корзине. */
const formatSelectedDate = (value: string | null) => {
  if (!value) {
    return "Дата не выбрана";
  }

  const safeDate = new Date(`${value}T00:00:00`);
  return safeDate.toLocaleDateString("ru-RU", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
};

/* Добавляем текст к ссылке мессенджера. */
const withTextParam = (baseLink: string, text: string) => {
  const separator = baseLink.includes("?") ? "&" : "?";
  return `${baseLink}${separator}text=${encodeURIComponent(text)}`;
};

/* Панель корзины с выбранными услугами и итогом. */
export default function CartPanel() {
  /* Получаем выбранные позиции из заказа. */
  const items = useSyncExternalStore(
    bookingStore.subscribe,
    () => bookingStore.getState().items,
    () => bookingStore.getState().items,
  );

  /* Получаем выбранную дату, чтобы показать ее в корзине. */
  const selectedDate = useSyncExternalStore(
    bookingStore.subscribe,
    () => bookingStore.getState().selectedDate,
    () => bookingStore.getState().selectedDate,
  );

  /* Считаем итоговую сумму по выбранным позициям. */
  const total = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );

  /* Проверяем, можно ли отправить заявку. */
  const canSendRequest = Boolean(selectedDate) && items.length > 0;

  /* Собираем текст заявки для отправки в мессенджеры. */
  const bookingMessage = buildBookingMessage({
    selectedDate,
    items,
    currency: "RUB",
  });

  /* Готовим ссылку для отправки в WhatsApp. */
  const whatsappLink = WHATSAPP_BASE_LINK
    ? withTextParam(WHATSAPP_BASE_LINK, bookingMessage)
    : "";

  /* Готовим ссылку для отправки в Telegram. */
  const telegramLink = TELEGRAM_SHARE_URL
    ? withTextParam(TELEGRAM_SHARE_URL, bookingMessage)
    : "";

  /* Обрабатываем удаление позиции из корзины. */
  const handleRemoveItem = (productId: string) => {
    bookingStore.getState().removeItem(productId);
  };

  /* Обрабатываем увеличение количества позиции в корзине. */
  const handleIncreaseItemQuantity = (productId: string) => {
    bookingStore.getState().increaseItemQuantity(productId);
  };

  /* Обрабатываем уменьшение количества позиции с минимумом в одну штуку. */
  const handleDecreaseItemQuantity = (productId: string) => {
    bookingStore.getState().decreaseItemQuantity(productId);
  };

  /* Обрабатываем полную очистку выбора с подтверждением. */
  const handleClearAll = () => {
    const shouldClear = window.confirm(
      "Вы уверены, что хотите сбросить выбор?",
    );
    if (!shouldClear) {
      return;
    }

    bookingStore.getState().clear();
  };

  /* Открываем WhatsApp с готовой заявкой. */
  const handleSendWhatsApp = () => {
    if (!canSendRequest || !whatsappLink) {
      return;
    }

    window.open(whatsappLink, "_blank", "noopener,noreferrer");
  };

  /* Открываем Telegram с текстом заявки. */
  const handleSendTelegram = () => {
    if (!canSendRequest) {
      return;
    }

    window.open(telegramLink, "_blank", "noopener,noreferrer");
  };

  return (
    <aside className={styles.section} aria-label="Корзина">
      <div className={styles.container}>
        <div className={styles.panel}>
          {/* Заголовок панели, выбранная дата и кнопка сброса. */}
          <div className={styles.header}>
            <div>
              <h2 className={styles.title}>Корзина</h2>
              <p className={styles.subtitle}>
                Проверьте выбранные услуги и итог.
              </p>
            </div>
            {/* Блок с датой и быстрым сбросом выбора. */}
            <div className={styles.headerActions}>
              <div className={styles.dateBadge}>
                {formatSelectedDate(selectedDate)}
              </div>
              <button
                type="button"
                className={styles.clearButton}
                onClick={handleClearAll}
                disabled={items.length === 0 && !selectedDate}
              >
                Сбросить выбор
              </button>
            </div>
          </div>

          {/* Список выбранных позиций или сообщение, что корзина пуста. */}
          <div className={styles.itemsList}>
            {items.length === 0 ? (
              <p className={styles.emptyText}>Пока ничего не выбрано.</p>
            ) : (
              items.map((item: CartItem) => (
                <div key={item.product.id} className={styles.itemRow}>
                  <div className={styles.itemInfo}>
                    <span className={styles.itemName}>{item.product.name}</span>
                    <span className={styles.itemMeta}>
                      {item.quantity} × {formatMoney(item.product.price, "RUB")}
                    </span>
                  </div>
                  <div className={styles.itemTotal}>
                    {formatMoney(item.product.price * item.quantity, "RUB")}
                  </div>
                  {/* Управление количеством и удаление позиции из корзины. */}
                  <div className={styles.itemActions}>
                    <div className={styles.quantityControl}>
                      <button
                        type="button"
                        className={styles.quantityButton}
                        onClick={() => handleDecreaseItemQuantity(item.product.id)}
                        disabled={item.quantity <= 1}
                        aria-label={`Уменьшить количество ${item.product.name}`}
                      >
                        -
                      </button>
                      <span className={styles.quantityValue}>{item.quantity}</span>
                      <button
                        type="button"
                        className={styles.quantityButton}
                        onClick={() => handleIncreaseItemQuantity(item.product.id)}
                        aria-label={`Увеличить количество ${item.product.name}`}
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      className={styles.removeButton}
                      onClick={() => handleRemoveItem(item.product.id)}
                    >
                      Убрать
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Итоговая сумма по корзине. */}
          <div className={styles.summary}>
            <div className={styles.totalRow}>
              <span className={styles.totalLabel}>Итого</span>
              <span className={styles.totalValue}>
                {formatMoney(total, "RUB")}
              </span>
            </div>
            {/* Кнопки отправки заявки в мессенджеры. */}
            <div className={styles.actionRow}>
              <button
                type="button"
                className={`${styles.actionButton} ${styles.telegramButton}`}
                onClick={handleSendTelegram}
                disabled={!canSendRequest}
              >
                Отправить в Telegram
              </button>
              <button
                type="button"
                className={`${styles.actionButton} ${styles.whatsappButton}`}
                onClick={handleSendWhatsApp}
                disabled={!canSendRequest || !whatsappLink}
              >
                Отправить в WhatsApp
              </button>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
