# Meridian

Meridian is a responsive restaurant website built with React and Vite. It includes restaurant, menu, about, and booking pages, multilingual content, mobile navigation, and an authentication interface.

## Features

- Responsive restaurant landing page with hero, popular dishes, about, booking information, and footer sections.
- Russian and English interface with translations in `src/i18n/`.
- Responsive navigation with a mobile side panel.
- Sign in and registration modal UI. Forms are presentation only and are not connected to an API.
- Menu, about, and booking routes at `/menu`, `/about`, and `/booking`.
- Responsive reservation form UI; it is not connected to a booking service.
- Reusable React components styled with Tailwind CSS utilities and CSS Modules.

## Tech stack

- React 19
- Vite
- React Router
- Tailwind CSS 4
- React Icons
- date-fns and react-datepicker

## Requirements

- Node.js compatible with the installed Vite version
- npm

## Getting started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run d
```

Vite prints the local URL in the terminal. The development server is configured to listen on all network interfaces.

## Scripts

| Command | Description |
| --- | --- |
| `npm run d` | Start the Vite development server |
| `npm run b` | Create a production build in `build/` |
| `npm run p` | Preview the production build |
| `npm run bp` | Build and preview the production build |
| `npm run l` | Run ESLint |

## Project structure

```text
src/
├── assets/                  # Images used by the site
├── Components/
│   ├── shared/               # Composed sections and site-wide blocks
│   │   ├── About/
│   │   ├── AuthModal/
│   │   ├── Footer/
│   │   ├── Hero/
│   │   ├── Howblock/
│   │   ├── Logo-container/
│   │   ├── Navbar/
│   │   ├── popular-dishes/
│   │   ├── SidePanel/
│   │   └── SwitchLang/
│   └── ui/                   # Reusable interface elements
│       ├── Input/
│       ├── Modal/
│       └── dishCard/
├── i18n/                     # Language context and translation files
├── pages/
│   ├── about/
│   ├── booking/
│   ├── home/
│   └── menu/
├── App.jsx                   # Application layout and routes
├── index.css                 # Global styles and Tailwind theme
└── main.jsx                  # Application entry point
```

## Localization

The language selector switches between Russian (`ru`) and English (`en`). The selected language is stored in the browser when storage is available. Translation dictionaries are `src/i18n/ru.json` and `src/i18n/en.json`.

## Project status

This is a frontend project in development. Authentication and reservation forms are presentation only and are not connected to backend services.
