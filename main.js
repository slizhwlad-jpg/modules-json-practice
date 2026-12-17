/*
 * main.js — головний файл: імпортує модулі й викликає функції.
 * Сам нічого не рахує і не ходить у мережу — тільки керує порядком дій.
 */

import { fetchUsers, parseJSON } from "./api.js";
import { filterByCity, sortByName, pickUserInfo, countByCity, printUsers, renderUsers } from "./utils.js";

async function main() {
  console.log("=== Робота з модулями та JSON ===");

  // 1. Завантаження даних з API
  const users = await fetchUsers();

  if (users.length === 0) {
    console.warn("Дані не отримано, подальша обробка неможлива.");
    renderUsers([], "all-users");
    return;
  }

  // 2. Спрощуємо структуру
  const info = pickUserInfo(users);

  // 3. Сортування за ім'ям
  const sorted = sortByName(info);
  printUsers(sorted, "Усі користувачі, відсортовані за ім'ям:");

  // 4. Фільтрація за містом
  const fromGwenborough = filterByCity(users, "Gwenborough");
  printUsers(pickUserInfo(fromGwenborough), "Користувачі з міста Gwenborough:");

  // 5. Місто, якого немає — перевірка порожнього результату
  printUsers(filterByCity(users, "Київ"), "Користувачі з міста Київ:");

  // 6. Скільки користувачів у кожному місті
  console.log("\nКількість користувачів за містами:");
  console.table(countByCity(users));

  // 7. Перевірка парсингу невалідного JSON
  console.log("\nПеревірка обробки невалідного JSON:");
  parseJSON('{"name": "Тест", }');

  // 8. Вивід у HTML
  renderUsers(sorted, "all-users");
  renderUsers(pickUserInfo(fromGwenborough), "city-users");
}

main();
