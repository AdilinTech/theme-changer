# Multi-Theme Switcher App

A React + TypeScript web app with 3 distinct themes. Users can switch themes, and the UI layout updates accordingly.

## Developed by
**Adil Saifi**  
_Application for: Frontend Developer at Hipster Pte. Ltd._

---

## Features

- 3 Unique Themes (Light, Dark Sidebar, Colorful Grid)
- Theme switcher with dropdown
- Theme persistence via localStorage
- Product card grid (only in Theme 3) using [FakeStore API](https://fakestoreapi.com/)
- Responsive design (Mobile + Desktop)
- React Router with multiple pages
- Context API for global theme management
- TypeScript for safety and maintainability
- Styled without UI libraries (Tailwind, CSS Modules, or Styled Components)

---

## Project Structure

src/
├── component/
│ └── Header.tsx
├── pages/
│ ├── Home.tsx
│ ├── About.tsx
│ └── Contact.tsx
├── theme.ts
├── ThemeContext.tsx
├── App.tsx
└── main.tsx


---

## Setup Instructions

```bash
git clone https://github.com/yourusername/multi-theme-switcher-adilsaifi.git
cd multi-theme-switcher-adilsaifi
npm install
npm run dev


