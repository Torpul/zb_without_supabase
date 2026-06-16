/*
 Этот файл определяет нижнюю часть сайта.
 Он показывает копирайт и быстрые ссылки на основные разделы.
 Он позволяет перейти к услугам и бронированию.
*/
"use client";
import styles from "./Footer.module.css";

/* Нижняя часть страницы с копирайтом и ссылками. */

export default function OurFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Основная строка с копирайтом и быстрыми ссылками. */}
        <div className={styles.footerRow}>
          {/* Бренд и текущий год. */}
          <div className={styles.footerBrand}>
            © {new Date().getFullYear()} Zolotaya Svadba
          </div>
          {/* Ссылки на ключевые разделы. */}
          <div className={styles.footerLinks}>
            <a href="/">Главная</a>
            <a href="/PricesAndServices">Услуги и цены</a>
            <a href="/booking">Бронирование</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
