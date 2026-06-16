/*
 Этот файл определяет общий поток бронирования.
 Он показывает календарь, а после выбора даты — панель корзины с итогом.
 Он позволяет выбрать дату, проверить выбор и отправить заявку.
*/
"use client";

import { useSyncExternalStore } from "react";

import CartPanel from "@/components/booking/CartPanel";
import DateGate from "@/components/booking/DateGate";
import { bookingStore } from "@/store/bookingStore";

/* Основной поток бронирования с проверкой выбранной даты. */
export default function BookingFlow() {
  /* Получаем выбранную дату, чтобы решить, показывать ли остальные шаги. */
  const selectedDate = useSyncExternalStore(
    bookingStore.subscribe,
    () => bookingStore.getState().selectedDate,
    () => bookingStore.getState().selectedDate,
  );

  /* Проверяем, можно ли показывать следующий шаг после выбора даты. */
  const hasSelectedDate = Boolean(selectedDate);

  return (
    <main>
      {/* Шаг 1: календарь доступен всегда для выбора и смены даты. */}
      <DateGate />

      {/* Шаг 2: панель корзины показываем только после выбора даты. */}
      {hasSelectedDate ? (
        <>
          <CartPanel />
        </>
      ) : null}
    </main>
  );
}
