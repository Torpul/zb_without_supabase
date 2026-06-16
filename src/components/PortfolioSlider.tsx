/*
 Слайдер портфолио с видео из Supabase Storage.
 На весь экран, автозапуск без звука, стрелки по бокам, индикаторы снизу.
 При появлении на экране — автопрокрутка на весь экран.
*/
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./PortfolioSlider.module.css";

type Video = {
  id: string;
  src: string;
  title: string;
};

const VIDEOS: Video[] = [
  {
    id: "1",
    src: "",
    title: "Свадьба 1",
  },
  {
    id: "2",
    src: "",
    title: "Свадьба 2",
  },
  {
    id: "3",
    src: "",
    title: "Свадьба 3",
  },
  {
    id: "4",
    src: "",
    title: "Свадьба 4",
  },
];

export default function PortfolioSlider() {
  const [current, setCurrent] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const hasSnapped = useRef(false);
  const total = VIDEOS.length;

  /* Автопрокрутка когда секция появляется на 30% экрана. */
  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting && !hasSnapped.current) {
          hasSnapped.current = true;
          wrapper.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        /* Сбрасываем флаг когда секция уходит с экрана. */
        if (!entry.isIntersecting) {
          hasSnapped.current = false;
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(wrapper);
    return () => observer.disconnect();
  }, []);

  /* При смене слайда — запускаем текущее видео, останавливаем остальные. */
  useEffect(() => {
    videoRefs.current.forEach((video, i) => {
      if (!video) return;
      if (i === current) {
        video.currentTime = 0;
        video.play().catch(() => {});
      } else {
        video.pause();
        video.currentTime = 0;
      }
    });
  }, [current]);

  const handlePrev = useCallback(() => {
    setCurrent((prev) => (prev <= 0 ? total - 1 : prev - 1));
  }, [total]);

  const handleNext = useCallback(() => {
    setCurrent((prev) => (prev >= total - 1 ? 0 : prev + 1));
  }, [total]);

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
    <div
      ref={wrapperRef}
      className={styles.wrapper}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {VIDEOS.map((video, i) => (
        <div
          key={video.id}
          className={`${styles.slide} ${i === current ? styles.slideActive : ""}`}
        >
          <video
            ref={(el) => { videoRefs.current[i] = el; }}
            className={styles.video}
            src={video.src}
            muted
            loop
            playsInline
            preload="metadata"
            autoPlay={i === 0}
          />
        </div>
      ))}

      <button
        className={`${styles.arrow} ${styles.arrowLeft}`}
        onClick={handlePrev}
        aria-label="Предыдущее видео"
      >
        &#8249;
      </button>

      <button
        className={`${styles.arrow} ${styles.arrowRight}`}
        onClick={handleNext}
        aria-label="Следующее видео"
      >
        &#8250;
      </button>

      <div className={styles.dots}>
        {VIDEOS.map((_, i) => (
          <button
            key={i}
            className={`${styles.dot} ${i === current ? styles.dotActive : ""}`}
            onClick={() => setCurrent(i)}
            aria-label={`Видео ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
