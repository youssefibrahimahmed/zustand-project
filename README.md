# Atelier — Modern E-commerce Storefront

A responsive e-commerce storefront built with **React, TypeScript, and Vite**. The project presents a curated collection of apparel, bags, desk accessories, and drinkware through a clean shopping experience with product details, a Zustand-powered cart, and light/dark themes.

## Preview

> Add your deployed Vercel URL here after deployment.

## Features

- **Homepage** with a hero section, category highlights, and featured products.
- **Product catalog** with dedicated collection pages for:
  - Apparel
  - Bags & Carry
  - Desk & Home
  - Drinkware
- **Product details** pages with descriptions, pricing, and add-to-cart actions.
- **Shopping cart** with quantity updates, item removal, subtotal calculation, and a demo discount-code interaction.
- **Theme switching** between a warm light theme (Atelier) and a dark theme (Noir).
- **Responsive layout** designed for desktop and mobile screens.
- **Toast notifications** for user feedback.

## Tech Stack

| Technology | Purpose |
| --- | --- |
| React 19 | UI development |
| TypeScript | Type safety |
| Vite | Development server and build tooling |
| Zustand | Shopping cart state management |
| React Router | Client-side routing |
| Material UI (MUI) | UI components and theme support |
| Tailwind CSS | Utility-first styling |
| Notistack | Snackbar notifications |
| Lucide React | Icons |

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/youssefibrahimahmed/zustand-project.git
   ```

2. Move into the project directory:

   ```bash
   cd zustand-project
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Run TypeScript checks and create a production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Project Structure

```text
src/
├── Compnents/   # Navigation, cart sidebar, footer, theme toggle, notifications
├── components/  # Reusable product and category components
├── Data/        # Product and collection data
├── Layout/      # Shared application layout
├── Pages/       # Home, collection, and product detail pages
├── Store/       # Zustand cart store
├── theme/       # MUI theme configuration
├── Types/       # TypeScript interfaces and types
├── assets/      # Images and visual assets
├── App.tsx      # Application routes
└── main.tsx     # Application entry point
```

## Deployment

This project is configured for deployment on **Vercel**. Import the GitHub repository into Vercel and use the following settings (Vercel can usually detect Vite automatically):

- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Install Command:** `npm install`

The included `vercel.json` rewrites application routes to `index.html`, so client-side routes also work when opened directly or refreshed.

## Notes

- Product and collection information is currently provided by local TypeScript data files.
- Cart state is managed in the browser with Zustand; no payment processing or backend checkout is connected.
- The discount-code interaction is a frontend demo and does not apply a real payment discount.

## Author

**Youssef Ibrahim Ahmed**

- GitHub: [@youssefibrahimahmed](https://github.com/youssefibrahimahmed)
