import { inject } from '@angular/core';
import { ResolveFn, Router } from '@angular/router';
import { catchError, EMPTY, tap } from 'rxjs';
import { Product } from '.././product.model';
import { ProductService } from '.././product.service';

export const productResolver: ResolveFn<Product> = (route) => {
  const productService = inject(ProductService);
  const router = inject(Router);
  const id = route.paramMap.get('id');

  if (!id) {
    router.navigate(['/products']);
   
    return EMPTY;
  }
 console.log('Resolver loaded product:', id);
  return productService.getProduct(Number(id)).pipe(
    tap((product) => console.log('Product from resolver:', product)),
    catchError(() => {
      router.navigate(['/products']);
      return EMPTY;
    }),
  );
};