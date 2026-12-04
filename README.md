import pypandoc

readme = r"""# CryptoScrape – Cryptocurrency Market Dashboard

A full-stack cryptocurrency market monitoring application that scrapes market data from CoinMarketCap using a custom PHP scraping engine and presents it through an interactive React dashboard.

**Live Demo:** https://cryptoscrape.vercel.app/  
**Backend API:** https://cryptoscrape-api.onrender.com/api.php  
**Repository:** https://github.com/hussainjameel/cryptoscrape

---

## Overview

CryptoScrape combines a PHP-based web scraping backend with a React and TypeScript frontend to collect, process and visualise cryptocurrency market information.

The backend retrieves market data using cURL, extracts and processes the relevant information, and exposes it through a JSON API. The frontend consumes this API and displays cryptocurrency rankings, market statistics and performance indicators through an interactive dashboard.

The application is containerised using Docker, with the backend deployed on Render and the frontend hosted on Vercel.

## Features

- **Market Data Scraping:** Extracts cryptocurrency market information from CoinMarketCap.
- **JSON API:** Provides structured cryptocurrency data through a PHP API endpoint.
- **Market Overview:** Displays total market capitalisation, 24-hour trading volume and market dominance.
- **Market Performance:** Identifies gainers and losers based on 24-hour price changes.
- **Search:** Find cryptocurrencies by name or symbol.
- **Filtering:** Filter assets by market performance and category.
- **Sorting:** Organise cryptocurrency records by rank, price and market capitalisation.
- **Pagination:** Navigate through cryptocurrency records.
- **Data Refresh:** Retrieve updated market information through the dashboard.

## Technology Stack

| Technology | Purpose |
|---|---|
| PHP | Backend scraping engine and API development |
| cURL | HTTP requests and source retrieval |
| DOM Parsing | HTML content extraction |
| React | Frontend application |
| TypeScript | Static typing and application structure |
| Vite | Frontend development and production builds |
| CSS | Dashboard styling and responsive layout |
| Docker | Backend containerisation |
| Render | PHP backend deployment |
| Vercel | Frontend deployment |

## Architecture

CryptoScrape uses a decoupled frontend and backend architecture.

```text
              CoinMarketCap
                    |
                    v
             PHP Scraping Engine
               (cURL / DOM)
                    |
                    v
                JSON API
                    |
                    v
             React + TypeScript
                Dashboard
                    |
                    v
              User Interface
```

### Backend – PHP

- Retrieves source content using cURL.
- Extracts and processes cryptocurrency market information.
- Normalises extracted records.
- Exposes structured data through a JSON API.

### Frontend – React & TypeScript

- Fetches cryptocurrency data from the PHP API.
- Displays market statistics and cryptocurrency rankings.
- Implements search, filtering, sorting and pagination.
- Uses reusable React components and shared application state.

### Deployment – Docker, Render & Vercel

- Created a custom Dockerfile to package the PHP runtime, dependencies and backend application.
- Deployed the containerised PHP backend as a Render web service.
- Hosted the React production build on Vercel.
- Configured frontend-to-backend communication through environment variables and CORS.

## Project Structure

```text
cryptoscrape/
│
├── backend/
│   ├── api.php
│   ├── scraper.php
│   └── Dockerfile
│
├── frontend/
│   ├── src/
│   │   ├── App.tsx
│   │   ├── Navbar.tsx
│   │   ├── DashboardHeader.tsx
│   │   ├── MarketOverview.tsx
│   │   └── CryptoTable.tsx
│   │
│   ├── .env.example
│   ├── package.json
│   └── vite.config.ts
│
└── README.md
```

## Getting Started

### Prerequisites

- PHP with the cURL extension enabled
- Node.js and npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/hussainjameel/cryptoscrape.git

cd cryptoscrape
```

### 2. Start the PHP Backend

Open a terminal in the project root:

```bash
php -S localhost:8000 -t backend
```

The backend API will be available at:

```text
http://localhost:8000/api.php
```

### 3. Configure the Frontend

Navigate to the frontend directory:

```bash
cd frontend
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:8000
```

### 4. Install Dependencies

```bash
npm install
```

### 5. Start the Frontend

```bash
npm run dev
```

Vite will provide a local development URL, typically:

```text
http://localhost:5173
```

## Production Deployment

| Component | Platform | Deployment Method |
|---|---|---|
| PHP Backend | Render | Docker container |
| React Frontend | Vercel | Vite production build |

The frontend connects to the deployed backend through the `VITE_API_URL` environment variable.

## Key Outcomes

- Developed a custom PHP-based cryptocurrency scraping engine.
- Retrieved and processed 100 cryptocurrency records.
- Built a JSON API for frontend data consumption.
- Delivered an interactive React and TypeScript dashboard.
- Containerised and deployed the PHP backend using Docker.
- Successfully deployed and integrated the frontend and backend as separate services.

## Future Improvements

- Introduce automated periodic data collection.
- Implement historical market data tracking.
- Add interactive price charts and historical performance analysis.
- Improve scraping resilience and error handling.
- Introduce automated backend health checks and monitoring.

---

**Developed by Hussain Jameel**  
[Portfolio](https://hussainjameel.dev/) · [GitHub](https://github.com/hussainjameel)
"""

output_path = "/mnt/data/README.md"
pypandoc.convert_text(readme, "md", format="md", outputfile=output_path, extra_args=["--standalone"])
print(output_path)
