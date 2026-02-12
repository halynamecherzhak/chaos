## Test Service

---

## Setup Instructions

### Prerequisites

* Node.js >= 18
* Docker & Docker Compose
* npm

### 1. Install dependencies

```bash
npm install
```

### 2. Start application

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

Get all vulnerabilities:

curl --location 'http://localhost:8080/chaos/vulnerabilities'

Get vulnerabilities grouped by IP:
curl --location 'http://localhost:8080/chaos/vulnerabilities-by-ip'

---

## Author
Halyna Mecherzhak - Backend / Node.js Engineer
