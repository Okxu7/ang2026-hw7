import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product } from './product.model';
import { Observable, catchError, map, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ProductService {

  
  private apiUrl = 'http://localhost:3000/api/products';
private readonly mockUrl = './mock/products.json';
  constructor(private http: HttpClient) { }

  // getProducts(): Observable<Product[]> {
  //   return this.http.get<Product[]>(this.apiUrl);
  // }


getProducts(): Observable<Product[]> {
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
      })
    );
  }


  // getProduct(id: number): Observable<Product> {
  //   return this.http.get<Product>(`${this.apiUrl}/${id}`);
  // }

getProduct(id: number | string): Observable<Product> {
  return this.http.get<Product>(`${this.apiUrl}/${id}`).pipe(
    catchError(() =>
      this.http.get<Product[]>(this.mockUrl).pipe(
        map((products) => products.find((p) => String(p.id) === String(id)) ?? products[0]),
        catchError(() => of({ id: Number(id) || 1, name: 'Демо-товар', price: 500 } as Product))
      )
    )
  );
}

  addProduct(product: Product): Observable<Product> {
    return this.http.post<Product>(this.apiUrl, product);
  }

  updateProduct(product: Product): Observable<Product> {
    return this.http.put<Product>(`${this.apiUrl}/${product.id}`, product);
  }

  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
