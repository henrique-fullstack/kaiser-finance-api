# Kaiser Finance API

> Modular backend service for personal finance management, ledger tracking, and budget categorization.

[![Status](https://img.shields.io/badge/Status-In%20Development-blue.svg)]()
[![Python](https://img.shields.io/badge/Language-Python-blue.svg)]()
[![FastAPI](https://img.shields.io/badge/Framework-FastAPI-green.svg)]()
[![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL-blue)]()

---

## Overview

**Kaiser Finance API** is a backend service built with Python and FastAPI, focused on strict typing, predictable domain boundaries, automated testing, and containerized PostgreSQL workflows. It evolves concepts from the Kaiser Finance ecosystem into a clean, maintainable API foundation.

---

## Tech Stack & Architecture

- **Framework:** [FastAPI](https://fastapi.com/) (Python, Pydantic validation)
- **Database:** PostgreSQL (via Docker / Docker Compose)
- **ORM & Migrations:** [SQLAlchemy](https://www.sqlalchemy.org/) + [Alembic](https://alembic.sqlalchemy.org/)
- **Testing:** `pytest`
- **Authentication:** JWT & Refresh Tokens
- **API Documentation:** OpenAPI / Swagger (`/docs`)

---

## Local Setup

### Prerequisites
- Python 3.12+
- Docker & Docker Compose (for PostgreSQL)

### Running Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/henrique-fullstack/kaiser-finance-api.git
   cd kaiser-finance-api
   ```

2. **Create and activate a virtual environment**
    ```bash
   python -m venv .venv
    source .venv/bin/activate  # On Windows: .venv\Scripts\activate
    ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Configure environment variables:**
   ```bash
   cp .env.example .env
   ```

5. **Start PostgreSQL and apply migrations:**
   ```bash
   docker compose up -d db
   alembic upgrade head
   ```


6. **Start the API:**
   ```bash
   uvicorn src.main:app --reload
   ```

6. **Run tests:**
   ```bash
   pytest
   ```

---

## Project Tracking

Issues, pull requests, and milestones are tracked via **GitHub Projects** alongside the codebase:

* Core & Structure
* Users & Authentication
* Accounts & Transactions
* Filters & Docs

---

## License

This project is licensed under the MIT License.