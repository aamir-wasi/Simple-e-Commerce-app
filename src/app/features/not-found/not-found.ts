import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <div class="empty-state">
      <h1 class="h3">Page not found</h1>
      <p class="text-body-secondary">The page you are looking for doesn't exist.</p>
      <a class="btn btn-primary" routerLink="/products">Browse products</a>
    </div>
  `,
})
export class NotFound {}
