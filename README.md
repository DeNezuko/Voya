# Voya

Voya is an intelligent travel planning experience built with React, TypeScript, Vite, and Tailwind CSS. It provides destination discovery, interactive trip planning, travel budgets, saved places, and AI-assisted itinerary experiences.

## Features

- Discover destinations and travel experiences
- Explore destinations with maps and curated recommendations
- Plan trips with daily timelines and budget insights
- View and manage saved destinations and trips
- Browse travel inspiration and popular destinations
- Generate AI-assisted travel guidance with Google Gemini

## Tech Stack

- React 19
- TypeScript
- Vite 6
- Tailwind CSS 4
- Three.js
- Google Gen AI SDK
- Lucide React
- Motion

## Project Structure

```text
FRONTEND/
├── public/
├── src/
│   ├── components/   # Layout, travel, destination, and UI components
│   ├── data/         # Mock destination, trip, and user data
│   ├── pages/        # Application views
│   ├── services/     # Destination, trip, planner, and saved-item services
│   └── types/        # Shared TypeScript types
├── index.html
├── metadata.json
├── package.json
└── vite.config.ts
```

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm or Bun

### Install Dependencies

```bash
cd FRONTEND
npm install
```

If using Bun:

```bash
cd FRONTEND
bun install
```

### Environment Variables

Copy the example environment file:

```bash
cp .env.example .env
```

Configure the following values:

```env
GEMINI_API_KEY="your-gemini-api-key"
APP_URL="your-application-url"
```

`GEMINI_API_KEY` is required for Gemini API requests. `APP_URL` is used for hosted application links, OAuth callbacks, and API endpoints.

Never commit real API keys or secrets to GitHub.

### Run Locally

```bash
npm run dev
```

The development server is available at:

```text
http://localhost:3000
```

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run TypeScript type checking |

## Production Build

```bash
npm run build
npm run preview
```

The generated production files are placed in the `dist` directory.

## Google AI Studio

This project can be deployed through Google AI Studio. The AI Studio configuration is documented in `.env.example` and `metadata.json`.

Configure secrets through the hosting provider or AI Studio Secrets panel rather than placing credentials directly in source code.

## License

No license has been specified for this project.