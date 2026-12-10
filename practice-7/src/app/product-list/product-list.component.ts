import { Component, computed, effect, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from '../product.model';
import { ProductService } from '../product.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { RouterLink } from '@angular/router';
import { ConfirmDeleteModalComponent } from '../confirm-delete-modal/confirm-delete-modal';


@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterModule, RouterLink, ConfirmDeleteModalComponent],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent {
  private productService = inject(ProductService);

  products = signal<Product[]>([]);

  constructor() {
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getProducts().subscribe(products => this.products.set(products));
  }

  onDelete(id: number) {
    this.productService.deleteProduct(id).subscribe(() => this.loadProducts());
  }

// ------------------------------
  productToDelete = signal<Product | null>(null);

askDelete(product: Product) {
  this.productToDelete.set(product);
}

cancelDelete() {
  this.productToDelete.set(null);
}

confirmDelete() {
  const target = this.productToDelete();
  if (!target) {
    return;
  }

  this.productService.deleteProduct(target.id).subscribe({
    next: () => {
      this.products.update((list) => list.filter((p) => p.id !== target.id));
      this.productToDelete.set(null);
    },
  });
}
}
