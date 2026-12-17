// 1. Створюємо об'єкт book
const book = {
  title: "Кобзар",
  author: "Тарас Шевченко",
  year: "1840" // в умові вказано тип рядок (string)
};

// 2. Деструктуризуємо назву та автора
const { title, author } = book;

// 3. Виводимо змінні в консоль
console.log(title);
console.log(author);
