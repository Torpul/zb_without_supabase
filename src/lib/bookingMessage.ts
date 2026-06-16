import type { CartItem } from "@/types/booking";

type BookingMessageInput = {
  selectedDate: string | null;
  items: CartItem[];
  currency?: string;
  note?: string;
};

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

const formatSelectedDate = (value: string | null) => {
  if (!value) {
    return "не выбрана";
  }

  const safeDate = new Date(`${value}T00:00:00`);

  if (Number.isNaN(safeDate.getTime())) {
    return "не выбрана";
  }

  return safeDate.toLocaleDateString("ru-RU", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
};

const buildItemsSection = (items: CartItem[], currency: string) => {
  if (items.length === 0) {
    return "- нет";
  }

  return items
    .map((item) => {
      const lineTotal = item.product.price * item.quantity;
      return `- ${item.product.name} ×${item.quantity} (${formatMoney(
        lineTotal,
        currency
      )})`;
    })
    .join("\n");
};

export const buildBookingMessage = ({
  selectedDate,
  items,
  currency = "RUB",
  note,
}: BookingMessageInput) => {
  const total = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const lines = [
    "Заявка на бронирование",
    `Дата: ${formatSelectedDate(selectedDate)}`,
    "Услуги:",
    buildItemsSection(items, currency),
    `Итого: ${formatMoney(total, currency)}`,
  ];

  if (note) {
    lines.push(`Комментарий: ${note}`);
  }

  return lines.join("\n");
};
