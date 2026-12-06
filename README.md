# ☀️ Salt & Sun

A responsive beach and coastal travel landing page with a sunny visual identity, interactive destination highlights, and a light/dark theme switcher.

## Live Demo

[View Salt & Sun](https://salt-sun.netlify.app/)

## Overview

Salt & Sun is a frontend project designed around a beach-travel concept. It introduces coastal destinations through a clean, welcoming interface and highlights different experiences visitors may look for when planning a seaside getaway.

**The visual theme is a key part of this project:** the interface uses a warm, sunny color palette in light mode and a deep, night-inspired palette in dark mode. Visitors can switch between the two themes using the toggle in the navigation bar.

## Features

- **Distinctive beach-inspired theme** with warm, sunny colors and coastal imagery
- **Light and dark modes** with a theme toggle in the navigation bar
- **React Context API** to share the selected theme across components
- **Interactive experience highlights** for Crystal Water, Surfing, Night Life, and Nature
- **Dynamic feature descriptions** that appear when a visitor selects a feature
- Responsive layout for mobile, tablet, and desktop screens
- Reusable React components and data-driven feature content

## Built With

- React 19
- TypeScript
- Tailwind CSS 4
- Vite
- React Context API
- CSS custom theme tokens

## Theme Design

Salt & Sun uses two complementary visual themes:

- **Light theme:** a bright, warm palette built around sunny yellow, cream, and earthy text colors.
- **Dark theme:** a deeper palette using navy, slate, and soft neutral text colors to create a night-time coastal atmosphere.

Theme state is managed through a custom context provider and consumed by the navigation bar and page components, allowing the interface to update when the visitor switches themes.

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

```bash
git clone YOUR_REPOSITORY_URL
cd Salt-Sun
npm install
npm run dev
```

Vite will print a local development URL in the terminal.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Runs the TypeScript build and creates a production build |
| `npm run lint` | Runs ESLint |
| `npm run preview` | Previews the production build locally |

## Project Structure

```text
src/
├── assets/       # Images and icons
├── components/   # App, navigation, hero, image, and feature components
├── context/      # Theme context and provider
├── data/         # Feature definitions and descriptions
├── types/        # TypeScript types
├── index.css     # Tailwind import and theme tokens
└── main.tsx      # Application entry point
```

## Current Scope

This project currently focuses on the landing-page experience and frontend interactions. The search field is part of the interface design; destination search and external travel-data/API integration are not implemented yet.

---

*Where the ocean meets exploration.*
