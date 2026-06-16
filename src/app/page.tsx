/*
here
 Этот файл описывает главную страницу сайта Zolotaya Svadba.
 Он показывает обложку, информацию о студии, преимущества, пакеты, блок "Как мы работаем" и блок бронирования.
 Здесь можно перейти к пакетам, контактам, посмотреть этапы работы и написать в мессенджер.
*/
import { Cinzel } from "next/font/google";
import styles from "./page.module.css";

import PremiumDrone3D from "@/components/icons/DronIcon";
import PremiumHeart3D from "@/components/icons/PremiumHeart3D";
import PremiumVideoCam3D from "@/components/icons/PremiumCinemaCam3D";
import WeddingCar3D from "@/components/icons/WeddingCar";
import HeroVideo from "@/components/HeroVideo";
import ReviewsSlider from "@/components/ReviewsSlider";
import PortfolioSlider from "@/components/PortfolioSlider";

/* Настройка шрифта для названия "Zolotaya Svadba" в обложке. */
const cinzel = Cinzel({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

/* Описание полей для одного пакета услуг. */
type PackageItem = {
  title: string;
  price: string;
  bullets: string[];
  badge?: string;
};

/* Основная разметка главной страницы сайта. */
export default function HomePage() {
  return (
    <main className={styles.page}>
      {/* Обложка с видео, названием и основными кнопками. */}

      <section className={styles.hero} aria-label="Zolotaya Svadba — hero">
        <div className={styles.heroMedia} aria-hidden="true">
          {/* Фоновое видео вынесено отдельно, чтобы страница отрисовалась быстрее. */}
          <HeroVideo className={styles.heroVideo} />
          <div className={styles.heroOverlay} />
        </div>

        <div className={`${styles.container} ${styles.heroContainer}`}>
          <div className={styles.heroInner}>
            <h1 className={`${styles.h1} ${cinzel.className}`}>
              zolotaya svadba
            </h1>

            <p className={styles.lead}>
              График работы на свадьбе
              видеостудии с 10:00
              до 18:00.
              Стоимость дополнительного часа -
              20.000 с монтажом.
            </p>

            {/* Кнопки обложки для бронирования и перехода в инстаграм. */}
            <div className={styles.heroActions}>
              <a className={styles.primaryBtn} href="/PricesAndServices">
                Смотреть услуги и цены
              </a>
             <a className={styles.primaryBtn} href="#portfolio">
                Смотреть портфолио
              </a>
              <a
                className={styles.instagramBtn}
                href="https://www.instagram.com/zolotayasvadbaa"
                target="blank"
              >
                <span className={styles.instagramIcon} aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    role="img"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <rect
                      x="3"
                      y="3"
                      width="18"
                      height="18"
                      rx="5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    />
                    <circle
                      cx="12"
                      cy="12"
                      r="4.2"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    />
                    <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
                  </svg>
                </span>
              </a>
            </div>

           {/*<a
              className={styles.heroPartnerLink}
              href="https://irse-de.ru/?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAQLyylleHRuA2FlbQIxMQBzcnRjBmFwcF9pZA8xMjQwMjQ1NzQyODc0MTQAAaeJjsulC-eLuGB6qiM5MVEHd8PPXbYopgfJbtYknqrWHeawI7mwlP0pkri-rQ_aem_kG9rUW9SyShZkXl9yGGgVg"
              target="_blank"
              rel="noopener noreferrer"
            >
              АРТИСТЫ И ВЕДУЩИЕ
            </a>*/}
          </div>
        </div>
      </section>

     {/* Блок портфолио с видео. */}
      <section aria-label="Портфолио" id="portfolio">
        <div style={{ textAlign: "center", padding: "0px 0 0px" }}>
         {/*<h2 className={styles.h2}>
            <span className={styles.highlightedletter}>П</span>
            ортфолио
          </h2>*/}
        </div>
        <PortfolioSlider />
      </section>

      {/* Блок "ваш день наша ответственность" с описанием команды и принципов работы. */}
     {/*<section className={styles.section} id="about" aria-label="О нас">
        <div className={styles.container}>
          <div className={styles.aboutSimpleGrid}>
            <div className={styles.aboutTextBlock}>
              <h2 className={styles.h2}>
                <span className={styles.highlightedletter}>B</span>
                аш день наша ответственность
              </h2>
              <div className={styles.subheadWrapper}>
                <p className={styles.subhead}>
                  Мы бережно сохраняем атмосферу вашего торжества, не вмешиваясь
                  в естественный ход событий. Работаем спокойно, точно и
                  профессионально, чтобы вы наслаждались моментом, а не съёмкой.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>*/}

      {/* Блок с причинами, Наши специализации. */}
     {/*<section
        className={styles.sectionAlt}
        aria-label="Почему выбирают нас"
        id="why"
      >
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <h2 className={styles.h2}>
              <span className={styles.highlightedletter}>H</span>
              аши специализации
            </h2>
          </div>

          /Список ключевых преимуществ с иконками./
          <div className={styles.featuresGrid}>
            <div className={styles.feature}>
              <div className={styles.icon}>
                <PremiumVideoCam3D size={60} active />
              </div>
              <div>
                <h3 className={styles.h3Small}>Кинематографичное видео</h3>
                <p className={styles.pSmall}>
                  Клип + фильм, мягкие цвета, аккуратный монтаж без лишнего
                  шума.
                </p>
              </div>
            </div>

            <div className={styles.feature}>
              <div className={styles.icon}>
                <PremiumDrone3D size={60} />
              </div>
              <div>
                <h3 className={styles.h3Small}>Дрон-кадры</h3>
                <p className={styles.pSmall}>
                  Добавляем масштаб и атмосферу с высоты.
                </p>
              </div>
            </div>

            <div className={styles.feature}>
              <div className={styles.icon}>
                <WeddingCar3D size={60} active />{" "}
              </div>
              <div>
                <h3 className={styles.h3Small}>Свадебные автомобили</h3>
                <p className={styles.pSmall}>
                  Подбор авто и бронирование: комфортно и в одном месте.
                </p>
              </div>
            </div>

            <div className={styles.feature}>
              <div className={styles.icon}>
                <PremiumHeart3D size={60} active />
              </div>
              <div>
                <h3 className={styles.h3Small}>Бережный подход</h3>
                <p className={styles.pSmall}>
                  Подсказываем, направляем, но не “ломаем” ваш день.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>*/}

      {/* Блок с отзывами клиентов. */}
      <section
        className={styles.section}
        aria-label="Комментарии"
        id="reviews"
      >
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <h2 className={styles.h2}>
              <span className={styles.highlightedletter}>о</span>
              тзывы
            </h2>
          </div>
          <ReviewsSlider />
        </div>
      </section>
    </main>
  );
}
