/*
 Слайдер отзывов.
*/
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./ReviewsSlider.module.css";

type Review = {
  id: number;
  name: string;
  text: string;
};

/* Отзывы сюда. */
const REVIEWS: Review[] = [
  {
    id: 1,
    name: "alisa.baka",
    text: "Получили видео со свадьбы, столько эмоций от просмотра... Словами не передать! Работа была проделана качественно, профессионально, а главное с душой. Видео студия - ZOLOTAYA SVADBA не упустили ни одного важного момента свадьбы! Качество съемки на высшем уровне!!! Удачно подобрана музыка! Благодаря вашему творческому подходу и любви к своему делу у нас есть замечательная память о нашем дне! Спасибо Вам большое! Это именно те самые профессионалы - которым стоит доверить самые ценные моменты! Вы - лучшие! Дел рез хийл шун)",
  },
  {
    id: 2,
    name: "Аноним",
    text: "Ассаламу Алейкум! Хотим поблагодорить команду ЗОЛОТАЯ СВАДЬБА за такую качественную, добросовестную и ускоренную работу, которую проделали за таккие короткие сроки и на все 200%. А такакже весь коллектив был очень понимающим, спокойным! Говорим то, что действительно есть, а не для красноречия! Аллах аьтто бойла шу! Дала кхиамашкахь сов дохийла!",
  },
];

export default function ReviewsSlider() {
  const [isMobile, setIsMobile] = useState(false);
  const [current, setCurrent] = useState(0);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const visibleCount = isMobile ? 1 : 3;
  const maxIndex = Math.max(0, REVIEWS.length - visibleCount);


  useEffect(() => {
    setCurrent((prev) => Math.min(prev, maxIndex));
  }, [maxIndex]);

  const handlePrev = useCallback(() => {
    setCurrent((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  const handleNext = useCallback(() => {
    setCurrent((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  /*useEffect(() => {
    const t = setInterval(handleNext, 5000);
    return () => clearInterval(t);
  }, [handleNext]);*/

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) diff > 0 ? handleNext() : handlePrev();
    touchStartX.current = null;
  };

  return (
    <div className={styles.wrapper}>
      <button className={`${styles.navBtn} ${styles.navLeft}`} onClick={handlePrev} aria-label="Назад">‹</button>

      <div className={styles.viewport} onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
        <div
          className={styles.track}
          style={{ transform: `translateX(calc(-${current * (100 / visibleCount)}% - ${current * 16 / visibleCount}px))` }}
        >
          {REVIEWS.map((r) => (
            <div
              key={r.id}
              className={styles.card}
              style={{ width: `calc(${100 / visibleCount}% - ${16 * (visibleCount - 1) / visibleCount}px)` }}
            >
              <span className={styles.quote}>&ldquo;</span>
              <p className={styles.text}>{r.text}</p>
              <span className={styles.name}>— {r.name}</span>
            </div>
          ))}
        </div>
      </div>

      <button className={`${styles.navBtn} ${styles.navRight}`} onClick={handleNext} aria-label="Вперёд">›</button>

      <div className={styles.dots}>
        {Array.from({ length: maxIndex + 1 }).map((_, i) => (
          <button
            key={i}
            className={`${styles.dot} ${i === current ? styles.dotActive : ""}`}
            onClick={() => setCurrent(i)}
            aria-label={`Слайд ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
