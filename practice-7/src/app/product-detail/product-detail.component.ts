// import { Component, inject, signal } from '@angular/core';
// import { ActivatedRoute, Router } from '@angular/router';
// import { ProductService } from '../product.service';
// import { Product } from '../product.model';
// import { CommonModule } from '@angular/common';

// @Component({
//   selector: 'app-product-detail',
//   standalone: true,
//   imports: [CommonModule],
//   templateUrl: './product-detail.component.html'
// })
// export class ProductDetailComponent {
//   private route = inject(ActivatedRoute);
//   private router = inject(Router);
//   private productService = inject(ProductService);

//   product = signal<Product | undefined>(undefined);

//   constructor() {
//     const id = Number(this.route.snapshot.paramMap.get('id'));
//     this.productService.getProduct(id).subscribe({
//       next: (prod) => this.product.set(prod),
//       error: () => this.product.set(undefined)
//     });
//   }

//   onBack() {
//     this.router.navigate(['/products']);
//   }

//   onEdit() {
//     const prod = this.product();
//     if (prod) {
//       this.router.navigate(['/products', prod.id, 'edit']);
//     }
//   }
// }


// import { Component, inject } from '@angular/core';
// import { ActivatedRoute, Router } from '@angular/router';
// import { toSignal } from '@angular/core/rxjs-interop';
// import { map } from 'rxjs';
// import { CommonModule } from '@angular/common';
// import { Product } from '../product.model';

// @Component({
//   selector: 'app-product-detail',
//   standalone: true,
//   imports: [CommonModule],
//   templateUrl: './product-detail.component.html',
// })
// export class ProductDetailComponent {
//   private route = inject(ActivatedRoute);
//   private router = inject(Router);

//   product = toSignal(
//     this.route.data.pipe(map((data) => data['product'] as Product | undefined)),
//   );

//   onBack() {
//     this.router.navigate(['/products']);
//   }

//   onEdit() {
//     const prod = this.product();
//     if (prod) {
//       this.router.navigate(['/products', prod.id, 'edit']);
//     }
//   }
// }


import { Component, effect, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { Product } from '../product.model';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  templateUrl: './product-detail.component.html',
})
export class ProductDetailComponent {
  private route = inject(ActivatedRoute);

private router = inject(Router);
  product = toSignal(
    this.route.data.pipe(map((data) => data['product'] as Product | undefined)),
  );

  constructor() {
    effect(() => {
      console.log('Product from route.data in Detail:', this.product());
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