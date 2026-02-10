import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="product-list">
      <header class="flex flex-between flex-center mb-lg">
        <h1>Products</h1>
        <button class="btn btn-primary">+ New Product</button>
      </header>

      <div class="grid grid-cols-3">
        <div class="card product-card">
          <h3>Product Hub</h3>
          <p class="text-muted">Multi-Agent Product Management System</p>
          <div class="flex flex-between mt-md">
            <span class="badge badge-in-progress">Design Phase</span>
            <span class="text-sm text-muted">12 epics</span>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ProductListComponent {}
