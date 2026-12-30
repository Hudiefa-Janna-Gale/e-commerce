# 🌙 Nightfold — E-commerce Store

A full-stack e-commerce app with an Apple / Nightfold-inspired dark UI.
Shoppers can browse products, add to cart and check out online. Admins manage
the catalog and orders. Authentication & authorization via JWT with two roles:
**USER** and **ADMIN**.

## Tech stack

| Layer      | Technology                                   |
|------------|----------------------------------------------|
| Frontend   | React 18 · Vite · Tailwind CSS · React Router |
| Backend    | Spring Boot 3 · Java 21 · Spring Security     |
| Auth       | JWT (stateless)                               |
| Database   | PostgreSQL 16                                 |
| Deploy     | Docker · Docker Compose · Nginx               |

## Features

- 🔐 Register / login with JWT auth; role-based access (USER / ADMIN)
- 🛍️ Product catalog with categories, search & featured items
- 🛒 Cart (persisted locally) and online checkout flow
- 📦 Order history per user
- 🛠️ Admin dashboard: create / edit / delete products, manage order status, revenue stats
- 🎨 Single centered container (`container mx-auto`), responsive, dark premium design

---

## Quick start (Docker — recommended)

Everything is dockerized. From the project root:

```bash
cp .env.example .env        # optional: edit secrets
docker compose up --build
```

Then open:

| App            | URL                          |
|----------------|------------------------------|
| **Store**      | http://localhost             |
| Backend API    | http://localhost:8080/api    |
| PostgreSQL     | localhost:5433               |

The database is seeded on first run with demo products and an admin account.

### Default accounts

| Role  | Email                 | Password   |
|-------|-----------------------|------------|
| Admin | `admin@nightfold.com` | `admin123` |

Regular users are created via the **Join / Register** page.

To stop: `docker compose down` (add `-v` to also wipe the database volume).

---

## Local development (without Docker)

You need the Postgres container (or a local Postgres) running first.

```bash
docker compose up -d db
```

**Backend** (http://localhost:8080):

```bash
cd backend
./mvnw spring-boot:run      # or: mvn spring-boot:run
```

**Frontend** (http://localhost:5173, proxies /api to :8080):

```bash
cd frontend
npm install
npm run dev
```

---

## API overview

| Method | Endpoint                     | Access  | Description              |
|--------|------------------------------|---------|--------------------------|
| POST   | `/api/auth/register`         | Public  | Create a user account    |
| POST   | `/api/auth/login`            | Public  | Log in, returns JWT      |
| GET    | `/api/auth/me`               | Auth    | Current user             |
| GET    | `/api/products`              | Public  | List (filter `?category=` / `?search=`) |
| GET    | `/api/products/featured`     | Public  | Featured products        |
| GET    | `/api/products/{id}`         | Public  | Product detail           |
| POST   | `/api/products`              | Admin   | Create product           |
| PUT    | `/api/products/{id}`         | Admin   | Update product           |
| DELETE | `/api/products/{id}`         | Admin   | Delete product           |
| POST   | `/api/orders`                | Auth    | Checkout (create order)  |
| GET    | `/api/orders/mine`           | Auth    | My orders                |
| GET    | `/api/orders`                | Admin   | All orders               |
| PUT    | `/api/orders/{id}/status`    | Admin   | Update order status      |

---

## Project structure

```
.
├── docker-compose.yml        # db + backend + frontend
├── .env.example
├── backend/                  # Spring Boot API
│   ├── Dockerfile
│   └── src/main/java/com/nightfold/shop/
│       ├── auth/             # register / login / JWT
│       ├── user/             # User entity + roles
│       ├── product/          # catalog
│       ├── order/            # checkout + orders
│       ├── security/         # JWT filter & services
│       ├── config/           # security, CORS, data seeding
│       └── common/           # error handling, health
└── frontend/                 # React + Vite + Tailwind
    ├── Dockerfile
    ├── nginx.conf            # serves SPA + proxies /api
    └── src/
        ├── api/              # axios client
        ├── context/          # Auth & Cart providers
        ├── components/        # Navbar, ProductCard, guards…
        └── pages/             # Home, Shop, Cart, Checkout, Admin…
```

---

## Notes

- **Payment is simulated** in the checkout page (demo mode — no card is charged).
  To go live, plug in a provider such as Stripe in `Checkout.jsx` and add a
  payment-verification step in `OrderService`.
- Change `APP_JWT_SECRET` and the admin password before deploying to production.
