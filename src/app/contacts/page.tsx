/*
 Этот файл определяет страницу контактов.
 Он показывает блок с картой, режимом работы и кнопками для связи.
 Здесь можно открыть карту и перейти в мессенджеры.
*/
import ContactsPage from "@/components/contacts/ContactsPage";

/* Страница контактов с основным содержимым. */
export default function ContactsRoute() {
  return (
    <div>
      {/* Основной блок контактов. */}
      <ContactsPage />
    </div>
  );
}
