# Cinema Project (React + Vite)

Готовий стартовий застосунок під вимоги завдання.

## Функціонал
- Головна: список фільмів, пошук і фільтри (жанр/рік/рейтинг).
- Сторінка фільму: постер, опис, жанр, рейтинг, рік, трейлер, акторський склад, кнопка «Додати в обране».
- Сторінка сеансів: розклад з фільтрами (дата/час/жанр).
- Обране: збережені фільми та сеанси (localStorage).
- Адмін-панель: CRUD фільмів і сеансів, імпорт/експорт JSON. Дані зберігаються у localStorage.

## Запуск
```bash
npm install
npm run dev
```
Потім відкрийте посилання з консолі (Vite).

## Структура
```
src/
  components/ (Header, MovieCard, SearchBar, SessionCard, AdminPanel)
  pages/ (Home, MoviePage, SessionsPage, FavoritesPage, AdminPage)
  context/ (FavoritesContext.jsx)
  data/ (movies.json, sessions.json)
  utils/ (storage.js)
  App.jsx, main.jsx, index.css
```

## Нотатки
- За замовчуванням дані беруться з `src/data/*.json`. У процесі роботи вони потрапляють у localStorage.
- У трейлері можна вказувати `watch?v=` — застосунок перетворить його на `embed/`.
- Немає бекенду — усе локально, але легко замінити на API.
