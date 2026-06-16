/*
 Этот файл определяет верхнюю навигацию сайта.
 Он показывает логотип, ссылки на разделы и кнопку корзины.
 Он позволяет перейти по разделам, открыть корзину и меню на мобильных.
*/
"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import { bookingStore, hydrateBookingStore } from "@/store/bookingStore";

import styles from "./Navbar.module.css";

type NavItem = {
  label: string;
  href: string;
};

/* Список разделов для основной навигации. */
const NAV: NavItem[] = [
  { label: "Главная", href: "/" },
  { label: "Услуги и цены", href: "/PricesAndServices" },
  { label: "Контакты", href: "/contacts" },
];

/* Верхняя навигация сайта с меню и корзиной. */
export default function Navbar() {
  /* Получаем текущий путь, чтобы подсветить активный пункт. */
  const pathname = usePathname();
  /* Храним состояние мобильного меню. */
  const [open, setOpen] = useState(false);
  /* Храним состояние скролла для изменения фона. */
  const [scrolled, setScrolled] = useState(false);

  /* Подгружаем сохраненную корзину и дату после появления шапки. */
  useEffect(() => {
    hydrateBookingStore();
  }, []);

  /* Получаем выбранные товары, чтобы показать количество в корзине. */
  const items = useSyncExternalStore(
    bookingStore.subscribe,
    () => bookingStore.getState().items,
    () => bookingStore.getState().items,
  );

  const cartCount = items.length;
  /* Запоминаем предыдущее количество, чтобы отследить увеличение. */
  const previousCartCount = useRef(cartCount);
  /* Храним признак короткой анимации корзины. */
  const [isCartBouncing, setIsCartBouncing] = useState(false);
  /* Храним таймер, чтобы вовремя выключать анимацию. */
  const cartBounceTimer = useRef<number | null>(null);
  /* Запоминаем текущую позицию страницы, чтобы вернуть её после закрытия меню. */
  const scrollLockPosition = useRef(0);
  /* Запоминаем стили тела страницы, чтобы вернуть их после закрытия меню. */
  const bodyStyleSnapshot = useRef<{
    overflow: string;
    position: string;
    top: string;
    left: string;
    right: string;
    width: string;
  } | null>(null);

  /* Определяем активный пункт меню по текущему пути. */
  const activeHref = useMemo(() => {
    const exact = NAV.find((i) => i.href === pathname)?.href;
    if (exact) return exact;

    const match = NAV.filter((i) => i.href !== "/").find((i) =>
      pathname?.startsWith(i.href),
    );

    return match?.href ?? null;
  }, [pathname]);

  /* Определяем, находится ли пользователь в разделе корзины. */
  const isCartActive = useMemo(() => {
    return pathname === "/booking" || pathname?.startsWith("/booking/");
  }, [pathname]);

  /* Отслеживаем скролл, чтобы менять фон шапки. */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Закрываем меню при переходе на другой раздел. */
  useEffect(() => {
    if (open) {
      setOpen(false);
    }
  }, [pathname]);

  /* Фиксируем страницу, чтобы меню не уезжало при свайпе. */
  useEffect(() => {
    if (!open) return;

    const body = document.body;

    bodyStyleSnapshot.current = {
      overflow: body.style.overflow,
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      width: body.style.width,
    };

    scrollLockPosition.current = window.scrollY;

    body.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = `-${scrollLockPosition.current}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";

    return () => {
      const snapshot = bodyStyleSnapshot.current;
      if (snapshot) {
        body.style.overflow = snapshot.overflow;
        body.style.position = snapshot.position;
        body.style.top = snapshot.top;
        body.style.left = snapshot.left;
        body.style.right = snapshot.right;
        body.style.width = snapshot.width;
      } else {
        body.style.overflow = "";
        body.style.position = "";
        body.style.top = "";
        body.style.left = "";
        body.style.right = "";
        body.style.width = "";
      }

      window.scrollTo(0, scrollLockPosition.current);
      bodyStyleSnapshot.current = null;
    };
  }, [open]);

  /* Запускаем короткую анимацию, когда количество в корзине увеличилось. */
  useEffect(() => {
    if (cartCount > previousCartCount.current) {
      if (cartBounceTimer.current) {
        window.clearTimeout(cartBounceTimer.current);
      }

      setIsCartBouncing(false);
      window.requestAnimationFrame(() => {
        setIsCartBouncing(true);
      });

      cartBounceTimer.current = window.setTimeout(() => {
        setIsCartBouncing(false);
      }, 380);
    }

    previousCartCount.current = cartCount;
  }, [cartCount]);

  /* Убираем таймер, если компонент исчезает со страницы. */
  useEffect(() => {
    return () => {
      if (cartBounceTimer.current) {
        window.clearTimeout(cartBounceTimer.current);
      }
    };
  }, []);

  /* Переключаем состояние мобильного меню. */
  const handleToggleMenu = () => {
    setOpen((value) => !value);
  };

  /* Закрываем мобильное меню. */
  const handleCloseMenu = () => {
    setOpen(false);
  };

  return (
    <header
      className={`${styles.headerNav} ${scrolled ? styles.headerScrolled : ""}`}
    >
      <div className={styles.container}>
        <div className={styles.bar}>
          {/* Логотип и ссылка на главную. */}
          <Link
            href="/"
            className={styles.logo}
            aria-label="Zolotaya Svadba — на главную"
          >
            <Image
              src="/LogoPc.png"
              alt="Zolotaya Svadba"
              width={250}
              height={64}
              className={styles.logoImageDesktop}
              priority
            />
            <Image
              src="/LogoMb.png"
              alt="Zolotaya Svadba"
              width={140}
              height={64}
              className={styles.logoImageMobile}
              priority
            />
          </Link>

          {/* Основное меню с разделами сайта. */}
          <nav className={styles.nav} aria-label="Главная навигация">
            {NAV.map((item) => {
              const isActive = item.href === activeHref;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`${styles.link} ${isActive ? styles.active : ""}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Правая зона с корзиной и кнопкой меню. */}
          <div className={styles.actions}>
            {/* Кнопка корзины с иконкой и количеством выбранных товаров. */}
            <Link
              href="/booking"
              className={`${styles.cartButton} ${
                isCartActive ? styles.cartButtonActive : ""
              }`}
              aria-label={
                cartCount > 0 ? `Корзина, ${cartCount} позиций` : "Корзина"
              }
            >
              <span
                className={`${styles.cartIcon} ${
                  isCartBouncing ? styles.cartBouncing : ""
                }`}
                aria-hidden="true"
              >
                <svg viewBox="0 0 24 24" focusable="false">
                  <path
                    d="M6 6h14l-1.4 8.2a2 2 0 0 1-2 1.6H9.1a2 2 0 0 1-2-1.6L5 3H3"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="10" cy="19" r="1.6" fill="currentColor" />
                  <circle cx="17" cy="19" r="1.6" fill="currentColor" />
                </svg>
              </span>
              {cartCount > 0 ? (
                <span className={styles.cartBadge}>{cartCount}</span>
              ) : null}
            </Link>

            <button
              type="button"
              className={styles.burger}
              aria-label={open ? "Закрыть меню" : "Открыть меню"}
              aria-expanded={open}
              onClick={handleToggleMenu}
            >
              <span
                className={`${styles.burgerLine} ${open ? styles.burgerTop : ""}`}
              />
              <span
                className={`${styles.burgerLine} ${open ? styles.burgerMid : ""}`}
              />
              <span
                className={`${styles.burgerLine} ${open ? styles.burgerBot : ""}`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Выезжающее мобильное меню. */}
      <div
        className={`${styles.drawer} ${open ? styles.drawerOpen : ""}`}
        role="dialog"
        aria-label="Мобильное меню"
      >
        <div className={styles.drawerInner}>
          <div className={styles.drawerHead}>
            <span className={styles.drawerTitle}>Меню</span>
            <button
              className={styles.drawerClose}
              onClick={handleCloseMenu}
              aria-label="Закрыть"
            >
              ×
            </button>
          </div>

          <div className={styles.drawerLinks}>
            {NAV.map((item) => {
              const isActive = item.href === activeHref;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`${styles.drawerLink} ${
                    isActive ? styles.drawerActive : ""
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className={styles.drawerFooter}>
            <Link href="/booking" className={styles.drawerCta}>
              Перейти к корзине
            </Link>
            <p className={styles.drawerNote}>Фото • Видео • Дрон • Авто</p>
          </div>
        </div>
      </div>

      {/* Затемнение фона при открытом меню. */}
      {open ? (
        <button
          className={styles.backdrop}
          aria-label="Закрыть меню"
          onClick={handleCloseMenu}
        />
      ) : null}
    </header>
  );
}
