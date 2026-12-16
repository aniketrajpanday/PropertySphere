# PropertySphere

**Property Listings, Rental Lifecycle & Facility Management Platform**

PropertySphere is a real estate and rental management demo built with Next.js, TypeScript, Node.js and Express.js.

## Features

- View available properties.
- Submit property inquiries.
- Submit rental applications.
- Submit maintenance requests.
- View inquiry, application and maintenance records.
- REST API integration between frontend and backend.

## Tech Stack

**Frontend**
- Next.js
- React
- TypeScript
- Tailwind CSS

**Backend**
- Node.js
- Express.js
- REST API

## Project Structure

```text
PropertySphere/
├── api/
│   ├── index.js
│   └── package.json
└── web/
    ├── app/
    │   └── page.tsx
    ├── package.json
    └── ...
```

## Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/aniketrajpanday/PropertySphere.git
cd PropertySphere
```

### 2. Start the backend

```bash
cd api
npm install
node index.js
```

Backend runs at:

`http://localhost:5000`

### 3. Start the frontend

Open another terminal:

```bash
cd web
npm install
npm run dev
```

Frontend runs at:

`http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/properties` | Get properties |
| GET | `/api/inquiries` | Get inquiries |
| POST | `/api/inquiries` | Create inquiry |
| GET | `/api/applications` | Get applications |
| POST | `/api/applications` | Submit application |
| GET | `/api/maintenance` | Get maintenance requests |
| POST | `/api/maintenance` | Create maintenance request |

## Current Project Status

This repository contains a working-demo implementation of the core property listing and request workflows.

**Current limitations:**
- Data is stored in memory and resets when the backend restarts.
- PostgreSQL database is not integrated.
- Authentication and role-based access are not implemented.
- Lease, rent, deposit and payment workflows are not implemented.
- Redis, Python FastAPI, automated tests, Docker and CI/CD are not yet implemented.

This is a learning/demo MVP and not a complete production-ready implementation of all 15 advanced assessments.

## Author

GitHub: https://github.com/aniketrajpanday

---

**Project:** PropertySphere  
**Category:** Real Estate & Property Management
