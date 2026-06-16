/*
 Этот файл рисует 3D-иконку свадебной машины.
 Он показывает машину с бликами, стеклом и лёгким движением.
 Здесь можно задать размер и включить или выключить анимацию.
*/
import styles from "./WeddingCar3D.module.css";

// Параметры, которые задают размер, движение и подпись иконки.
type Props = {
  size?: number;
  active?: boolean;
  className?: string;
  title?: string;
};

// Этот блок выводит иконку машины и управляет анимацией.
export default function WeddingCar3D({
  size = 140,
  active = true,
  className = "",
  title = "3D animated wedding car icon",
}: Props) {
  // Основной рисунок иконки.
  return (
    <svg
      className={[styles.car, active ? styles.active : styles.idle, className].join(" ")}
      width={size}
      height={size}
      viewBox="0 0 220 160"
      role="img"
      aria-label={title}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
    >
      <defs>
        {/* Светлый корпус машины. */}
        <linearGradient id="porcelain" x1="40" y1="40" x2="190" y2="150" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#f3f3f5" />
          <stop offset="0.35" stopColor="rgba(243,243,245,0.9)" />
          <stop offset="0.72" stopColor="rgba(243,243,245,0.75)" />
          <stop offset="1" stopColor="#f3f3f5" />
        </linearGradient>

        {/* Мягкая глубина и тень. */}
        <radialGradient id="softShade" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
          gradientTransform="translate(140 126) rotate(-15) scale(170 120)">
          <stop offset="0" stopColor="rgba(0,0,0,0)" />
          <stop offset="1" stopColor="rgba(0,0,0,0.16)" />
        </radialGradient>

        {/* Золотой кант. */}
        <linearGradient id="gold" x1="30" y1="20" x2="210" y2="160" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffd978" />
          <stop offset="0.45" stopColor="#f2c14e" />
          <stop offset="1" stopColor="#ffd978" />
        </linearGradient>

        {/* Стекло. */}
        <linearGradient id="glass" x1="60" y1="55" x2="135" y2="95" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="rgba(243,243,245,0.55)" />
          <stop offset="0.35" stopColor="rgba(243,243,245,0.26)" />
          <stop offset="1" stopColor="rgba(11,11,13,0.35)" />
        </linearGradient>

        {/* Блик. */}
        <radialGradient id="spec" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
          gradientTransform="translate(84 66) rotate(35) scale(120 80)">
          <stop offset="0" stopColor="rgba(243,243,245,0.65)" />
          <stop offset="0.30" stopColor="rgba(243,243,245,0.18)" />
          <stop offset="1" stopColor="rgba(243,243,245,0)" />
        </radialGradient>

        {/* Колёса. */}
        <radialGradient id="tire" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
          gradientTransform="translate(0 0) rotate(45) scale(18 18)">
          <stop offset="0" stopColor="#141417" />
          <stop offset="0.7" stopColor="#111114" />
          <stop offset="1" stopColor="#0b0b0d" />
        </radialGradient>

        <linearGradient id="rimMetal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="rgba(243,243,245,0.9)" />
          <stop offset="0.45" stopColor="rgba(243,243,245,0.6)" />
          <stop offset="0.78" stopColor="rgba(243,243,245,0.35)" />
          <stop offset="1" stopColor="rgba(243,243,245,0.9)" />
        </linearGradient>

        {/* Свечение. */}
        <filter id="glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Тень. */}
        <filter id="drop" x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="12" stdDeviation="10" floodColor="rgba(0,0,0,0.18)" />
        </filter>
      </defs>

      {/* Тень на земле. */}
      <ellipse className={styles.shadow} cx="112" cy="138" rx="74" ry="14" />

      {/* Основная группа машины. */}
      <g className={styles.motion} filter="url(#drop)">
        {/* Декор сверху. */}
        <g className={styles.decor} filter="url(#glow)">
          <path
            className={styles.heart}
            d="M104 40
               C104 36 108 34 111 36
               C114 34 118 36 118 40
               C118 45 111 49 111 49
               C111 49 104 45 104 40 Z"
          />
          <path
            className={styles.ribbon}
            d="M82 52 C92 44 130 44 140 52"
          />
        </g>

        {/* Кузов. */}
        <g filter="url(#glow)">
          {/* Нижняя часть. */}
          <path
            d="M46 100
               C46 88 56 80 68 80
               H154
               C172 80 186 92 186 110
               V110
               C186 118 180 124 172 124
               H56
               C50 124 46 118 46 112
               Z"
            fill="url(#porcelain)"
          />
          {/* Глубина. */}
          <path
            d="M46 100
               C46 88 56 80 68 80
               H154
               C172 80 186 92 186 110
               V110
               C186 118 180 124 172 124
               H56
               C50 124 46 118 46 112
               Z"
            fill="url(#softShade)"
            opacity="0.9"
          />

          {/* Кабина. */}
          <path
            d="M70 80
               C76 64 92 54 110 54
               H132
               C144 54 154 62 160 72
               L168 80
               Z"
            fill="url(#porcelain)"
          />

          {/* Золотой кант. */}
          <path
            className={styles.rimGold}
            d="M46 100
               C46 88 56 80 68 80
               H154
               C172 80 186 92 186 110
               V110
               C186 118 180 124 172 124
               H56
               C50 124 46 118 46 112
               Z"
          />
          <path
            className={styles.rimGold}
            d="M70 80
               C76 64 92 54 110 54
               H132
               C144 54 154 62 160 72
               L168 80
               Z"
            opacity="0.85"
          />

          {/* Блик. */}
          <path
            d="M60 94 C78 78 124 74 170 96 C148 108 92 112 68 106 C64 104 61 100 60 94 Z"
            fill="url(#spec)"
            opacity="0.72"
          />
        </g>

        {/* Окна. */}
        <g className={styles.windows}>
          <path
            d="M84 78
               C88 68 98 62 110 62
               H128
               C136 62 142 66 146 72
               L152 78
               Z"
            fill="url(#glass)"
          />
          <path
            className={styles.windowRim}
            d="M84 78
               C88 68 98 62 110 62
               H128
               C136 62 142 66 146 72
               L152 78
               Z"
          />
        </g>

        {/* Фары. */}
        <g>
          <path d="M176 104 C182 104 186 108 186 112 C186 116 182 118 176 118 Z"
            fill="rgba(242,193,78,0.55)"
          />
          <circle cx="176" cy="112" r="3.2" fill="rgba(243,243,245,0.35)" />
        </g>

        {/* Колёса. */}
        <g className={`${styles.wheel} ${styles.wheelL}`} style={{ transformOrigin: "78px 124px" }}>
          <circle cx="78" cy="124" r="18" fill="url(#tire)" />
          <circle cx="78" cy="124" r="12" fill="url(#rimMetal)" opacity="0.95" />
          <circle cx="78" cy="124" r="12" className={styles.rimGoldThin} />
          <circle cx="78" cy="124" r="3" fill="rgba(0,0,0,0.35)" />
          <path className={styles.spokes} d="M78 112 L78 136 M66 124 L90 124 M70 116 L86 132 M86 116 L70 132" />
        </g>

        <g className={`${styles.wheel} ${styles.wheelR}`} style={{ transformOrigin: "156px 124px" }}>
          <circle cx="156" cy="124" r="18" fill="url(#tire)" />
          <circle cx="156" cy="124" r="12" fill="url(#rimMetal)" opacity="0.95" />
          <circle cx="156" cy="124" r="12" className={styles.rimGoldThin} />
          <circle cx="156" cy="124" r="3" fill="rgba(0,0,0,0.35)" />
          <path className={styles.spokes} d="M156 112 L156 136 M144 124 L168 124 M148 116 L164 132 M164 116 L148 132" />
        </g>

        {/* Номер. */}
        <rect x="98" y="108" width="36" height="12" rx="6" fill="rgba(0,0,0,0.08)" />
        <rect x="98" y="108" width="36" height="12" rx="6" className={styles.windowRim} opacity="0.5" />
      </g>
    </svg>
  );
}
