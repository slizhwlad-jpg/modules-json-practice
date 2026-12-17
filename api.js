/*
 * api.js — модуль для запитів до API та парсингу JSON.
 * Відповідає тільки за мережу: отримати дані й віддати їх далі.
 */

const BASE_URL = "https://jsonplaceholder.typicode.com";

/**
 * Завантажує список користувачів з фейкового API.
 * Повертає масив об'єктів або кидає помилку з текстом причини.
 */
export async function fetchUsers() {
  try {
    const response = await fetch(`${BASE_URL}/users`);

    // fetch не кидає помилку на 404 чи 500 — статус треба перевіряти вручну.
    if (!response.ok) {
      throw new Error(`Сервер відповів помилкою: ${response.status} ${response.statusText}`);
    }

    // response.json() сам парсить JSON і кине SyntaxError, якщо тіло невалідне.
    const users = await response.json();

    if (!Array.isArray(users)) {
      throw new Error("Невалідний формат даних: очікувався масив користувачів.");
    }

    console.log(`Завантажено користувачів: ${users.length}`);
    return users;
  } catch (error) {
    if (error instanceof TypeError) {
      // TypeError від fetch означає мережеву помилку: немає інтернету, DNS, CORS.
      console.error("Мережева помилка: не вдалося з'єднатися з сервером.");
    } else if (error instanceof SyntaxError) {
      console.error("Помилка парсингу: сервер повернув невалідний JSON.");
    } else {
      console.error(`Помилка завантаження: ${error.message}`);
    }
    // Повертаємо порожній масив, щоб програма не падала далі.
    return [];
  }
}

/**
 * Розбирає JSON-рядок у об'єкт з обробкою невалідного JSON.
 * Окрема функція потрібна, щоб показати парсинг вручну, а не лише через response.json().
 */
export function parseJSON(jsonString) {
  try {
    return JSON.parse(jsonString);
  } catch (error) {
    console.error(`Невалідний JSON: ${error.message}`);
    return null;
  }
}
