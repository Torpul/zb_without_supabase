/*
 Этот файл определяет каталог услуг и аренды для бронирования.
 Он показывает категории и карточки товаров из базы.
 Он позволяет добавить товар в корзину, менять количество и убирать позицию.
*/
"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";

import { bookingStore } from "@/store/bookingStore";
import type { Product, ProductCategory } from "@/types/booking";

import ProductCard from "@/components/booking/ProductCard";
import styles from "@/components/booking/ProductCatalog.module.css";

/* Описание секции каталога для одной категории. */
type CategoryGroup = {
  id: string;
  name: string;
  products: Product[];
};

/* Описание категории, полученной из базы. */
type RawCategoryItem = {
  id: string;
  code: string;
  label: string;
  sort_index: number;
};

/* Категория может прийти как объект, массив или пустое значение. */
type RawCategory = RawCategoryItem | RawCategoryItem[] | null;

type RawProduct = {
  id: string;
  name: string;
  price: number | string | null;
  type: "service" | "rental" | string;
  description: string | null;
  options: string[] | string | null;
  image_url: string | null;
  active: boolean | null;
  category: RawCategory;
};

/* Приводим цену к числу, чтобы корректно считать суммы. */
const toSafeNumber = (value: number | string | null | undefined) => {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value;
  }

  const parsed = Number(value ?? 0);
  return Number.isFinite(parsed) ? parsed : 0;
};

/* Приводим список опций к массиву строк. */
const normalizeOptions = (value: string[] | string | null | undefined) => {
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

/* Приводим категорию к безопасному виду для вывода. */
const normalizeCategory = (value: RawCategory): ProductCategory => {
  /* Если пришел список, берем первую доступную категорию. */
  const category = Array.isArray(value) ? value[0] : value;

  return {
    id: category?.id ?? "uncategorized",
    code: category?.code ?? "uncategorized",
    label: category?.label ?? "Прочее",
    sort_index: category?.sort_index ?? 999,
  };
};

/* Каталог услуг и аренды с группировкой по категориям. */
export default function ProductCatalog() {
  /* Храним список товаров для каталога. */
  const [products, setProducts] = useState<Product[]>([]);
  /* Храним состояние загрузки каталога. */
  const [isLoading, setIsLoading] = useState(true);
  /* Храним ошибку загрузки, чтобы показать ее на экране. */
  const [loadError, setLoadError] = useState<string | null>(null);
  /* Запоминаем, какие категории сейчас открыты или свернуты. */
  const [openCategories, setOpenCategories] = useState<Record<string, boolean>>(
    {},
  );

  /* Получаем выбранные позиции, чтобы показывать статус в карточках. */
  const items = useSyncExternalStore(
    bookingStore.subscribe,
    () => bookingStore.getState().items,
    () => bookingStore.getState().items,
  );

  /* Когда каталог появляется на странице, загружаем данные через защищенный прокси. */
  useEffect(() => {
    let isActive = true;

    const loadProducts = async () => {
      try {
        setIsLoading(true);
        setLoadError(null);

        // Временно: пустые данные для теста
        const data: RawProduct[] = [];

        const normalized = (data ?? []).map((row: RawProduct) => ({
          id: row.id as string,
          name: row.name as string,
          price: toSafeNumber(row.price),
          type: (row.type === "rental" ? "rental" : "service") as
            | "rental"
            | "service",
          description: (row.description as string) ?? null,
          options: normalizeOptions(row.options),
          image_url: (row.image_url as string) ?? null,
          active: Boolean(row.active),
          category: normalizeCategory(row.category),
        }));

        if (isActive) {
          setProducts(normalized);
        }
      } catch (err) {
        if (isActive) {
          setLoadError("Не удалось загрузить каталог. Попробуйте позже.");
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    loadProducts();

    return () => {
      isActive = false;
    };
  }, []);

  /* Собираем количество по каждому товару для карточек каталога. */
  const quantitiesInCart = new Map(
    items.map((item) => [item.product.id, item.quantity]),
  );

  /* Формируем список категорий для вывода на экран. */
  const categories: CategoryGroup[] = useMemo(() => {
    const grouped = products.reduce<
      Record<string, { category: ProductCategory; products: Product[] }>
    >((acc, product) => {
      const key = product.category.id;

      if (!acc[key]) {
        acc[key] = { category: product.category, products: [] };
      }

      acc[key].products.push(product);
      return acc;
    }, {});

    return Object.values(grouped)
      .sort((a, b) => {
        if (a.category.sort_index !== b.category.sort_index) {
          return a.category.sort_index - b.category.sort_index;
        }

        return a.category.label.localeCompare(b.category.label);
      })
      .map((group) => ({
        id: group.category.id,
        name: group.category.label,
        products: group.products,
      }));
  }, [products]);

  /* После загрузки товаров открываем первую категорию и сохраняем выбор пользователя. */
  useEffect(() => {
    setOpenCategories((prev) => {
      const categoryIds = categories.map((category) => category.id);
      const next: Record<string, boolean> = {};
      let hasChanges = Object.keys(prev).length !== categoryIds.length;

      categoryIds.forEach((id) => {
        if (Object.prototype.hasOwnProperty.call(prev, id)) {
          next[id] = prev[id];
          return;
        }

        next[id] = false;
        hasChanges = true;
      });

      return hasChanges ? next : prev;
    });
  }, [categories]);

  /* Обрабатываем добавление товара в корзину по кнопке. */
  const handleAddProduct = (product: Product) => {
    bookingStore.getState().addItem(product);
  };

  /* Обрабатываем удаление товара из корзины по кнопке. */
  const handleRemoveProduct = (productId: string) => {
    bookingStore.getState().removeItem(productId);
  };

  /* Обрабатываем увеличение количества товара по кнопке в карточке. */
  const handleIncreaseProductQuantity = (productId: string) => {
    bookingStore.getState().increaseItemQuantity(productId);
  };

  /* Обрабатываем уменьшение количества товара по кнопке в карточке. */
  const handleDecreaseProductQuantity = (productId: string) => {
    bookingStore.getState().decreaseItemQuantity(productId);
  };

  /* Переключаем категорию между открытым и свернутым видом по клику. */
  const handleToggleCategory = (categoryId: string) => {
    setOpenCategories((prev) => ({
      ...prev,
      [categoryId]: !(prev[categoryId] ?? false),
    }));
  };

  return (
    <section className={styles.section} aria-label="Каталог услуг">
      <div className={styles.container}>
        <header className={styles.catalogHeader}>
          <div className={styles.heading}>
            <h1 className={styles.title}>Каталог услуг и аренды</h1>
            <p className={styles.subtitle}>
              Нажмите на категорию, чтобы сразу увидеть, какие позиции в нее
              входят.
            </p>
          </div>
          <p className={styles.summary}>
            {categories.length} категорий • {products.length} позиций
          </p>
        </header>

        {/* Служебные сообщения о загрузке или ошибке. */}
        <div className={styles.statusRow}>
          {isLoading ? (
            <p className={styles.loadingText}>Загружаем каталог...</p>
          ) : null}
          {loadError ? <p className={styles.errorText}>{loadError}</p> : null}
        </div>

        {/* Секции каталога по категориям. */}
        <div className={styles.categories}>
          {categories.map((group) => {
            /* Определяем, открыта ли текущая категория. */
            const isOpen = openCategories[group.id] ?? false;
            const contentId = `category-${group.id}`;
            const triggerId = `category-trigger-${group.id}`;
            const serviceCount = group.products.filter(
              (product) => product.type === "service",
            ).length;
            const rentalCount = group.products.length - serviceCount;
            const typeSummary =
              serviceCount > 0 && rentalCount > 0
                ? `${serviceCount} услуг • ${rentalCount} аренд`
                : serviceCount > 0
                  ? `${serviceCount} услуг`
                  : `${rentalCount} аренд`;

            return (
              <div
                key={group.id}
                className={`${styles.categoryBlock} ${
                  isOpen ? styles.categoryBlockOpen : ""
                }`}
              >
                <h3 className={styles.categoryTitle}>
                  <button
                    id={triggerId}
                    type="button"
                    className={styles.categoryTrigger}
                    aria-expanded={isOpen}
                    aria-controls={contentId}
                    aria-label={
                      isOpen
                        ? `Свернуть категорию ${group.name}`
                        : `Развернуть категорию ${group.name}`
                    }
                    onClick={() => handleToggleCategory(group.id)}
                  >
                    <span className={styles.categoryMain}>
                      <span className={styles.categoryName}>{group.name}</span>
                      <span className={styles.categoryMeta}>
                        <span className={styles.categoryHint}>{typeSummary}</span>
                        <span className={styles.categoryCount}>
                          {group.products.length} позиций
                        </span>
                      </span>
                    </span>

                    <span className={styles.categoryIndicatorGroup} aria-hidden="true">
                      <span className={styles.categoryIndicatorLabel}>
                        {isOpen ? "Свернуть" : "Открыть"}
                      </span>
                      <span className={styles.categoryIndicator}>
                        <svg
                          className={`${styles.categoryChevron} ${
                            !isOpen ? styles.categoryChevronClosed : ""
                          }`}
                          viewBox="0 0 24 14"
                          focusable="false"
                        >
                          <path d="M2 12L12 2L22 12" />
                        </svg>
                      </span>
                    </span>
                  </button>
                </h3>

                {/* Карточки категории видны только когда категория открыта. */}
                <div
                  id={contentId}
                  role="region"
                  aria-labelledby={triggerId}
                  className={styles.categoryPanel}
                  hidden={!isOpen}
                >
                  <div className={styles.cardsGrid}>
                    {group.products.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        quantity={quantitiesInCart.get(product.id) ?? 0}
                        onAdd={handleAddProduct}
                        onIncreaseQuantity={handleIncreaseProductQuantity}
                        onDecreaseQuantity={handleDecreaseProductQuantity}
                        onRemove={handleRemoveProduct}
                      />
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Сообщение для случая, когда в каталоге нет товаров. */}
        {!isLoading && !loadError && categories.length === 0 ? (
          <p className={styles.emptyState}>
            Сейчас нет доступных позиций. Мы можем подготовить подборку вручную.
          </p>
        ) : null}
      </div>
    </section>
  );
}