/*
 Этот файл рисует 3D-иконку видеокамеры.
 Он показывает камеру с линзой, бликом и лёгкой анимацией.
 Здесь можно задать размер и включить или выключить движение.
*/
import styles from "./PremiumCinemaCam3D.module.css";

// Параметры, которые задают размер, движение и подпись иконки.
type Props = {
  size?: number;
  active?: boolean;
  className?: string;
  title?: string;
};

// Этот блок выводит иконку камеры и управляет анимацией.
export default function PremiumVideoCam3D({
  size = 110,
  active = true,
  className = "",
  title = "Premium 3D video camera icon",
}: Props) {
  // Основной рисунок иконки.
  return (
    <svg
      className={[styles.cam, active ? styles.active : styles.idle, className].join(" ")}
      width={size}
      height={size}
      viewBox="0 0 160 160"
      role="img"
      aria-label={title}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
    >
      <defs>
        {/* Тёмный материал корпуса. */}
        <linearGradient id="carbonBody" x1="30" y1="30" x2="140" y2="140" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#141417" />
          <stop offset="0.55" stopColor="#111114" />
          <stop offset="1" stopColor="#0b0b0d" />
        </linearGradient>

        {/* Золотой кант. */}
        <linearGradient id="goldRim" x1="40" y1="34" x2="140" y2="140" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffd978" />
          <stop offset="0.45" stopColor="#f2c14e" />
          <stop offset="1" stopColor="#ffd978" />
        </linearGradient>

        {/* Светлая металлическая деталь. */}
        <linearGradient id="metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="rgba(243,243,245,0.9)" />
          <stop offset="0.4" stopColor="rgba(243,243,245,0.6)" />
          <stop offset="0.7" stopColor="rgba(243,243,245,0.35)" />
          <stop offset="1" stopColor="rgba(243,243,245,0.9)" />
        </linearGradient>

        {/* Стекло линзы. */}
        <radialGradient id="lensGlass" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
          gradientTransform="translate(96 86) rotate(25) scale(34 34)">
          <stop offset="0" stopColor="rgba(242,193,78,0.55)" />
          <stop offset="0.35" stopColor="rgba(242,193,78,0.25)" />
          <stop offset="0.75" stopColor="rgba(20,20,23,0.7)" />
          <stop offset="1" stopColor="rgba(11,11,13,0.9)" />
        </radialGradient>

        {/* Блик. */}
        <radialGradient id="spec" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
          gradientTransform="translate(72 62) rotate(35) scale(70 56)">
          <stop offset="0" stopColor="rgba(243,243,245,0.65)" />
          <stop offset="0.28" stopColor="rgba(243,243,245,0.2)" />
          <stop offset="1" stopColor="rgba(243,243,245,0)" />
        </radialGradient>

        {/* Мягкое свечение. */}
        <filter id="glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="4.2" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Тень. */}
        <filter id="drop" x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="14" stdDeviation="10" floodColor="rgba(0,0,0,0.30)" />
        </filter>
      </defs>

      {/* Тень под камерой. */}
      <ellipse className={styles.shadow} cx="80" cy="128" rx="34" ry="10" />

      {/* Вся камера, которая мягко двигается. */}
      <g className={styles.motion} filter="url(#drop)">
        {/* Корпус. */}
        <g>
          <rect x="34" y="54" width="78" height="56" rx="16" fill="url(#carbonBody)" />
          <rect x="34" y="54" width="78" height="56" rx="16" className={styles.rim} />
          {/* Блик на корпусе. */}
          <path
            d="M44 62 C60 52 86 52 104 64 C94 70 72 72 52 70 C48 69 45 66 44 62 Z"
            fill="url(#spec)"
            opacity="0.75"
          />
        </g>

        {/* Верхняя ручка и крепление. */}
        <g className={styles.topPart}>
          <rect x="52" y="44" width="46" height="16" rx="8" fill="url(#carbonBody)" />
          <rect x="52" y="44" width="46" height="16" rx="8" className={styles.rimSoft} />
          <rect x="62" y="39" width="26" height="10" rx="5" fill="url(#metal)" opacity="0.95" />
        </g>

        {/* Боковая деталь. */}
        <g>
          <rect x="38" y="74" width="18" height="10" rx="5" fill="url(#metal)" opacity="0.9" />
          <circle cx="50" cy="79" r="2.2" fill="#0b0b0d" opacity="0.65" />
        </g>

        {/* Маленький экран. */}
        <g className={styles.screen}>
          <rect x="44" y="92" width="28" height="14" rx="7" fill="rgba(243,243,245,0.12)" />
          <rect x="44" y="92" width="28" height="14" rx="7" className={styles.rimSoft} />
        </g>

        {/* Линза. */}
        <g className={styles.lensGroup} filter="url(#glow)">
          <circle cx="104" cy="86" r="26" fill="url(#carbonBody)" />
          <circle cx="104" cy="86" r="26" className={styles.rim} />

          <circle cx="104" cy="86" r="19.5" fill="url(#lensGlass)" />
          <circle cx="104" cy="86" r="19.5" className={styles.lensRim} />

          {/* Внутреннее кольцо. */}
          <circle cx="104" cy="86" r="10.5" fill="rgba(0,0,0,0.35)" />
          <circle cx="104" cy="86" r="6" fill="rgba(243,243,245,0.12)" />

          {/* Блики на стекле. */}
          <path
            d="M92 78 C96 68 114 66 120 74 C110 78 102 80 92 78 Z"
            fill="rgba(243,243,245,0.55)"
            opacity="0.55"
          />
          <circle cx="96" cy="92" r="3.2" fill="rgba(243,243,245,0.35)" />
        </g>

        {/* Индикатор записи. */}
        <g className={styles.recGroup}>
          <circle className={styles.recDot} cx="94" cy="64" r="4.2" />
          <path className={styles.recText} d="M102 66 H118" />
        </g>
      </g>

      {/* Мягкое внешнее свечение. */}
      <rect
        className={styles.outerGlow}
        x="28"
        y="46"
        width="110"
        height="78"
        rx="22"
      />
    </svg>
  );
}
