/*
 Этот файл определяет шаг выбора даты в бронировании через модальное окно.
 Он показывает выбранную дату и кнопку, которая открывает календарь.
 Он не дает закрыть календарь, пока дата не выбрана, и закрывает окно после выбора.
*/
"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Great_Vibes, Playpen_Sans } from "next/font/google";

import { bookingStore } from "@/store/bookingStore";

import styles from "./DateGate.module.css";

/* Описываем один день для сетки календаря. */
type CalendarDay = {
  id: string;
  date: Date;
  dayNumber: number;
  isCurrentMonth: boolean;
  isDisabled: boolean;
  isSelected: boolean;
  isToday: boolean;
  labelText: string;
};

/* Список коротких названий дней недели. */
const weekDays = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

/* Настройка шрифта для крупного названия на обложке. */
const carattere = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

/* Подключаем шрифт для заголовка шага. */
const playpenSans = Playpen_Sans({
  subsets: ["latin", "cyrillic"],
  weight: "400",
  display: "swap",
});

/* Приводим дату к формату YYYY-MM-DD для хранения. */
const toIsoDate = (date: Date) => {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");
  return `${year}-${month}-${day}`;
};

/* Делаем понятный текст выбранной даты для карточки. */
const formatSelectedDate = (value: string | null) => {
  if (!value) {
    return "Дата не выбрана";
  }

  const parsed = parseIsoDate(value);

  if (!parsed) {
    return "Дата не выбрана";
  }

  return parsed.toLocaleDateString("ru-RU", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
};

/* Пытаемся превратить сохраненную строку обратно в дату. */
const parseIsoDate = (value: string | null) => {
  if (!value) {
    return null;
  }

  const parts = value.split("-");

  if (parts.length !== 3) {
    return null;
  }

  const year = Number(parts[0]);
  const month = Number(parts[1]);
  const day = Number(parts[2]);

  if (!year || !month || !day) {
    return null;
  }

  const parsed = new Date(year, month - 1, day);

  if (Number.isNaN(parsed.getTime())) {
    return null;
  }

  return parsed;
};

/* Делаем первую букву заглавной для подписи месяца. */
const capitalize = (value: string) => {
  if (!value) {
    return value;
  }

  return value[0].toUpperCase() + value.slice(1);
};

/* Собираем список дней для сетки календаря. */
const buildCalendarDays = (
  visibleMonth: Date,
  selectedDate: string | null,
  today: Date,
): CalendarDay[] => {
  const year = visibleMonth.getFullYear();
  const month = visibleMonth.getMonth();
  const firstDay = new Date(year, month, 1);
  const firstWeekday = (firstDay.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();
  const todayIso = toIsoDate(today);

  const days: CalendarDay[] = [];
  const totalCells = 42;

  for (let index = 0; index < totalCells; index += 1) {
    const offset = index - firstWeekday + 1;
    let cellDate: Date;
    let dayNumber = offset;
    let isCurrentMonth = true;

    if (offset < 1) {
      isCurrentMonth = false;
      dayNumber = daysInPrevMonth + offset;
      cellDate = new Date(year, month - 1, dayNumber);
    } else if (offset > daysInMonth) {
      isCurrentMonth = false;
      dayNumber = offset - daysInMonth;
      cellDate = new Date(year, month + 1, dayNumber);
    } else {
      cellDate = new Date(year, month, offset);
    }

    const iso = toIsoDate(cellDate);
    const isDisabled = cellDate.getTime() < today.getTime();
    const isSelected = selectedDate ? iso === selectedDate : false;
    const isToday = iso === todayIso;
    const labelText = cellDate.toLocaleDateString("ru-RU", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

    days.push({
      id: iso,
      date: cellDate,
      dayNumber,
      isCurrentMonth,
      isDisabled,
      isSelected,
      isToday,
      labelText,
    });
  }

  return days;
};

/* Шаг выбора даты с модальным календарем. */
export default function DateGate() {
  /* Получаем выбранную дату из общего хранения. */
  const selectedDate = useSyncExternalStore(
    bookingStore.subscribe,
    () => bookingStore.getState().selectedDate,
    () => bookingStore.getState().selectedDate,
  );

  /* Храним признак того, открыто ли окно календаря. */
  const [isModalOpen, setIsModalOpen] = useState(!selectedDate);

  /* Запоминаем, какой месяц сейчас показываем. */
  const [visibleMonth, setVisibleMonth] = useState(() => {
    const baseDate = parseIsoDate(selectedDate) ?? new Date();
    return new Date(baseDate.getFullYear(), baseDate.getMonth(), 1);
  });

  /* Готовим дату "сегодня" без времени для сравнения дней. */
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  /* Закрываем окно, если дата появилась после загрузки страницы. */
  useEffect(() => {
    if (selectedDate) {
      setIsModalOpen(false);
    }
  }, [selectedDate]);

  /* Пока окно открыто, блокируем прокрутку страницы. */
  useEffect(() => {
    if (!isModalOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const previousTouch = document.body.style.touchAction;

    document.body.style.overflow = "hidden";
    document.body.style.touchAction = "none";

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.touchAction = previousTouch;
    };
  }, [isModalOpen, selectedDate]);

  /* Разрешаем закрывать окно клавишей Escape, если дата уже выбрана. */
  useEffect(() => {
    if (!isModalOpen || !selectedDate) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsModalOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isModalOpen]);

  /* Проверяем, выбрана ли дата, чтобы менять текст и правила закрытия. */
  const hasSelectedDate = Boolean(selectedDate);

  /* Показываем нужный месяц и открываем окно выбора даты. */
  const handleOpenModal = () => {
    const baseDate = parseIsoDate(selectedDate) ?? new Date();
    setVisibleMonth(new Date(baseDate.getFullYear(), baseDate.getMonth(), 1));
    setIsModalOpen(true);
  };

  /* Закрываем окно только после выбора даты. */
  const handleCloseModal = () => {
    if (!hasSelectedDate) {
      return;
    }

    setIsModalOpen(false);
  };

  /* Переключаемся на предыдущий месяц. */
  const handlePreviousMonth = () => {
    setVisibleMonth(
      (current) => new Date(current.getFullYear(), current.getMonth() - 1, 1),
    );
  };

  /* Переключаемся на следующий месяц. */
  const handleNextMonth = () => {
    setVisibleMonth(
      (current) => new Date(current.getFullYear(), current.getMonth() + 1, 1),
    );
  };

  /* Сохраняем выбранный день и закрываем окно. */
  const handleSelectDay = (date: Date) => {
    bookingStore.getState().setDate(toIsoDate(date));
    setIsModalOpen(false);
  };

  /* Готовим сетку календаря для показа. */
  const calendarDays = buildCalendarDays(visibleMonth, selectedDate, today);

  /* Готовим подписи месяца и выбранной даты для показа. */
  const monthLabel = capitalize(
    visibleMonth.toLocaleDateString("ru-RU", {
      month: "long",
      year: "numeric",
    }),
  );
  const selectedLabel = formatSelectedDate(selectedDate);

  return (
    <section className={styles.section} aria-label="Выбор даты">
      <div className={styles.container}>
        {/* Заголовок шага с пояснением. */}
        <div className={styles.header}>
          <h2 className={`${styles.title} ${carattere.className}`}>
            {hasSelectedDate ? "Поздравляем!" : "Выберите дату"}
          </h2>
        </div>

        {/* Карточка с выбранной датой и кнопкой открытия окна. */}
        <div className={styles.card}>
          <div className={styles.dateInfo}>
            <span className={styles.label}>Выбранная дата</span>
            <span className={styles.value}>{selectedLabel}</span>
          </div>
          <button
            type="button"
            className={styles.openButton}
            onClick={handleOpenModal}
          >
            {hasSelectedDate ? "Изменить дату" : "Выбрать дату"}
          </button>
        </div>
      </div>

      {/* Модальное окно с календарем. */}
      {isModalOpen ? (
        <div
          className={styles.overlay}
          onClick={handleCloseModal}
          role="presentation"
        >
          <div
            className={styles.modal}
            role="dialog"
            aria-modal="true"
            aria-label="Выбор даты"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Верхняя строка с заголовком и кнопкой закрытия. */}
            <div className={styles.modalHeader}>
              <div>
                <p className={styles.modalEyebrow}>Выбор даты</p>
                <h3 className={styles.modalTitle}>Выберите дату свадбы</h3>
                <p className={styles.modalSubtitle}>
                  Прошедшие даты видны, но недоступны. Чтобы закрыть окно,
                  выберите дату.
                </p>
              </div>
              {/* Кнопку закрытия показываем только когда дата уже выбрана. */}
              {hasSelectedDate ? (
                <button
                  type="button"
                  className={styles.closeButton}
                  onClick={handleCloseModal}
                  aria-label="Закрыть окно"
                >
                  ×
                </button>
              ) : null}
            </div>

            {/* Панель навигации и сетка календаря. */}
            <div className={styles.calendarPanel}>
              {/* Переключатели месяцев. */}
              <div className={styles.monthNavigation}>
                <button
                  type="button"
                  className={styles.navButton}
                  onClick={handlePreviousMonth}
                  aria-label="Предыдущий месяц"
                >
                  ‹
                </button>
                <span className={styles.monthLabel}>{monthLabel}</span>
                <button
                  type="button"
                  className={styles.navButton}
                  onClick={handleNextMonth}
                  aria-label="Следующий месяц"
                >
                  ›
                </button>
              </div>

              {/* Строка с днями недели. */}
              <div className={styles.weekRow}>
                {weekDays.map((day) => (
                  <span key={day} className={styles.weekDay}>
                    {day}
                  </span>
                ))}
              </div>

              {/* Сетка дней месяца. */}
              <div className={styles.daysGrid}>
                {calendarDays.map((day) => {
                  const dayClassName = [styles.dayButton];

                  if (!day.isCurrentMonth) {
                    dayClassName.push(styles.dayOutside);
                  }

                  if (day.isDisabled) {
                    dayClassName.push(styles.dayDisabled);
                  }

                  if (day.isSelected) {
                    dayClassName.push(styles.daySelected);
                  }

                  if (day.isToday) {
                    dayClassName.push(styles.dayToday);
                  }

                  return (
                    <button
                      key={day.id}
                      type="button"
                      className={dayClassName.join(" ")}
                      onClick={() => handleSelectDay(day.date)}
                      disabled={day.isDisabled}
                      aria-pressed={day.isSelected}
                      aria-label={day.labelText}
                    >
                      {day.dayNumber}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
