# RecipeBook

A **100% pure vegetarian** recipe manager built with React. Browse, create, edit, and delete recipes — all saved locally in your browser with localStorage persistence.

---

## 🌟 About the Project

RecipeApp is a single-page application built as a learning project to practice core React concepts like Context API, React Router DOM, and form handling with React Hook Form. The app has a bold **neo-brutalist design** with thick black borders, yellow accents, and heavy typography — built entirely with Tailwind CSS.

---

## ✨ Features

- Browse all recipes in a responsive card grid
- Create new recipes with full form validation
- Edit existing recipes inline
- Delete recipes with a confirmation prompt
- Data persists across page refreshes via `localStorage`
- Toast notifications on save, update, and delete
- Fully responsive — mobile hamburger menu included

---

## 🛠️ Tech Stack

| Tech | Usage |
|---|---|
| React 18 | UI framework |
| React Router DOM v6 | Client-side routing |
| React Hook Form | Form state & validation |
| Tailwind CSS | Styling |
| Context API | Global state management |
| localStorage | Data persistence |
| React Toastify | Toast notifications |
| nanoid | Unique ID generation |

---

## ⚙️ Getting Started

```bash
npm install
npm run dev
```

---

## 🗺️ Routes

| Path | Component | Description |
|---|---|---|
| `/` | `Home` | Landing page with hero, stats & featured recipes |
| `/about` | `About` | About the app and its mission |
| `/recipes` | `Recipes` | All recipes grid |
| `/recipes/:id` | `SingleRecipe` | Full detail, edit & delete page |
| `/create` | `Create` | Form to add a new recipe |