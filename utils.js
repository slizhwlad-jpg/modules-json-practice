/*
 * utils.js — модуль для маніпуляції даними.
 * Мережі тут немає взагалі: функції приймають масив і повертають новий.
 */

/** Фільтрує користувачів за містом. */
export const filterByCity = (users, city) =>
  users.filter((user) => user.address.city.toLowerCase() === city.toLowerCase());

/** Сортує користувачів за ім'ям. Копія через [...users], щоб не псувати вихідний масив. */
export const sortByName = (users) =>
  [...users].sort((a, b) => a.name.localeCompare(b.name, "uk"));

/** Залишає тільки потрібні поля — спрощує громіздкий об'єкт користувача. */
export const pickUserInfo = (users) =>
  users.map((user) => ({
    id: user.id,
    name: user.name,
    email: user.email,
    city: user.address.city,
    company: user.company.name
  }));

/** Групує користувачів за містом: повертає об'єкт { місто: кількість }. */
export const countByCity = (users) =>
  users.reduce((acc, user) => {
    const city = user.address.city;
    acc[city] = (acc[city] || 0) + 1;
    return acc;
  }, {});

/** Виводить список у консоль. */
export const printUsers = (users, title) => {
  console.log(`\n${title}`);
  if (users.length === 0) {
    console.log("Користувачів не знайдено.");
    return;
  }
  users.forEach((user, i) => {
    console.log(`${i + 1}. ${user.name} — ${user.email} (${user.city})`);
  });
};

/** Малює список у HTML як <ul>. Працює тільки в браузері. */
export const renderUsers = (users, containerId) => {
  const container = document.getElementById(containerId);
  if (!container) {
    console.error(`Елемент #${containerId} не знайдено на сторінці.`);
    return;
  }

  if (users.length === 0) {
    container.innerHTML = "<p>Користувачів не знайдено.</p>";
    return;
  }

  const list = document.createElement("ul");
  users.forEach((user) => {
    const item = document.createElement("li");
    item.textContent = `${user.name} — ${user.email} (${user.city}, ${user.company})`;
    list.appendChild(item);
  });

  container.innerHTML = "";
  container.appendChild(list);
};
