# HookLab

**A webhook testing and inspection platform built with Node.js, TypeScript, Express, and MySQL.**

HookLab allows developers to create webhook endpoints, receive HTTP requests, and inspect incoming webhook data through a REST API.

## Features

- **Authentication:** User registration and login using JWT.
- **Endpoint Management:** Create and delete personal webhook endpoints.
- **Webhook Inspection:** Capture incoming HTTP requests, including their methods, headers, query parameters, and bodies.
- **Request Management:** Retrieve requests associated with individual endpoints or across all your endpoints.
- **Filtering:** Filter webhook requests by HTTP method.
- **Pagination:** Retrieve requests using configurable limits and offsets.
- **Database Relationships:** Manage users, endpoints, and webhook requests using Sequelize associations.
- **Centralized Error Handling:** Handle application, validation, database, and authentication errors.
- **Logging:** Application logging with Winston and Debug.

## Tech Stack

| Technology | Purpose               |
| ---------- | --------------------- |
| Node.js    | JavaScript runtime    |
| TypeScript | Type safety           |
| Express 5  | REST API framework    |
| MySQL      | Relational database   |
| Sequelize  | ORM                   |
| JWT        | Authentication        |
| bcrypt     | Password hashing      |
| Winston    | Application logging   |
| Debug      | Development debugging |

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- MySQL
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/Abolfazl-Rahimi/Hooklab.git
```

Navigate to the project directory:

```bash
cd Hooklab
```

Install dependencies:

```bash
npm install
```

### Environment Variables

Create a `.env` file in the root directory:

```env
PORT=8000

DB_NAME=your_database
DB_USER=your_username
DB_PASSWORD=your_password
DB_HOST=localhost
DB_PORT=3306

JWT_SECRET_KEY=your_secret_key
```

Replace the placeholder values with your actual configuration.

### Run the Project

Build the TypeScript source:

```bash
npm run build
```

Start the application:

```bash
npm start
```

For development:

```bash
npm run dev
```

## API Routes

All routes are prefixed with `/api`.

### Health Check

| Method | Endpoint  | Description            |
| ------ | --------- | ---------------------- |
| GET    | `/health` | Check API availability |

### Authentication

| Method | Endpoint         | Description         |
| ------ | ---------------- | ------------------- |
| POST   | `/auth/register` | Register a new user |
| POST   | `/auth/login`    | Authenticate a user |

### Endpoints

These routes require authentication.

| Method | Endpoint            | Description                            |
| ------ | ------------------- | -------------------------------------- |
| POST   | `/endpoints/`       | Create a webhook endpoint              |
| DELETE | `/endpoints/delete` | Delete an endpoint                     |

### Webhooks

| Method | Endpoint                | Description                                   |
| ------ | ----------------------- | --------------------------------------------- |
| ANY    | `/webhooks/:identifier` | Receive and store an incoming webhook request |

### Requests

These routes require authentication.

| Method | Endpoint                  | Description                               |
| ------ | ------------------------- | ----------------------------------------- |
| GET    | `/endpoints/:id/requests` | Retrieve requests for a specific endpoint |
| GET    | `/requests`               | Retrieve requests across your endpoints   |
| GET    | `/requests/:id`           | Retrieve a specific requests              |

The requests endpoint supports filtering and pagination.

Example:

```http
GET /api/requests?method=POST&limit=20&offset=0
```

## Project Structure

```text
HookLab/
├── src/
│   ├── config/
│   ├── controllers/
│   ├── interfaces/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── app.ts
│   └── server.ts
├── migrations/
├── .env
├── .gitignore
├── package.json
└── tsconfig.json
```

## Project Goals

HookLab is also a backend engineering learning project. Its development focuses on building a maintainable and scalable backend while exploring:

- Database migrations and relational database design.
- Automated testing.
- Docker and containerization.
- Redis for caching and background processing.
- WebSockets for real-time updates.
- Production-ready backend architecture.

## Status

**Under active development.**

More features and improvements are planned.
