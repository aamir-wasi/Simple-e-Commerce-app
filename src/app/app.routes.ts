import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'products' },
  {
    path: 'products',
    title: 'Products | MiniShop',
    loadComponent: () =>
      import('./features/products/product-list/product-list').then((m) => m.ProductList),
  },
  {
    path: 'products/:id',
    title: 'Product details | MiniShop',
    loadComponent: () =>
      import('./features/products/product-details/product-details').then((m) => m.ProductDetails),
  },
  {
    path: 'cart',
    title: 'Your cart | MiniShop',
    loadComponent: () => import('./features/cart/cart-page/cart-page').then((m) => m.CartPage),
  },
  {
    path: 'checkout',
    title: 'Checkout | MiniShop',
    loadComponent: () =>
      import('./features/checkout/checkout-page/checkout-page').then((m) => m.CheckoutPage),
  },
  {
    path: 'order-confirmation',
    title: 'Order confirmation | MiniShop',
    loadComponent: () =>
      import('./features/checkout/order-confirmation/order-confirmation').then(
        (m) => m.OrderConfirmation,
      ),
  },
  {
    path: '**',
    title: 'Page not found | MiniShop',
    loadComponent: () => import('./features/not-found/not-found').then((m) => m.NotFound),
  },
];
