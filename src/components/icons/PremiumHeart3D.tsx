/*
 Этот файл рисует 3D-иконку сердца для интерфейса.
 Он показывает объёмное сердце с бликом и мягкой анимацией.
 Здесь можно задать размер и включить или выключить движение.
*/
import styles from "./PremiumHeart3D.module.css";

// Параметры, которые задают размер, движение и подпись иконки.
type Props = {
  size?: number;
  active?: boolean;
  className?: string;
  title?: string;
};

// Этот блок выводит иконку сердца и управляет анимацией.
export default function PremiumHeart3D({
  size = 96,
  active = true,
  className = "",
  title = "3D animated heart icon",
}: Props) {
  // Основной рисунок иконки.
  return (
    <svg
      className={[styles.heart, active ? styles.active : styles.idle, className].join(" ")}
      width={size}
      height={size}
      viewBox="0 0 140 140"
      role="img"
      aria-label={title}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
    >
      <defs>
        {/* Градиент для тела сердца. */}
        <linearGradient id="heartBody" x1="20" y1="18" x2="120" y2="124" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffd978" />
          <stop offset="0.4" stopColor="#f2c14e" />
          <stop offset="0.75" stopColor="#f2c14e" />
          <stop offset="1" stopColor="#ffd978" />
        </linearGradient>

        {/* Блик. */}
        <radialGradient id="specular" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
          gradientTransform="translate(55 50) rotate(35) scale(55 45)">
          <stop offset="0" stopColor="rgba(243,243,245,0.75)" />
          <stop offset="0.28" stopColor="rgba(243,243,245,0.22)" />
          <stop offset="1" stopColor="rgba(243,243,245,0)" />
        </radialGradient>

        {/* Внутреннее затемнение для глубины. */}
        <radialGradient id="innerShade" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
          gradientTransform="translate(78 88) rotate(20) scale(70 55)">
          <stop offset="0" stopColor="rgba(0,0,0,0)" />
          <stop offset="1" stopColor="rgba(0,0,0,0.28)" />
        </radialGradient>

        {/* Мягкое свечение. */}
        <filter id="glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="4.5" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Тень. */}
        <filter id="drop" x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="14" stdDeviation="10" floodColor="rgba(0,0,0,0.28)" />
        </filter>
      </defs>

      {/* Тень под сердцем. */}
      <ellipse className={styles.shadow} cx="70" cy="116" rx="28" ry="10" />

      {/* Основная группа сердца. */}
      <g className={styles.motion} filter="url(#drop)">
        {/* Тело сердца. */}
        <path
          className={styles.body}
          d="M70 108
             C62 101 45 90 37 77
             C29 64 31 48 43 40
             C54 33 66 38 70 46
             C74 38 86 33 97 40
             C109 48 111 64 103 77
             C95 90 78 101 70 108 Z"
          fill="url(#heartBody)"
        />

        {/* Глубина. */}
        <path
          d="M70 108
             C62 101 45 90 37 77
             C29 64 31 48 43 40
             C54 33 66 38 70 46
             C74 38 86 33 97 40
             C109 48 111 64 103 77
             C95 90 78 101 70 108 Z"
          fill="url(#innerShade)"
          opacity="0.85"
        />

        {/* Блик. */}
        <path
          className={styles.spec}
          d="M70 108
             C62 101 45 90 37 77
             C29 64 31 48 43 40
             C54 33 66 38 70 46
             C74 38 86 33 97 40
             C109 48 111 64 103 77
             C95 90 78 101 70 108 Z"
          fill="url(#specular)"
          opacity="0.95"
        />

        {/* Премиальный контур. */}
        <path
          className={styles.rim}
          d="M70 108
             C62 101 45 90 37 77
             C29 64 31 48 43 40
             C54 33 66 38 70 46
             C74 38 86 33 97 40
             C109 48 111 64 103 77
             C95 90 78 101 70 108 Z"
        />

        {/* Маленькая искра. */}
        <circle className={styles.spark} cx="54" cy="54" r="3.2" />
      </g>

      {/* Мягкое свечение вокруг сердца. */}
      <path
        className={styles.outerGlow}
        filter="url(#glow)"
        d="M70 108
           C62 101 45 90 37 77
           C29 64 31 48 43 40
           C54 33 66 38 70 46
           C74 38 86 33 97 40
           C109 48 111 64 103 77
           C95 90 78 101 70 108 Z"
      />
    </svg>
  );
}
