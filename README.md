
  # WaterSense — Imagine Cup Prototype

  WaterSense is an AI-powered SaaS prototype to detect water waste (leaks, abnormal consumption) in buildings before they become costly problems. This repository contains the frontend built with Vite + React + TypeScript for our Microsoft Imagine Cup 2026 submission.

  Codename used in the demo script: "AquaGuard".

  > Note: This is a prototype intended for demonstration and evaluation purposes only.

  ---



  ## Features
  - Intelligent baseline learning (≈10 days) with adaptive thresholds
  - Real-time KPIs and anomaly highlighting (charts, trends)
  - Prioritized alerting with context, recommendations, and locations
  - Flexible data ingestion: CSV upload, manual entry, sensor-ready interfaces
  - Prototype UI aligned with modern design system components

  ---

  ## Tech Stack
  - Vite (React + TypeScript)
  - Radix UI primitives, shadcn-style components
  - Tailwind CSS utilities
  - Recharts for data visualization
  - React Router for client-side navigation

  ---

  ## Getting Started

  ### Prerequisites
  - Node.js 18+ and npm

  ### Install
  ```bash
  npm install
  ```

  ### Run (Dev)
  ```bash
  npm run dev
  ```

  This starts the Vite dev server. Open the printed local URL in your browser.

  ### Build (Prod)
  ```bash
  npm run build
  ```

  The production build will be emitted into `dist/`.

  ---

  ## Project Structure (Frontend)

  - `src/components/Landing.tsx` — Hero and value proposition
  - `src/components/Dashboard.tsx` — KPIs, charts, baseline vs. current
  - `src/components/Alerts.tsx` — Alert list, severity, details, actions
  - `src/components/Analysis.tsx` — Model view, thresholds, confidence
  - `src/components/ConsumptionData.tsx` — Data management (CSV/manual/sensors)

  Supporting UI primitives live under `src/components/ui/` and shared styles under `src/styles/`.

  ---

  ## Data & AI Notes
  - All metrics shown in the demo are representative for prototype purposes.
  - The AI/ML behavior and thresholds are modeled for demonstration; production integration would connect to real sensor data and backends.

  ---

  ## Credits
  Built by:  Joel Cuascota, Juan Pablo Morillo and Washington Simba.

  Special thanks to the Imagine Cup community and mentors.

  ---

  ## Status
  - Prototype for Microsoft Imagine Cup 2026
  - Frontend-only repository; backend services and sensor integrations are mocked/stubbed for the demo

  ---

  ## Design Reference
  Original design inspiration: https://www.figma.com/design/X1r5f6jjdajmYf2K5niuLo/SaaS-Water-Monitoring-Platform

  ---

  ## License
  This project is provided for competition demo and evaluation purposes only. All rights reserved by the authors.
  