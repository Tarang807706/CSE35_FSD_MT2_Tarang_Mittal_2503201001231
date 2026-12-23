# Basket: React + Express shopping cart

## Run it in VS Code
1. Install Node.js 20 or newer (nodejs.org).
2. Unzip, then File > Open Folder > `shopping-cart`.
3. Open a terminal (Terminal > New Terminal).
4. `npm run setup` (installs everything, first time only)
5. `npm run dev`
6. Open http://localhost:5173 (API runs on http://localhost:5000).

## Structure
    server/index.js          Express app, image proxy, error handler
    server/dummyjson.js      The only code that reads dummyjson
    server/routes/           products.js, cart.js
    client/src/api.js        The only code that calls the backend
    client/src/App.jsx       State and data flow
    client/src/components/   Header, SearchBar, ProductList, ProductCard,
                             ProductModal, Cart, CartItem, CartSummary

## Build it from scratch, step by step
1. **Folders.** Make `shopping-cart/server` and `shopping-cart/client`.
2. **Server setup.** In `server`: `npm init -y`, `npm install express`, set `"type": "module"`.
3. **Data source.** Write `dummyjson.js` to fetch products and rewrite image links.
4. **Product APIs.** Write `routes/products.js`. Put `/search` above `/:id`.
5. **Cart APIs.** Write `routes/cart.js`. The server looks up price and stock itself.
6. **Wire up.** Write `index.js`, then test http://localhost:5000/products in a browser.
7. **React setup.** In `client`: `npm install react react-dom` and `npm install -D vite @vitejs/plugin-react`.
8. **Proxy.** In `vite.config.js`, forward `/api/*` to port 5000 (no CORS setup needed).
9. **API helper.** Write `api.js` with one function per endpoint.
10. **Components.** Build the product side (Header to ProductModal), then the cart side.
11. **State.** In `App.jsx`, reload cart and summary after every cart change.
12. **Responsive CSS.** Auto-filling grid; the cart goes full screen under 800px.

## API
| Method | Endpoint | Body |
|---|---|---|
| GET | /products | |
| GET | /products/:id | |
| GET | /products/search?q=phone | |
| POST | /cart | `{ "productId": 1, "quantity": 2 }` |
| GET | /cart | |
| PUT | /cart/:id | `{ "quantity": 3 }` |
| DELETE | /cart/:id | |
| DELETE | /cart | |
| GET | /cart/summary | |

`:id` in cart routes is the product id.

## Limits
One shared cart held in memory: it resets on server restart. For real use, add a
database and per-user sessions.
