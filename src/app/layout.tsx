/*
 Этот файл задает общий каркас сайта.
 Он показывает шапку, основное содержимое страниц и подвал.
 Он позволяет всем страницам использовать единый стиль и мета-теги.
*/
import type { Metadata } from "next";
import { Montserrat_Alternates } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import OurFooter from "@/components/Footer";

/* Настройка основного шрифта для текста. */
const montserrat = Montserrat_Alternates({
  variable: "--font-montserrat",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
});

/* Данные для мета-тегов, чтобы корректно показывать сайт в соцсетях. */
export const metadata: Metadata = {
  title: "Zolotaya Svadba — Свадебное фото и видеосъёмка",
  description:
    "Кинематографичная свадебная съёмка. Бронирование даты онлайн. Дрон-кадры, автомобили и бережный подход.",

  openGraph: {
    title: "Zolotaya Svadba",
    description: "Свадебные услуги. Бронирование онлайн.",
    url: "https://zolotayaasvadbaa.vercel.app",
    siteName: "Zolotaya Svadba",
    images: [
      {
        url: "https://zolotayaasvadbaa.vercel.app/og.png",
        width: 1200,
        height: 630,
        alt: "Zolotaya Svadba Wedding Studio",
      },
    ],
    locale: "ru_RU",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Zolotaya Svadba",
    description: "Свадебные услуги премиального уровня.",
    images: ["https://zolotayaasvadbaa.vercel.app/og.png"],
  },
};

/* Общий каркас всех страниц сайта. */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={montserrat.variable}>
        {/* Верхняя навигация сайта. */}
        <Navbar />
        {/* Основное содержимое выбранной страницы. */}
        {children}
        {/* Нижняя часть страницы с копирайтом и быстрыми ссылками. */}
        <OurFooter />
      </body>
    </html>
  );
}
