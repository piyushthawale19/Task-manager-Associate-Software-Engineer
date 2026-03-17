# Task Management System

A production-quality task management system built with Flask, React, and PostgreSQL.

## Architecture Decisions

- **Backend (Python/Flask):** Follows a strict layered architecture:
  - `routes/`: Thin API endpoints handling request/response.
  - `services/`: Core business logic and database interactions.
  - `models/`: SQLAlchemy database models.
  - `schemas/`: Marshmallow validation schemas for all inputs.
  - `config/`: Centralized application settings.
- **Frontend (React):** Uses Vite for fast builds and TailwindCSS for a modern, responsive UI.
  - `context/`: AuthContext for global session management.
  - `services/`: Centralized API service using Axios with JWT interceptors.
- **Security:**
  - Password hashing with Bcrypt and robust salting.
  - JWT-based authentication with Access and Refresh token system.
  - Refresh token rotation for extended sessions.

## Tradeoffs

- **SQLite for Testing:** Used an in-memory SQLite database for unit tests to ensure speed and isolation, while production uses PostgreSQL.
- **State Management:** Used React Context API for simplicity, as the application scale did not require Redux.

## AI Usage Explanation

- Developed under a "Strict Senior Code Reviewer" persona.
- AI was used to generate boilerplates, implement layered logic, and write unit tests.
- Every piece of code was structured to avoid mixing concerns, following the principle of "Routes -> Services -> Models".

## Installation

### Backend
1. `cd backend`
2. `pip install -r requirements.txt`
3. `python app.py`

### Frontend
1. `cd frontend`
2. `npm install`
3. `npm run dev`
