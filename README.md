# Quizz Builder

This repository contains a full-stack application with a NestJS backend and a Next.js frontend for managing quizzes.

## Table of Contents
- [Quizz Builder](#quizz-builder)
  - [Table of Contents](#table-of-contents)
  - [Getting Started](#getting-started)
  - [Start Frontend and Backend](#start-frontend-and-backend)
    - [Backend (NestJS)](#backend-nestjs)
    - [Frontend (Next.js)](#frontend-nextjs)
  - [Set Up Database](#set-up-database)
  - [Create Sample Quiz](#create-sample-quiz)
    - [Example JSON request body:](#example-json-request-body)
    - [Using Prisma Studio](#using-prisma-studio)
  - [Additional Notes](#additional-notes)
  - [API Documentation (Swagger)](#api-documentation-swagger)
  - [Additional Notes](#additional-notes-1)

---

## Getting Started

Clone the repository:
```bash
git clone https://github.com/nahtanpng/quiz-builder
cd quiz-builder
```

---

## Start Frontend and Backend

### Backend (NestJS)
1. Install dependencies:
    ```bash
    cd backend
    npm install
    ```
2. Start the backend server:
    ```bash
    npm run start:dev
    ```

### Frontend (Next.js)
1. Install dependencies:
    ```bash
    cd frontend
    npm install
    ```
2. Start the frontend server:
    ```bash
    npm run dev
    ```

---

## Set Up Database

1. Start the database using Docker Compose:
    ```bash
    cd backend
    docker-compose up -d
    ```
2. Run Prisma migrations and Prisma Generate:
    ```bash
    cd backend
    npx prisma migrate dev
    npx prisma generate
    ```
3. (Optional) Open Prisma Studio to view/manage data:
    ```bash
    npx prisma studio
    ```

---

## Create Sample Quiz

You can create a sample quiz using the backend API or via Prisma Studio.

### Example JSON request body:
```json
{
  "title": "Sample Quiz",
  "questions": [
    {
      "text": "What is 2 + 2?",
      "type": "INPUT",
      "correctAnswer": "4"
    },
    {
      "text": "Select all prime numbers.",
      "type": "CHECKBOX",
      "options": [
        { "text": "2", "isCorrect": true },
        { "text": "3", "isCorrect": true },
        { "text": "4", "isCorrect": false }
      ]
    },
    {
      "text": "Is the sky blue?",
      "type": "BOOLEAN",
      "options": [
        { "text": "True", "isCorrect": true },
        { "text": "False", "isCorrect": false }
      ]
    }
  ]
}
```

### Using Prisma Studio
1. Run `npx prisma studio` in the `backend` folder.
2. Add a new quiz record via the web UI.

---


## Additional Notes

---

## API Documentation (Swagger)

The backend provides interactive API documentation using Swagger UI.

Once the backend server is running, access Swagger at:

```
http://localhost:3000/api
```

Use Swagger to explore available endpoints, view request/response formats, and test API calls directly from your browser.

---

## Additional Notes
- Backend runs on port 3000 by default.
- Frontend runs on port 3001 by default.
- Update environment variables as needed in `.env` files.

---
