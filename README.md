# Meridian - Restaurant Website

**Meridian** is a modern, responsive restaurant website built with React. The project focuses on creating an elegant restaurant experience through a clean interface, reusable components, responsive layouts, and multilingual support.

> A personal frontend development project created to practice modern React development, component-based architecture, responsive UI design, and client-side routing.

## Preview

<!-- Add screenshots of the project here -->
<!-- ![Meridian Preview](./screenshots/homepage.png) -->

## Features

- **Responsive design** — layouts adapted for desktop, tablet, and mobile devices.
- **Multilingual interface** — English and Russian language support.
- **Reusable React components** — modular UI architecture.
- **Popular dishes section** — visual presentation of selected restaurant dishes.
- **Restaurant introduction** — dedicated section highlighting the restaurant.
- **Mobile navigation** — responsive navigation with a mobile side panel.
- **CSS Modules** — component-scoped styling.
- **Client-side routing** — routing infrastructure using React Router.

## Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | UI development |
| JavaScript (ES6+) | Application logic |
| Vite | Development server and build tool |
| React Router | Client-side routing |
| CSS Modules | Component styling |
| React Icons | UI icons |
| JSON | Localization data |

## Project Structure

```text
src/
├── assets/                 # Images and visual assets
├── Components/
│   ├── About/              # Restaurant information section
│   ├── dishCard/           # Dish card component
│   ├── Footer/              # Footer
│   ├── HeaderActions/       # Header actions
│   ├── Hero/                # Hero section
│   ├── Howblock/            # Informational section
│   ├── Logo-container/      # Logo component
│   ├── Navbar/              # Navigation
│   ├── popular-dishes/      # Popular dishes section
│   └── SidePanel/           # Mobile navigation panel
├── hooks/
│   ├── LangContext.js
│   ├── LangProvider.jsx
│   ├── useBreakpoint.jsx
│   └── useLang.jsx
├── i18n/
│   ├── en.json              # English translations
│   └── ru.json              # Russian translations
├── pages/
│   └── Home.jsx             # Homepage
├── App.jsx
├── index.css
├── reset.css
└── main.jsx
```

## Getting Started

### Prerequisites

- Node.js
- npm


```bash
npm install
```

Start the development server:

```bash
npm run d
```

The development server will be available at the URL provided by Vite.

## Available Scripts

| Command | Description |
|---|---|
| `npm run d` | Start the development server |
| `npm run b` | Build the application for production |
| `npm run l` | Run ESLint |
| `npm run p` | Preview the production build |
| `npm run bp` | Build and preview the production build |

## Localization

The project currently supports:

- English
- Russian

Translation files are located in `src/i18n/`.

## Development Goals

The project is currently a frontend prototype. Planned improvements include:

- [ ] Complete page routing
- [ ] Implement restaurant table reservation flow
- [ ] Add reservation form and date/time selection
- [ ] Implement authentication UI
- [ ] Integrate backend API
- [ ] Add form validation and error handling
- [ ] Improve accessibility
- [ ] Add automated tests
- [ ] Optimize performance and assets

## What I Learned

Working on Meridian has helped me practice and improve my understanding of:

- Component-based development with React
- React Context API
- Custom hooks
- Responsive UI development
- CSS Modules
- Client-side routing
- Localization architecture
- Project organization and maintainability

## Status

<code>In Development</code>

Meridian is an ongoing personal project. The current focus is improving the frontend architecture, refining responsive behavior, and preparing the application for future backend integration.

---

**Built with React and Vite.**
