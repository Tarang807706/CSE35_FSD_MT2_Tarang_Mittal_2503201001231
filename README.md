# CSE35_FSD_MT2_Tarang_Mittal_2503201001231
# Basket: Shopping Cart Application

A responsive shopping cart built with a React frontend and an Express backend. Product data comes from [DummyJSON](https://dummyjson.com/products). React communicates only with the Express backend.

## Features
- View all products and product details
- Search products
- Add, update and remove cart items, or empty the cart
- Cart summary with discount and total
- Prices in Indian rupees (fixed rate: $1 = ₹92)
- Responsive layout for desktop and mobile

## Tech Stack
- Frontend: React, Vite, CSS
- Backend: Node.js, Express

## How to Run
Requires Node.js 20 or newer.

```bash
cd shopping-cart
npm run setup
npm run dev
```

Open the address shown in the terminal (usually http://localhost:5173). The backend runs on http://localhost:5000.

## API Endpoints
| Method | Endpoint | Description |
|---|---|---|
| GET | /products | Get all products |
| GET | /products/:id | Get product by ID |
| GET | /products/search?q=phone | Search products |
| POST | /cart | Add item |
| GET | /cart |
