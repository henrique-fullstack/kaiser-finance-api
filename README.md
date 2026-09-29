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
- **Database:** PostgreSQL
- **ORM:** [Prisma](https://www.prisma.io/)
- **Containerization:** Docker & Docker Compose
- **Authentication:** JWT & Refresh Tokens
- **API Documentation:** Swagger / OpenAPI

---

## Current Milestone: Milestone 1 — Core Infrastructure

The initial phase focuses on establishing a rock-solid foundation, environment configuration, and containerized development workflow:

- [ ] **NestJS Initialization:** Baseline project setup with strict TypeScript configuration.
- [ ] **Containerization:** Docker & Docker Compose setup for localized development.
- [ ] **Database Setup:** PostgreSQL containerization and connection testing.
- [ ] **Environment Configuration:** Secure `.env` handling and validation schema.
- [ ] **Modular Architecture:** Core folder structure, global filters, and base module setup.

---

## Local Setup

### Prerequisites
- Node.js (v20+)
- Docker & Docker Compose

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

3. **Start Database Services:**
   ```bash
   docker-compose up -d
   ```

4. **Install Dependencies & Run Migrations:**
   ```bash
   npm install
   npx prisma migrate dev
   ```

5. **Start Application:**
   ```bash
   npm run start:dev
   ```

---

## Project Tracking

Task management, backlog, and feature sprints for this repository are actively maintained on **Linear**.

---

## License

This project is licensed under the MIT License.