// 1. Створюємо масив об'єктів users
const users = [
  { name: "Іван", email: "ivan@example.com", age: 25 },
  { name: "Марія", email: "maria@example.com", age: 22 },
  { name: "Дмитро", email: "dmytro@example.com", age: 30 }
];

// 2. Перебираємо масив циклом for...of із деструктуризацією
for (const { name, email, age } of users) {
  console.log(`Ім'я: ${name}, Email: ${email}, Вік: ${age}`);
}
