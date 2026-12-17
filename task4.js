// 1. Створюємо об'єкт person
const person = {
  firstName: "Андрій",
  lastName: "Мельник",
  age: 28
};

// 2. Додаємо властивість email
person.email = "andrii.melnyk@example.com";

// 3. Видаляємо властивість age
delete person.age;

// 4. Виводимо оновлений об'єкт у консоль
console.log(person);
