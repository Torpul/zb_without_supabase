/*
 Этот файл определяет страницу бронирования.
 Он показывает последовательный поток выбора даты и оформления заявки.
 Он позволяет начать с выбора даты и продолжить оформление.
*/

import BookingFlow from "@/components/booking/BookingFlow";

/* Основная страница бронирования с подключением общего потока. */
export default function BookingPage() {
  return <BookingFlow />;
}
