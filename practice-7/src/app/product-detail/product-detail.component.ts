import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../product.service';
import { Product } from '../product.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-detail.component.html'
})
export class ProductDetailComponent {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private productService = inject(ProductService);

  product = signal<Product | undefined>(undefined);

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.productService.getProduct(id).subscribe({
      next: (prod) => this.product.set(prod),
      error: () => this.product.set(undefined)
    });
  }

  onBack() {
    this.router.navigate(['/products']);
  }

  onEdit() {
    const prod = this.product();
    if (prod) {
      this.router.navigate(['/products', prod.id, 'edit']);
    }
  }
}
