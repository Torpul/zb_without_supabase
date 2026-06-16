/*
 Этот файл определяет карточку услуги или аренды.
 Он показывает фото, название, тип, цену и текущее количество в корзине.
 Он позволяет добавить товар, менять его количество и убирать позицию.
*/
"use client";

import type { SyntheticEvent } from "react";
import type { Product } from "@/types/booking";

import styles from "./ProductCard.module.css";

type ProductCardProps = {
  product: Product;
  quantity: number;
  onAdd: (product: Product) => void;
  onIncreaseQuantity: (productId: string) => void;
  onDecreaseQuantity: (productId: string) => void;
  onRemove: (productId: string) => void;
};

/* Форматируем цену, чтобы она выглядела аккуратно. */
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

/* Карточка одного товара в каталоге. */
export default function ProductCard({
  product,
  quantity,
  onAdd,
  onIncreaseQuantity,
  onDecreaseQuantity,
  onRemove,
}: ProductCardProps) {
  /* Проверяем, выбран ли товар, чтобы показать нужные кнопки. */
  const inCart = quantity > 0;
  /* Подготавливаем подпись типа товара для карточки. */
  const typeLabel = product.type === "service" ? "Услуга" : "Аренда";
  /* Подготавливаем подпись категории для карточки. */
  const categoryLabel = product.category.label || "Прочее";
  /* Подготавливаем цену для показа. */
  const priceLabel = formatMoney(product.price, "RUB");
  /* Готовим список опций, если они есть. */
  const optionsList = product.options ?? [];

  /* Подставляем заглушку, если фото не открылось на устройстве. */
  const handleImageError = (event: SyntheticEvent<HTMLImageElement>) => {
    const target = event.currentTarget;

    if (target.dataset.fallbackApplied === "true") {
      return;
    }

    target.dataset.fallbackApplied = "true";
    target.src = "/LogoMb.png";
  };

  /* Обрабатываем нажатие на кнопку добавления. */
  const handleAddClick = () => {
    onAdd(product);
  };

  /* Обрабатываем удаление товара из корзины. */
  const handleRemoveClick = () => {
    onRemove(product.id);
  };

  /* Увеличиваем количество товара по кнопке плюс. */
  const handleIncreaseQuantityClick = () => {
    onIncreaseQuantity(product.id);
  };

  /* Уменьшаем количество товара по кнопке минус. */
  const handleDecreaseQuantityClick = () => {
    onDecreaseQuantity(product.id);
  };

  return (
    <article className={styles.card}>
      {/* Обложка с фото товара или аккуратной заглушкой. */}
      <div className={styles.media}>
        <img
          className={styles.image}
          src={product.image_url ? product.image_url : "/LogoMb.png"}
          alt={product.name}
          onError={handleImageError}
          loading="lazy"
        />

        {inCart ? (
          <span className={styles.quantityBadge}>В корзине: {quantity}</span>
        ) : null}
      </div>

      {/* Основная информация о товаре. */}
      <div className={styles.body}>
        <div className={styles.metaRow}>
          <span className={styles.category}>{categoryLabel}</span>
          <span className={styles.type}>{typeLabel}</span>
        </div>
        <h3 className={styles.title}>{product.name}</h3>

        <div className={styles.priceRow}>
          <span className={styles.price}>{priceLabel}</span>
        </div>
        {/* Короткое описание услуги или аренды. */}
        {product.description ? (
          <p className={styles.description}>{product.description}</p>
        ) : null}

        {/* Список опций, если он задан в базе. */}
        {optionsList.length > 0 ? (
          <ul className={styles.optionsList}>
            {optionsList.map((option, index) => (
              <li
                key={`${product.id}-option-${index}`}
                className={styles.optionItem}
              >
                {option}
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      {/* Кнопка добавления или блок управления количеством. */}
      <div className={styles.actions}>
        {inCart ? (
          <>
            {/* Кнопки минус и плюс меняют количество, но не ниже единицы. */}
            <div className={styles.quantityRow}>
              <button
                type="button"
                className={styles.quantityButton}
                onClick={handleDecreaseQuantityClick}
                disabled={quantity <= 1}
                aria-label={`Уменьшить количество ${product.name}`}
              >
                -
              </button>
              <span className={styles.quantityValue}>{quantity}</span>
              <button
                type="button"
                className={styles.quantityButton}
                onClick={handleIncreaseQuantityClick}
                aria-label={`Увеличить количество ${product.name}`}
              >
                +
              </button>
            </div>
            <button
              type="button"
              className={styles.removeButton}
              onClick={handleRemoveClick}
            >
              Убрать из корзины
            </button>
          </>
        ) : (
          <button
            type="button"
            className={styles.addButton}
            onClick={handleAddClick}
          >
            Добавить в корзину
          </button>
        )}
      </div>
    </article>
  );
}
