# Argana Heritage E-Commerce

A modern e-commerce platform for "Argana Heritage" - a family-owned Moroccan brand selling premium Argan products.

## Tech Stack

- **Frontend:** React 18 + Vite + Tailwind CSS + React Router v6
- **Backend:** Node.js + Express.js
- **Database:** MongoDB + Mongoose
- **Auth:** JWT (JSON Web Tokens)
- **Payments:** Stripe + Cash on Delivery
- **i18n:** English / Arabic (RTL support)

## Features

- Responsive, mobile-first design with Moroccan-inspired colors
- Bilingual (English / Arabic) with RTL support
- Product catalog with categories and filters
- Shopping cart with drawer
- User authentication (register/login)
- Stripe payment integration + COD for Morocco
- Admin dashboard for product & order management
- WhatsApp floating button

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)
- Stripe account (for payment)

### 1. Clone and Install

```bash
cd argana-heritage
npm run install-all
```

### 2. Environment Variables

**server/.env:**
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/argana-heritage
JWT_SECRET=your_jwt_secret_change_this_in_production
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
CLIENT_URL=http://localhost:5173
```

**client/.env:**
```
VITE_API_URL=http://localhost:5000/api
VITE_STRIPE_KEY=pk_test_your_stripe_publishable_key
```

### 3. Seed Database

```bash
npm run seed
```

This creates 8 products and an admin user:
- **Admin:** admin@arganaheritage.com / admin123

### 4. Run Development

```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:5000

### 5. Build for Production

```bash
npm run build
```

## Project Structure

```
argana-heritage/
├── server/                  # Express API
│   ├── config/db.js        # MongoDB connection
│   ├── models/             # Mongoose schemas
│   ├── routes/             # API routes
│   ├── middleware/         # Auth middleware
│   └── seed/              # Seed data
├── client/                 # React app
│   └── src/
│       ├── components/    # Reusable components
│       ├── pages/         # Page components
│       ├── context/       # React Context providers
│       ├── i18n/          # Translations (EN/AR)
│       └── utils/         # API client
└── package.json            # Root scripts
```

## Products Included

| Product | Price (MAD) |
|---------|------------|
| Raw Argan Kernels 1kg | 250 |
| Raw Argan Kernels 500g | 140 |
| Raw Argan Kernels 5kg | 1,000 |
| Pure Cosmetic Argan Oil 100ml | 320 |
| Pure Cosmetic Argan Oil 50ml | 180 |
| Culinary Argan Oil 250ml | 280 |
| Traditional Amlou 250g | 180 |
| Premium Amlou Gift Box 500g | 450 |

## API Endpoints

### Products
- `GET /api/products` - List products (with filters)
- `GET /api/products/best-sellers` - Best sellers
- `GET /api/products/:slug` - Single product
- `POST /api/products` - Create (admin)
- `PUT /api/products/:id` - Update (admin)
- `DELETE /api/products/:id` - Delete (admin)

### Users
- `POST /api/users/register` - Register
- `POST /api/users/login` - Login
- `GET /api/users/profile` - Get profile
- `PUT /api/users/profile` - Update profile
- `POST /api/users/wishlist/:productId` - Toggle wishlist

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders/my-orders` - User's orders
- `GET /api/orders/all` - All orders (admin)
- `PUT /api/orders/:id/status` - Update status (admin)

### Stripe
- `POST /api/stripe/create-payment-intent` - Create payment intent

## License

Private - Argana Heritage
