# InfraPulse

InfraPulse is an AI-powered urban infrastructure inspection, risk-mapping, and civic incident monitoring platform. It combines a multi-module React operations dashboard, interactive geospatial risk heatmaps, OTP-secured role access, and automated Vision AI defect analysis for roads, bridges, and water systems.

## Architecture

Here is an overview of the InfraPulse system architecture:

![InfraPulse Architecture](docs/architecture.svg)

## Key Features

- **AI Vision Inspection (`AIAnalysis` & `PixelScanner`)**: Upload infrastructure photographs for automated defect classification, severity scoring, and repair recommendations via Groq Llama 4 Maverick / xAI Grok-2-Vision (`POST /api/analyze`) with a client-side Gemini Vision fallback.
- **Interactive Geospatial Risk Heatmap**: Real-time asset markers, severity badges, and density heatmaps powered by Leaflet and `leaflet.heat` with drill-down asset inspection modals.
- **Dedicated Civic Modules**: Specialized views for Overview telemetry, Road Networks, Water Systems, Active Alerts, Inspection Reports, Settings, and User Profile.
- **OTP Email Authentication**: Passwordless 6-digit OTP verification flow backed by Express 5 and Nodemailer Gmail SMTP (`POST /api/auth/send-otp`, `POST /api/auth/verify-otp`).

## Tech Stack

- **Frontend**: React 19, Vite, Tailwind CSS v4, React Router v7, Framer Motion, Recharts, Leaflet, Lucide React
- **Backend**: Node.js, Express 5, Nodemailer, dotenv, CORS
- **AI Vision**: Groq (`llama-4-maverick`) / xAI (`grok-2-vision`) via backend proxy + Google Gemini Vision fallback

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables**

   Create a `.env` file in the project root:

   ```env
   GROQ_API_KEY=your_groq_or_xai_api_key
   EMAIL_USER=your_gmail_address
   EMAIL_PASS=your_gmail_app_password
   PORT=3001
   ```

3. **Run the full stack (Vite + Express)**

   ```bash
   npm run dev:full
   ```

4. **Build for production**

   ```bash
   npm run build
   ```
