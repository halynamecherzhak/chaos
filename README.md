## Test Service

---

## Setup Instructions

### Prerequisites

* Node.js >= 18
* Docker & Docker Compose
* npm

### 1. Start PostgreSQL

```bash
docker compose up -d
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run database migrations

```bash
npx prisma migrate dev
```

### 4. Start application

```bash
npm run start:dev
```

Application will be available at:

```
http://localhost:8080
```

---

## Tests & Quality

```bash
npm run lint
npm run format
npm run test
```

---

## API Usage Examples (curl)

---

## Author
Halyna Mecherzhak - Backend / Node.js Engineer
