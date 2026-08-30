# Harmony Admin Backend

Backend API for the Harmony Intelligent Networking Platform Admin System.

The backend handles administrator authentication, event management, participant management, participant-file processing, Azure Cosmos DB access, Azure Blob Storage operations, analytics, and integration with the matching service.

## Technologies

- Node.js
- Express.js
- Azure Cosmos DB
- Azure Blob Storage
- Microsoft Entra ID
- Multer
- XLSX

## Prerequisites

- Node.js
- npm
- Access to the required Azure resources
- Microsoft Entra ID configuration

## Installation

Clone the repository:

git clone https://github.com/halahajyahia/harmony-admin-backend.git

Navigate to the project directory:

cd harmony-admin-backend

Install dependencies:

npm install

## Environment Configuration

Create a local `.env` file based on `.env.example`.

Required variables:

```env
PORT=
COSMOS_ENDPOINT=
COSMOS_KEY=
COSMOS_DATABASE_ID=
COSMOS_ADMINS_CONTAINER_ID=
COSMOS_EVENTS_CONTAINER_ID=
COSMOS_EVENTS_PARTICIPANTS_CONTAINER_ID=
MICROSOFT_TENANT_ID=
MICROSOFT_API_CLIENT_ID=
MICROSOFT_CLIENT_APP_ID=
AZURE_STORAGE_CONNECTION_STRING=
AZURE_STORAGE_CONTAINER_NAME=
FRONTEND_URL=
MATCHING_SERVICE_URL=
```

Sensitive values must not be committed to GitHub.

## Running Locally

Start the backend:

npm run dev

or:

npm start

## Main API Areas

- Administrator authentication and profile management
- Event management
- Participant management
- Participant-file upload and processing
- Event analytics
- Matching-service integration
- Health check

## Production

Production backend:

https://harmony-admin-backend.onrender.com

Health endpoint:

https://harmony-admin-backend.onrender.com/api/health

## Related Frontend

Admin Frontend repository:

https://github.com/halahajyahia/harmony-admin-frontend

## Documentation

Detailed system documentation is provided separately in:

- Admin User Guide
- Technical Guide – Admin System
- Development Guide – Admin System
