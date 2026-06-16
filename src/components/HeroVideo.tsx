/*
 Этот файл отвечает за фоновое видео в обложке главной страницы.
*/
"use client";

type HeroVideoProps = {
  className?: string;
};

export default function HeroVideo({ className }: HeroVideoProps) {
  return (
    <video
      className={className}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      poster="/ZOLOTAYA_1_poster.jpg"
    >
      <source src="/ZOLOTAYA_1_poster.jpg" type="video/mp4" />
    </video>
  );
}
