# Kaiser Finance API

> High-performance, modular backend service for personal finance management and budget tracking.

[![Status](https://img.shields.io/badge/Status-In%20Development-blue.svg)]()
[![Node.js](https://img.shields.io/badge/Node.js-v20%2B-green.svg)]()
[![NestJS](https://img.shields.io/badge/Framework-NestJS-red.svg)]()
[![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL-blue)]()

---

## Overview

The **Kaiser Finance API** is built to handle robust financial operations, ledger tracking, and budget categorization with high efficiency, strict typing, and scalability in mind. Designed with Clean Architecture principles, it serves as the core financial engine for the Kaiser ecosystem.

---

## Tech Stack & Architecture

- **Framework:** [NestJS](https://nestjs.com/) (TypeScript)
- **Database:** PostgreSQL (Supabase)
- **ORM:** [Prisma](https://www.prisma.io/)
- **Authentication:** JWT & Refresh Tokens
- **API Documentation:** Swagger / OpenAPI

---

## Current Milestone: Milestone 1 — Core & Infrastructure

Initial setup, ConfigModule, Prisma + Supabase connection, base structure, and global error handling:

- [ X ] **Finalize project skeleton and initial commit:** Set up the initial Nest.js repository structure, environment variable templates, and README.md milestones so the project has a clean baseline commit.
- [  ] **Configure ConfigModule with environment validation:** Load and validate environment variables via Nest.js ConfigModule so configuration issues fail fast on startup.
- [  ] **Connect Prisma v7 and global error handling:** Configure stable Prisma v7 with the Supabase PostgreSQL database and add a global exception filter for consistent error responses.

---

## Local Setup

### Prerequisites
- Node.js (v20+)
- A Supabase project with a PostgreSQL database connection string

### Running Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/henrique-fullstack/kaiser-finance-api.git
   cd kaiser-finance-api
   ```

2. **Environment Variables:**
   Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```

3. **Install Dependencies & Run Migrations:**
   ```bash
   npm install
   npx prisma migrate dev
   ```

4. **Start Application:**
   ```bash
   npm run start:dev
   ```

---

## Project Tracking

Task management, backlog, and feature sprints for this repository are actively maintained on **Linear**.

---

## License

This project is licensed under the MIT License.
