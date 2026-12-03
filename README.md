# UTEST — Online Exams for UDESC

![Node](https://img.shields.io/badge/backend-Node%20%2B%20Express-339933)
![PostgreSQL](https://img.shields.io/badge/db-PostgreSQL-4169E1)
![Docker](https://img.shields.io/badge/run-Docker%20Compose-2496ED)

**An online exam platform where professors create tests and students take them with a timer and anti-cheating monitoring.**

This is a team project for UDESC built by [Luan Caetano](https://github.com/devluancaetano),
[ratzmann](https://github.com/ratzmann) and [Wolff10](https://github.com/Wolff10).
This repository holds the first iteration: authentication and the core screens.

> **Latest version:** development continued in **[ratzmann/UTEST](https://github.com/ratzmann/UTEST)**,
> which adds the exam timer, focus-loss (anti-cheating) alerts, results pages, an admin area and accessibility features (dark mode, larger fonts).

## Features in this iteration

- Separate sign-up and login for professors and students. Students must use their institutional `@edu.udesc.br` email.
- JWT authentication with bcrypt-hashed passwords.
- Screens for professors (exam list, exam creation) and for students (taking an exam, submission confirmation).

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | Static HTML/CSS/JS served by Nginx |
| Backend | Node.js, Express, JWT, bcrypt |
| Database | PostgreSQL 16 |
| Infrastructure | Docker Compose (database health check, environment-based config) |

## Running locally

```bash
cp .env.example .env      # adjust the secrets
docker compose up --build
```

- Frontend: http://localhost:8081
- API: http://localhost:8080

## Structure

```
backend/
  src/config/       Database and JWT configuration
  src/middleware/   Authentication middleware
  src/models/       Professor and student models
  src/routes/       Auth routes
frontend/           Pages, styles and scripts (served by Nginx)
docker-compose.yml  PostgreSQL + API + frontend
```

## My contribution

I created the repository and built the exam-creation screen (`cadastroProva`) and the
submission confirmation screen (`finalizacaoProva`).
