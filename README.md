# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

# Catering reservation & ordering

This project is a simple catering reservations and ordering front-end backed by localStorage for easy local/demo use (no external backend required).

Setup summary:
- Run `npm install` to install dependencies.
- Run `npm run dev` to start the dev server.

Features in this version:
- `src/api.js` — localStorage-backed API (menuItems, reservations, orders) with a small seed and helper functions.
- `src/components/ReservationForm.jsx` — create reservations (stored locally).
- `src/components/MenuList.jsx` — shows seeded `menuItems` and lets you add items to an order.
- `src/components/OrderForm.jsx` — create orders (stored locally).
- `src/components/AdminView.jsx` — simple admin sign-in (local credentials) and lists reservations & orders.

Local dev notes:
- The app seeds sample `menuItems` and a default admin account on first run.
  - Default admin: `admin@local` / `adminpass`
- To modify seed data or admin credentials, edit `src/api.js` or update localStorage in the browser devtools.

