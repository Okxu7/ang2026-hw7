import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product } from './product.model';
import { Observable, catchError, map, of, tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ProductService {

  
  private apiUrl = 'http://localhost:3000/api/products';
private readonly mockUrl = './mock/products.json';
  constructor(private http: HttpClient) { }


private readonly storageKey = 'practice7_products_cache';

  private readStorage(): Product[] | null {
    const raw = localStorage.getItem(this.storageKey);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as Product[];
    } catch {
      return null;
    }
  }

  private writeStorage(items: Product[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(items));
  }



  // getProducts(): Observable<Product[]> {
  //   return this.http.get<Product[]>(this.apiUrl);
  // }


// getProducts(): Observable<Product[]> {
//     return this.http.get<Product[]>(this.apiUrl).pipe(
//       catchError((error) => {
//         console.warn('API недоступне, завантажуємо тестові дані:', error);
//         return this.http.get<Product[]>(this.mockUrl).pipe(
//           catchError(() =>
//             of([
//               { id: 1, name: 'Демо-товар 1', price: 500 },
//               { id: 2, name: 'Демо-товар 2', price: 900 },
//             ])
//           )
//         );
//       })
//     );
//   }



getProducts(): Observable<Product[]> {
  const cached = this.readStorage();
  if (cached && cached.length > 0) {
    return of(cached);
  }

  return this.http.get<Product[]>(this.apiUrl).pipe(
    catchError((error) => {
      console.warn('API недоступне, завантажуємо тестові дані:', error);
      return this.http.get<Product[]>(this.mockUrl).pipe(
        catchError(() =>
          of([
            { id: 1, name: 'Демо-товар 1', price: 500 },
            { id: 2, name: 'Демо-товар 2', price: 900 },
          ])
        )
      );
    }),
    tap((items) => this.writeStorage(items))
  );
}

  // getProduct(id: number): Observable<Product> {
  //   return this.http.get<Product>(`${this.apiUrl}/${id}`);
  // }

// getProduct(id: number | string): Observable<Product> {
//   return this.http.get<Product>(`${this.apiUrl}/${id}`).pipe(
//     catchError(() =>
//       this.http.get<Product[]>(this.mockUrl).pipe(
//         map((products) => products.find((p) => String(p.id) === String(id)) ?? products[0]),
//         catchError(() => of({ id: Number(id) || 1, name: 'Демо-товар', price: 500 } as Product))
//       )
//     )
//   );
// }

getProduct(id: number | string): Observable<Product> {
  const cached = this.readStorage();
  if (cached && cached.length > 0) {
    const found = cached.find((p) => String(p.id) === String(id));
    if (found) {
      return of(found);
    }
  }

  return this.http.get<Product>(`${this.apiUrl}/${id}`).pipe(
    catchError(() =>
      this.http.get<Product[]>(this.mockUrl).pipe(
        map((products) => products.find((p) => String(p.id) === String(id)) ?? products[0]),
        catchError(() => of({ id: Number(id) || 1, name: 'Демо-товар', price: 500 } as Product))
      )
    )
  );
}



  // addProduct(product: Product): Observable<Product> {
  //   return this.http.post<Product>(this.apiUrl, product);
  // }

  // updateProduct(product: Product): Observable<Product> {
  //   return this.http.put<Product>(`${this.apiUrl}/${product.id}`, product);
  // }

  // deleteProduct(id: number): Observable<void> {
  //   return this.http.delete<void>(`${this.apiUrl}/${id}`);
  // }


  addProduct(product: Product): Observable<Product> {
    return this.http.post<Product>(this.apiUrl, product).pipe(
      tap((created) => {
        const current = this.readStorage() ?? [];
        this.writeStorage([...current, created]);
      }),
      catchError(() => {
        const current = this.readStorage() ?? [];
        const maxId = current.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0);
        const createdLocal: Product = {
          ...product,
          id: product.id ?? maxId + 1,
        };
        this.writeStorage([...current, createdLocal]);
        return of(createdLocal);
      })
    );
  }

  updateProduct(product: Product): Observable<Product> {
    return this.http.put<Product>(`${this.apiUrl}/${product.id}`, product).pipe(
      tap((updated) => {
        const current = this.readStorage() ?? [];
        this.writeStorage(
          current.map((item) => (Number(item.id) === Number(product.id) ? updated : item))
        );
      }),
      catchError(() => {
        const current = this.readStorage() ?? [];
        const exists = current.some((item) => Number(item.id) === Number(product.id));
        const nextList = exists
          ? current.map((item) => (Number(item.id) === Number(product.id) ? product : item))
          : [...current, product];
        this.writeStorage(nextList);
        return of(product);
      })
    );
  }

  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => {
        const current = this.readStorage() ?? [];
        this.writeStorage(current.filter((item) => Number(item.id) !== Number(id)));
      }),
      catchError(() => {
        const current = this.readStorage() ?? [];
        this.writeStorage(current.filter((item) => Number(item.id) !== Number(id)));
        return of(void 0);
      })
    );
  }
}
