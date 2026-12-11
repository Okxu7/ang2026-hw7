// import { Component, inject, signal } from '@angular/core';
// import { ActivatedRoute, Router } from '@angular/router';
// import { ProductService } from '../product.service';
// import { Product } from '../product.model';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';

// @Component({
//   selector: 'app-product-edit',
//   standalone: true,
//   imports: [CommonModule, FormsModule],
//   templateUrl: './product-edit.component.html'
// })
// export class ProductEditComponent {
//   private route = inject(ActivatedRoute);
//   private router = inject(Router);
//   private productService = inject(ProductService);

//   product = signal<Product>({ id: 0, name: '', price: 0 });
//   isEdit = signal(false);

//   constructor() {
//     const id = this.route.snapshot.paramMap.get('id');
//     if (id && id !== 'new') {
//       this.isEdit.set(true);
//       this.productService.getProduct(Number(id)).subscribe({
//         next: (prod) => this.product.set({ ...prod }),
//         error: () => this.product.set({ id: 0, name: '', price: 0 })
//       });
//     }
//   }

//   onSubmit() {
//     if (this.isEdit()) {
//       this.productService.updateProduct(this.product()).subscribe(() => this.router.navigate(['/products']));
//     } else {
//       this.productService.addProduct(this.product()).subscribe(() => this.router.navigate(['/products']));
//     }
//   }

//   onCancel() {
//     this.router.navigate(['/products']);
//   }
// }


// import { Component, computed, inject, signal } from '@angular/core';
// import { ActivatedRoute, Router } from '@angular/router';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { ProductService } from '../product.service';
// import { Product } from '../product.model';
// import { CanComponentDeactivate } from '../guards/unsaved-changes.guard';

// @Component({
//   selector: 'app-product-edit',
//   standalone: true,
//   imports: [CommonModule, FormsModule],
//   templateUrl: './product-edit.component.html',
// })
// export class ProductEditComponent implements CanComponentDeactivate{
//   private route = inject(ActivatedRoute);
//   private router = inject(Router);
//   private productService = inject(ProductService);

//   product = signal<Product>({ id: 0, name: '', price: 0 });
//   isEdit = computed(() => {
//     const id = this.route.snapshot.paramMap.get('id');
//     return Boolean(id && id !== 'new');
//   });

//   private initialSnapshot = JSON.stringify({ id: 0, name: '', price: 0 });
//   private isSaved = false;

//   constructor() {
//     const id = this.route.snapshot.paramMap.get('id');
//     if (id && id !== 'new') {
//       this.productService.getProduct(Number(id)).subscribe({
//         next: (prod) => {
//           const copy = { ...prod };
//           this.product.set(copy);
//           this.initialSnapshot = JSON.stringify(copy);
//         },
//       });
//     } else {
//       this.initialSnapshot = JSON.stringify(this.product());
//     }
//   }

//   hasUnsavedChanges(): boolean {
//     if (this.isSaved) {
//       return false;
//     }
//     return JSON.stringify(this.product()) !== this.initialSnapshot;
//   }
// onCancel() {
//     this.router.navigate(['/products']);
//   }
//   onSubmit() {
//     if (this.isEdit()) {
//       this.productService.updateProduct(this.product()).subscribe({
//         next: () => {
//           this.isSaved = true;
//           this.router.navigate(['/products']);
//         },
//       });
//     } else {
//       const { id, ...payload } = this.product();
//       this.productService.addProduct(payload as Product).subscribe({
//         next: () => {
//           this.isSaved = true;
//           this.router.navigate(['/products']);
//         },
//       });
//     }
//   }
// }


import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../product.service';
import { Product } from '../product.model';
import { CanComponentDeactivate } from '../guards/unsaved-changes.guard';

@Component({
  selector: 'app-product-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-edit.component.html',
})
export class ProductEditComponent implements CanComponentDeactivate {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private productService = inject(ProductService);

  product = signal<Product>({ id: 0, name: '', price: 0 });
  isEdit = computed(() => {
    const id = this.route.snapshot.paramMap.get('id');
    return Boolean(id && id !== 'new');
  });

  private initialSnapshot = JSON.stringify({ id: 0, name: '', price: 0 });
  private isSaved = false;

  constructor() {
    const resolvedProduct = this.route.snapshot.data['product'] as Product | undefined;

    if (resolvedProduct) {
      const copy = { ...resolvedProduct };
      this.product.set(copy);
      this.initialSnapshot = JSON.stringify(copy);
    } else {
      this.initialSnapshot = JSON.stringify(this.product());
    }
  }

  hasUnsavedChanges(): boolean {
    if (this.isSaved) {
      return false;
    }
    return JSON.stringify(this.product()) !== this.initialSnapshot;
  }

  onSubmit() {
    if (this.isEdit()) {
      this.productService.updateProduct(this.product()).subscribe({
        next: () => {
          this.isSaved = true;
          this.router.navigate(['/products']);
        },
      });
    } else {
      const { id, ...payload } = this.product();
      this.productService.addProduct(payload as Product).subscribe({
        next: () => {
          this.isSaved = true;
          this.router.navigate(['/products']);
        },
      });
    }
  }

  onCancel() {
    this.router.navigate(['/products']);
  }
}