/*
 Этот файл хранит состояние бронирования для страницы.
 Он запоминает выбранную дату и товары в корзине.
 Он восстанавливает выбор после перезагрузки страницы.
*/
import { createStore } from "zustand/vanilla";

import type { CartItem, Product, ProductCategory } from "@/types/booking";

type BookingStoreState = {
  selectedDate: string | null;
  items: CartItem[];
  setDate: (date: string | null) => void;
  addItem: (product: Product) => void;
  increaseItemQuantity: (productId: string) => void;
  decreaseItemQuantity: (productId: string) => void;
  removeItem: (productId: string) => void;
  clear: () => void;
};

type BookingStoreSnapshot = Pick<BookingStoreState, "selectedDate" | "items">;

/* Ключ для сохранения выбора в браузере. */
const STORAGE_KEY = "booking-store-v1";

/* Проверяем, можно ли использовать локальное хранилище браузера. */
const getStorage = () => {
  if (typeof window === "undefined") {
    return null;
  }

  return window.localStorage;
};

/* Приводим список опций к массиву строк. */
const normalizeOptions = (value: unknown): string[] | null => {
  if (Array.isArray(value)) {
    const cleaned = value
      .map((item) => (typeof item === "string" ? item.trim() : ""))
      .filter(Boolean);
    return cleaned.length > 0 ? cleaned : null;
  }

  if (typeof value === "string") {
    const cleaned = value
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean);
    return cleaned.length > 0 ? cleaned : null;
  }

  return null;
};

/* Приводим категорию товара к понятному виду. */
const normalizeCategory = (
  value: unknown,
  legacyLabel?: unknown,
  legacyCode?: unknown
): ProductCategory => {
  if (value && typeof value === "object") {
    const category = value as Partial<ProductCategory>;
    return {
      id: category.id ?? "uncategorized",
      code: category.code ?? "uncategorized",
      label: category.label ?? "Прочее",
      sort_index: typeof category.sort_index === "number" ? category.sort_index : 999,
    };
  }

  const label =
    (typeof legacyLabel === "string" && legacyLabel.trim()) ||
    (typeof legacyCode === "string" && legacyCode.trim()) ||
    "Прочее";
  const code =
    (typeof legacyCode === "string" && legacyCode.trim()) || "uncategorized";

  return {
    id: "legacy",
    code,
    label,
    sort_index: 999,
  };
};

/* Приводим товар к безопасному виду перед сохранением в корзину. */
const normalizeProduct = (value: unknown): Product | null => {
  if (!value || typeof value !== "object") {
    return null;
  }

  const product = value as Partial<Product> & {
    category_label?: unknown;
    category?: unknown;
  };

  const price = Number(product.price ?? 0);

  if (!product.id || !product.name) {
    return null;
  }

  return {
    id: product.id,
    name: product.name,
    price: Number.isFinite(price) ? price : 0,
    type: product.type === "rental" ? "rental" : "service",
    category: normalizeCategory(
      product.category,
      (product as { category_label?: unknown }).category_label,
      (product as { category?: unknown }).category
    ),
    description: product.description ?? null,
    options: normalizeOptions(product.options),
    image_url: product.image_url ?? null,
    active: product.active !== false,
  };
};

/* Приводим сохраненную корзину к безопасному формату. */
const normalizeItems = (value: unknown): CartItem[] => {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .map((item) => {
      if (!item || typeof item !== "object") {
        return null;
      }

      const product = normalizeProduct((item as CartItem).product);

      if (!product) {
        return null;
      }

      /* Возвращаем безопасное количество не меньше единицы. */
      const rawQuantity = Number((item as Partial<CartItem>).quantity ?? 1);
      const quantity =
        Number.isFinite(rawQuantity) && rawQuantity >= 1
          ? Math.floor(rawQuantity)
          : 1;

      return {
        product,
        quantity,
      } as CartItem;
    })
    .filter((item): item is CartItem => Boolean(item));
};

/* Готовим сохраненные данные для подгрузки из браузера. */
const loadPersistedState = (): BookingStoreSnapshot => {
  const storage = getStorage();

  if (!storage) {
    return { selectedDate: null, items: [] };
  }

  try {
    const raw = storage.getItem(STORAGE_KEY);

    if (!raw) {
      return { selectedDate: null, items: [] };
    }

    const parsed = JSON.parse(raw) as {
      selectedDate?: unknown;
      items?: unknown;
    };

    return {
      selectedDate: typeof parsed.selectedDate === "string" ? parsed.selectedDate : null,
      items: normalizeItems(parsed.items),
    };
  } catch {
    return { selectedDate: null, items: [] };
  }
};

/* Сохраняем выбор пользователя после любых изменений. */
const savePersistedState = (state: BookingStoreState) => {
  const storage = getStorage();

  if (!storage) {
    return;
  }

  const payload = {
    selectedDate: state.selectedDate,
    items: state.items,
  };

  storage.setItem(STORAGE_KEY, JSON.stringify(payload));
};

/* Стартовые значения для первого показа страницы. */
const DEFAULT_STATE: BookingStoreSnapshot = {
  selectedDate: null,
  items: [],
};

/* Запоминаем, что сохраненные данные уже были подгружены. */
let hasHydrated = false;

/* Хранилище выбора даты и корзины для всего потока бронирования. */
export const bookingStore = createStore<BookingStoreState>()((set) => ({
  selectedDate: DEFAULT_STATE.selectedDate,
  items: DEFAULT_STATE.items,
  setDate: (date) => set({ selectedDate: date }),
  addItem: (product) =>
    set((state) => {
      const existing = state.items.find(
        (item) => item.product.id === product.id
      );

      if (existing) {
        return state;
      }

      return {
        items: [...state.items, { product, quantity: 1 }],
      };
    }),
  /* Увеличиваем количество конкретной позиции по нажатию на плюс. */
  increaseItemQuantity: (productId) =>
    set((state) => ({
      items: state.items.map((item) =>
        item.product.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ),
    })),
  /* Уменьшаем количество, но не даем опуститься ниже единицы. */
  decreaseItemQuantity: (productId) =>
    set((state) => ({
      items: state.items.map((item) => {
        if (item.product.id !== productId) {
          return item;
        }

        return {
          ...item,
          quantity: Math.max(1, item.quantity - 1),
        };
      }),
    })),
  removeItem: (productId) =>
    set((state) => ({
      items: state.items.filter((item) => item.product.id !== productId),
    })),
  clear: () => set({ selectedDate: null, items: [] }),
}));

/* Подгружаем сохраненную корзину после первого появления интерфейса. */
export const hydrateBookingStore = () => {
  if (typeof window === "undefined") {
    return;
  }

  if (hasHydrated) {
    return;
  }

  hasHydrated = true;

  const current = bookingStore.getState();

  if (current.items.length > 0 || current.selectedDate) {
    return;
  }

  const persisted = loadPersistedState();
  bookingStore.setState({
    selectedDate: persisted.selectedDate,
    items: persisted.items,
  });
};

/* Подписываемся на изменения, чтобы сохранять их в браузере. */
if (typeof window !== "undefined") {
  bookingStore.subscribe((state) => {
    savePersistedState(state);
  });
}
