# AI Guidance & Coding Rules

## Coding Rules

- Strictly follow a layered architecture (Routes -> Services -> Models).
- Keep functions small, clear, and focused on a single responsibility.
- Do NOT mix business logic in routes/controllers.
- Use explicit, meaningful naming conventions.
- Remove unnecessary complexity; prefer clarity over cleverness.
- Produce clean, predictable, production-ready code.

## Constraints

- **Backend:** Python (Flask), PostgreSQL, JWT Auth, Bcrypt, Marshmallow/Pydantic schemas.
- **Frontend:** React, TailwindCSS, functional components, Context API.
- Do NOT use unnecessary libraries.
- Comments are required ONLY where absolutely necessary (e.g., complex business rules).

## Validation Rules

- Validate ALL inputs on both backend and frontend.
- Utilize strict schemas for request parsing and response serialization.
- Prevent invalid states before they hit the database.
- Always return proper HTTP status codes matching the context (`400 Bad Request`, `401 Unauthorized`, `404 Not Found`, etc).
- Catch exceptions and log errors with clear messages (do not leak stack traces to the client).
