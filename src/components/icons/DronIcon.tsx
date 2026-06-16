/*
 Этот файл рисует 3D-иконку дрона для интерфейса.
 Он показывает декоративный дрон с мягкой анимацией и свечением.
 Здесь можно задать размер и включить или выключить движение.
*/
import styles from "@/components/icons/DronIcon.module.css";

// Параметры, которые задают размер, движение и подпись иконки.
type Props = {
  size?: number;
  active?: boolean;
  className?: string;
  title?: string;
};

// Этот блок выводит иконку дрона и управляет анимацией.
export default function PremiumDrone3D({
  size = 96,
  active = true,
  className = "",
  title = "Premium 3D drone icon",
}: Props) {
  // Основной рисунок иконки.
  return (
    <svg
      className={[styles.drone, active ? styles.active : styles.idle, className].join(" ")}
      width={size}
      height={size}
      viewBox="0 0 140 140"
      role="img"
      aria-label={title}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Золотой градиент для металлических деталей. */}
        <linearGradient id="goldMetal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffd978" />
          <stop offset="0.45" stopColor="#f2c14e" />
          <stop offset="1" stopColor="#ffd978" />
        </linearGradient>

        {/* Тёмный материал корпуса. */}
        <linearGradient id="carbon" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#141417" />
          <stop offset="0.55" stopColor="#111114" />
          <stop offset="1" stopColor="#0b0b0d" />
        </linearGradient>

        {/* Световой блик. */}
        <radialGradient id="spec" cx="35%" cy="30%" r="70%">
          <stop offset="0" stopColor="rgba(243,243,245,0.55)" />
          <stop offset="0.35" stopColor="rgba(243,243,245,0.12)" />
          <stop offset="1" stopColor="rgba(243,243,245,0)" />
        </radialGradient>

        {/* Тень под дроном. */}
        <filter id="softShadow" x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="rgba(0,0,0,0.35)" />
        </filter>

        {/* Мягкое свечение. */}
        <filter id="glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="3.5" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Тень под иконкой. */}
      <ellipse className={styles.shadow} cx="70" cy="112" rx="34" ry="10" />

      {/* Вся группа дрона, которая плавно движется. */}
      <g className={styles.float} filter="url(#softShadow)">
        {/* Роторы. */}
        <g>
          <circle cx="34" cy="46" r="15" fill="url(#carbon)" />
          <circle cx="106" cy="46" r="15" fill="url(#carbon)" />
          <circle cx="34" cy="46" r="15" fill="url(#spec)" opacity="0.55" />
          <circle cx="106" cy="46" r="15" fill="url(#spec)" opacity="0.55" />
          <circle cx="34" cy="46" r="15" className={styles.rim} />
          <circle cx="106" cy="46" r="15" className={styles.rim} />
        </g>

        {/* Руки дрона. */}
        <path d="M46 58 L61 70" className={styles.arm} />
        <path d="M94 58 L79 70" className={styles.arm} />

        {/* Корпус. */}
        <g filter="url(#glow)">
          <path
            d="M56 64 C56 52 64 46 70 46 C76 46 84 52 84 64 C84 72 80 80 70 82 C60 80 56 72 56 64 Z"
            fill="url(#carbon)"
          />
          {/* Золотой кант корпуса. */}
          <path
            d="M56 64 C56 52 64 46 70 46 C76 46 84 52 84 64 C84 72 80 80 70 82 C60 80 56 72 56 64 Z"
            className={styles.rim}
            opacity="0.9"
          />
          {/* Блик на корпусе. */}
          <ellipse cx="63" cy="56" rx="12" ry="10" fill="url(#spec)" opacity="0.6" />
        </g>

        {/* Камера. */}
        <g>
          <rect x="60" y="78" width="20" height="14" rx="7" fill="url(#carbon)" />
          <rect x="60" y="78" width="20" height="14" rx="7" className={styles.rim} opacity="0.8" />
          <circle cx="70" cy="85" r="4.6" fill="url(#goldMetal)" />
          <circle cx="70" cy="85" r="2.2" fill="#0b0b0d" opacity="0.9" />
        </g>

        {/* Лопасти, которые вращаются. */}
        <g className={`${styles.spin} ${styles.spinL}`} style={{ transformOrigin: "34px 46px" }}>
          <path d="M18 46 C22 42 46 42 50 46 C46 50 22 50 18 46 Z" fill="url(#goldMetal)" opacity="0.95" />
          <path d="M34 30 C38 34 38 58 34 62 C30 58 30 34 34 30 Z" fill="url(#goldMetal)" opacity="0.95" />
        </g>

        <g className={`${styles.spin} ${styles.spinR}`} style={{ transformOrigin: "106px 46px" }}>
          <path d="M90 46 C94 42 118 42 122 46 C118 50 94 50 90 46 Z" fill="url(#goldMetal)" opacity="0.95" />
          <path d="M106 30 C110 34 110 58 106 62 C102 58 102 34 106 30 Z" fill="url(#goldMetal)" opacity="0.95" />
        </g>
      </g>
    </svg>
  );
}
