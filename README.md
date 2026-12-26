# MiniShop

A minimal, frontend-only e-commerce demo built with Angular. Browse products, manage a cart and place a
**simulated** order. There is no backend, database, authentication or payment processing.

## Technology stack

- Angular 22 (standalone components, zoneless change detection)
- TypeScript
- Angular Router, Signals, Services and Reactive Forms
- SCSS and Bootstrap 5 (CSS only, no Bootstrap JavaScript)
- `localStorage` for persistence

## Features

- Responsive product listing (4 / 2 / 1 columns)
- Product details with a validated quantity selector
- Shopping cart with quantity controls, subtotals and total
- Checkout form with validation and order summary
- Order confirmation with a local reference number

## Project structure

```
public/assets/images/        Local product illustrations (SVG)
src/app/
├── core/
│   ├── data/                products.data.ts (mock products)
│   └── services/            product, cart, order and storage services
├── shared/
│   ├── models/              product, cart item and order models
│   └── components/          quantity-selector
├── features/
│   ├── products/            product-list, product-card, product-details
│   ├── cart/                cart-page
│   ├── checkout/            checkout-page, order-confirmation
│   └── not-found/
├── layout/                  header, footer
├── app.routes.ts
├── app.config.ts
└── app.ts
```

## Prerequisites

- Node.js version supported by Angular 22 (developed with Node 26)
- npm

## Installation

```bash
npm install
```

## Development server

```bash
npm start
```

Open http://localhost:4200.

## Production build

```bash
npm run build
```

Output is written to `dist/minishop/browser`. When hosting it, configure the server to return
`index.html` for unknown paths so that deep links such as `/cart` work.

## Routes

| Route                 | Page                          |
| --------------------- | ----------------------------- |
| `/`                   | Redirects to `/products`      |
| `/products`           | Product listing               |
| `/products/:id`       | Product details               |
| `/cart`               | Shopping cart                 |
| `/checkout`           | Simulated checkout            |
| `/order-confirmation` | Latest order confirmation     |
| any other             | Page not found                |

All pages are lazy loaded.

## Cart state management

`CartService` holds a private signal of `{ productId, quantity }` items. Three computed signals derive
everything else:

- `lines`: items joined with their product, including subtotals
- `itemCount`: total number of units (shown in the header)
- `total`: cart total, calculated in cents to avoid rounding errors

Components call `add`, `increase`, `decrease`, `setQuantity`, `remove` and `clear`. Each change updates
the signal and saves it. Decreasing the last unit removes the item, and a quantity is capped at 99.

## localStorage usage

| Key                  | Content                                                    |
| -------------------- | ---------------------------------------------------------- |
| `minishop.cart`      | Product ids and quantities                                 |
| `minishop.lastOrder` | Latest order: reference, customer name, items, total, date |

`StorageService` catches missing, unavailable or invalid data. Restored cart entries are validated:
unknown products and invalid quantities are dropped. Prices always come from the product data, never
from storage. Email, phone and address are not stored.

## Checkout simulation

On a valid form submission, `OrderService.placeOrder` checks that the cart is not empty, generates a
`DEMO-######` reference, saves the order locally and clears the cart. The app then navigates to the
confirmation page. Nothing is sent anywhere and no payment details are collected.
