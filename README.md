# MERN Tomato

A full‑stack food ordering app built with the MERN stack:
- Backend: Node.js, Express, MongoDB (Mongoose)
- Frontend: React with Vite
- Admin Panel: React with Vite
- Payments: Stripe Checkout
- Image hosting: Cloudinary
- Auth: JWT

## Monorepo Layout
- `BackEnd/` – Express API, database, middleware, payments
- `Frontend/` – Customer‑facing React app
- `Admin/` – Admin panel (manage food items and orders)

## Prerequisites
- Node.js >= 18 and npm
- MongoDB (Atlas or local) connection string
- Stripe account and a secret key
- Cloudinary account (cloud name, API key, API secret)

## Environment Variables
Create a `.env` at the project root (kept out of Git by `.gitignore`). Required keys:
```
# Server
PORT=5000
NODE_ENV=Development            # set to Production for serving Frontend build

# Database & Auth
MONGO_URI="mongodb+srv://<user>:<pass>@<cluster>/<db>?retryWrites=true&w=majority"
JWT_SECRET="replace-with-a-strong-secret"

# Stripe
STRIPE_SECRET_KEY="sk_test_..."

# Cloudinary
Cloudinary_Cloud_Name="your-cloud-name"
Cloudinary_API_KEY="your-cloudinary-api-key"
Cloudinary_API_SECRET="your-cloudinary-api-secret"

# Optional
FRONTEND_URL="http://localhost:5173"
```
Notes:
- Secrets must never be committed. The repo’s `.gitignore` already ignores `.env`.
- Stripe and other credentials should be rotated if previously hardcoded.

## Install Dependencies
Run installs for each subproject:
- `npm install --prefix BackEnd`
- `npm install --prefix Frontend`
- `npm install --prefix Admin`

## Run in Development
Open three terminals:
- Backend API: `npm run dev` (from repo root) – starts `BackEnd/server.js` via nodemon
- Frontend app: `npm run dev --prefix Frontend` – Vite dev server (default `http://localhost:5173`)
- Admin panel: `npm run dev --prefix Admin` – Vite dev server (often `http://localhost:5174`)

CORS is configured to allow `http://localhost:5173` and `http://localhost:5174` in `BackEnd/server.js`.

## Build for Production
- Frontend build: `npm run build --prefix Frontend`
- Admin build: `npm run build --prefix Admin`

You can use the root `build` script to install and build both:
- `npm run build`

When `NODE_ENV=Production`, the backend serves `Frontend/dist` statically at `/`.

## Key API Routes
- User: `POST /api/user/signup`, `POST /api/user/login`, `GET /api/user/profile`, `GET /api/user/logout`
- Food: `POST /api/food/add`, `GET /api/food/list`, `POST /api/food/remove`, `POST /api/food/cart-list`
- Cart: `POST /api/cart/addToCart`, `POST /api/cart/removeFromCart`, `POST /api/cart/get`
- Payments: `POST /api/payment/place`, `POST /api/payment/verify`, `GET /api/payment/getorder`, `GET /api/payment/adminOrder`
- Admin: `POST /api/admin/...` (login/register)

## Payments (Stripe)
- `BackEnd/Controllers/orderController.js` uses `new Stripe(process.env.STRIPE_SECRET_KEY)`
- Checkout session is created and redirects back to Frontend `verify` page via URLs containing `orderId`

## Images (Cloudinary)
- Food images are uploaded via `cloudinary.uploader.upload` using credentials from `.env`

## Security & Push Protection
- Secrets must be loaded from `.env` and never hardcoded in source.
- If GitHub blocks a push due to detected secrets, remove the secret from affected commit(s) and push again. Guidance: https://docs.github.com/code-security/secret-scanning/working-with-secret-scanning-and-push-protection/working-with-push-protection-from-the-command-line#resolving-a-blocked-push

## Troubleshooting
- CORS errors: ensure Frontend/Admin dev URLs match the allowed origins in `BackEnd/server.js`.
- MongoDB connection: verify `MONGO_URI` and network rules (Atlas IP allowlist).
- Stripe keys: use test keys in dev; confirm `STRIPE_SECRET_KEY` is present.
- Cloudinary failures: check the three Cloudinary vars and whether the image string is valid.

## Scripts (root)
- `npm run dev` – start backend with nodemon
- `npm start` – start backend without nodemon
- `npm run build` – install and build Frontend and Admin

## License
No license specified. If you plan to open source, add a license file.