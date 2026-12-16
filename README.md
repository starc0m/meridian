# Meridian

Meridian is a responsive restaurant website built with React and Vite. It includes a restaurant landing page, menu highlights, multilingual content, mobile navigation, an authentication interface, and a booking page scaffold.

## Features

- Responsive restaurant landing page with hero, popular dishes, about, booking information, and footer sections.
- Russian and English interface with translations in `src/i18n/`.
- Responsive navigation with a mobile side panel.
- Sign in and registration modal UI. Forms are presentation only and are not connected to an API.
- Booking route at `/booking` (currently a page scaffold).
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
│   ├── About/                # Restaurant introduction
│   ├── AuthModal/            # Sign in and registration UI
│   ├── Footer/               # Contact information and footer
│   ├── Hero/                 # Landing page hero
│   ├── Howblock/             # Booking information section
│   ├── Logo-container/       # Brand mark
│   ├── Modal/                # Reusable modal dialog
│   ├── Navbar/               # Main navigation
│   ├── SidePanel/            # Mobile navigation panel
│   ├── SwitchLang/           # Language selector
│   ├── dishCard/             # Menu item card
│   └── popular-dishes/       # Featured menu items
├── i18n/                     # Language context and translation files
├── pages/                    # Home and booking pages
├── App.jsx                   # Application layout and routes
├── index.css                 # Global styles and Tailwind theme
└── main.jsx                  # Application entry point
```

## Localization

The language selector switches between Russian (`ru`) and English (`en`). The selected language is stored in the browser when storage is available. Translation dictionaries are `src/i18n/ru.json` and `src/i18n/en.json`.

## Project status

This is a frontend project in development. Authentication and booking flows are not connected to backend services.
