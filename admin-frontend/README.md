# Harmony Admin Frontend

Frontend application for the Harmony Intelligent Networking Platform Admin System.

The Admin Portal allows authorized administrators to create and manage networking events, upload and process participant data, generate networking matches, manage participants, generate event QR codes, and monitor event analytics.

## Technologies

- Vue.js 3
- Vite
- Vue Router
- Vue I18n
- Microsoft Authentication Library (MSAL)
- JavaScript

## Prerequisites

- Node.js 20.19.0 or later
- npm

## Installation

Clone the repository:

git clone https://github.com/halahajyahia/harmony-admin-frontend.git

Navigate to the project directory:

cd harmony-admin-frontend

Install dependencies:

npm install



## Environment Configuration

Create a local `.env` file based on `.env.example`.

Required variables:

```env
VITE_API_BASE_URL=
VITE_APP_BASE_URL=
VITE_PARTICIPANT_APP_BASE_URL=
```

Do not commit the `.env` file to GitHub.


## Running Locally

Start the development server:

npm run dev

## Available Commands

npm run dev
npm run build
npm run preview
npm run lint
npm run format

## Production

Production application:

https://harmony-admin-frontend.vercel.app

## Authentication

Administrator authentication is handled using Microsoft Entra ID.

Only Microsoft accounts authorized for the Harmony Admin application can access the Admin Portal.

## Related Backend

Admin Backend repository:

https://github.com/halahajyahia/harmony-admin-backend

## Documentation

Detailed system documentation is provided separately in:

- Admin User Guide
- Technical Guide – Admin System
- Development Guide – Admin System
