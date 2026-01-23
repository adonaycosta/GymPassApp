# 🏋️‍♂️ GymPassApp API

> Backend API inspired by Gympass, built with **Node.js**, **TypeScript**, **SOLID**, **Prisma**, and **automated tests (Unit + E2E)**.  
> Designed to demonstrate real-world backend architecture, testing strategies, and CI/CD practices.

---

## 📌 About the Project

**GymPassApp** is a backend application that simulates a gym membership and check-in system, inspired by real fitness platforms like Gympass.

This project was built as a **portfolio project**, focusing on:
- Clean Architecture
- SOLID principles
- Testable business rules
- Realistic CI/CD workflows
- Production-ready patterns

It represents my **current best work** as a backend developer.

---

## 🚀 Features

- 👤 User registration and authentication (JWT)
- 🏋️ Gym creation and search
- 📍 Nearby gyms search (geolocation logic)
- ✅ Gym check-in system
- ⏱️ Check-in validation with time constraints
- 📊 User metrics and check-in history
- 🔐 Secure password hashing
- 🧪 Fully tested use cases (unit + e2e)

---

## 🧱 Architecture & Design

This project follows **Clean Architecture** and **SOLID principles**.

### Key architectural decisions:
- **Use Cases** encapsulate business logic
- **Repositories** abstract data access
- **In-memory repositories** for unit tests
- **Prisma repositories** for integration/e2e
- **Zod** for environment variable validation
- Clear separation of concerns

```
src/
├── env/
├── http/
│   ├── controllers/
│   └── routes/
├── lib/
├── repositories/
│   ├── in-memory/
│   └── prisma/
├── use-cases/
└── utils/
```

---

## 🧪 Testing Strategy

The project implements **two layers of automated tests**:

### ✅ Unit Tests
- Test business rules in isolation
- Use in-memory repositories
- Fast and deterministic

### 🔁 E2E Tests
- Test the full application flow
- Real database (PostgreSQL)
- Run only on **Pull Requests**

---

## ⚙️ CI/CD (GitHub Actions)

The project uses **GitHub Actions** to ensure quality:

### 🧪 Unit Tests
- Run on every `push`

### 🔁 E2E Tests
- Run only on `pull_request`
- Uses PostgreSQL service

This mirrors **real-world team workflows**.

---

## 🛠️ Tech Stack

- **Node.js**
- **TypeScript**
- **Fastify**
- **Prisma ORM**
- **PostgreSQL**
- **Vitest**
- **Zod**
- **JWT**
- **pnpm**
- **GitHub Actions**

## 🎯 What This Project Demonstrates

- Backend architecture knowledge
- Strong understanding of testing strategies
- CI/CD pipeline design
- Clean and maintainable code
- Real-world development workflow
- Readiness for a **Junior Backend Developer role**

---

## 👨‍💻 Author

**Adonay Costa**  
Backend Developer focused on **Node.js & TypeScript**

- GitHub: https://github.com/adonaycosta  
- LinkedIn: https://www.linkedin.com/in/adonay-costa/

---

## ⭐ Final Notes

This project is part of my professional portfolio and represents my current technical level.  
Feedback and suggestions are welcome!

