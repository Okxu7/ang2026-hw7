// import { Routes } from '@angular/router';

// export const routes: Routes = [

// ];


// --- Основні типи маршрутів та функції Angular Router ---
// import {
//   Routes, // Тип масиву конфігурації маршрутів
//   // ActivatedRouteSnapshot, // Знімок активного маршруту (params, data, queryParams) — корисно в guards/resolvers
//   // RouterStateSnapshot, // Поточний стан дерева маршрутів — корисно в guards/resolvers
//   // CanActivateFn, // Функціональний guard доступу до маршруту
//   // CanActivateChildFn, // Функціональний guard доступу до дочірніх маршрутів
//   CanDeactivateFn, // Функціональний guard для перевірки перед виходом зі сторінки (незбережені зміни)
//   ResolveFn, // Функціональний resolver для попереднього завантаження даних перед відкриттям маршруту
//   // CanMatchFn, // Guard для перевірки, чи підходить маршрут взагалі
//   // UrlMatcher, // Кастомне зіставлення URL замість звичайного рядка path
//   // redirectTo, // Не використовується як функція — редиректи задаються властивістю redirectTo в об'єкті Route
// } from '@angular/router';

// // --- RxJS (часто потрібні разом із ResolveFn / CanDeactivateFn) ---
// // import { Observable, of } from 'rxjs'; // Асинхронні потоки та обгортки значень для guard/resolver
// // import { catchError, switchMap } from 'rxjs/operators'; // Обробка помилок або ланцюжки запитів у resolver

// // --- Модель даних та сервіс (для Resolver / перевірки типів) ---
// // import { Product } from './models/product.model'; // Інтерфейс/тип продукту
// // import { ProductService } from './services/product.service'; // Сервіс CRUD-запитів до http://localhost:3000/api/products

// // --- Компоненти сторінок (перевірте точні назви класів і шляхів у вашому проєкті) ---
// import { ProductListComponent } from './product-list/product-list.component'; // Список продуктів (/products)
// // import { ProductDetailComponent } from './components/product-detail/product-detail.component'; // Деталі продукту (/product/:id)
// // import { ProductFormComponent } from './components/product-form/product-form.component'; // Форма створення/редагування (/product/new, /products/:id/edit)
// // import { NotFoundComponent } from './components/not-found/not-found.component'; // Сторінка 404 (за потреби)

// // --- Guard та Resolver проєкту ---
// // import { unsavedChangesGuard } from './guards/unsaved-changes.guard'; // Guard від виходу з незбереженими змінами
// // import { productResolver } from './resolvers/product.resolver'; // Resolver завантаження продукту по :id

// export const routes: Routes = [
//   // Активні маршрути зараз (мінімальний робочий старт для /products):
//   {
//     path: '',
//     redirectTo: 'products',
//     pathMatch: 'full',
//   },
//   {
//     path: 'products',
//     component: ProductListComponent,
//   },

//   // --- Закоментовані маршрути ДЗ 7 (розкоментуйте після створення відповідних компонентів, guard та resolver) ---
//   // {
//   //   path: 'product/new',
//   //   component: ProductFormComponent,
//   //   canDeactivate: [unsavedChangesGuard], // Захист від втрати даних при створенні нового продукту
//   // },
//   // {
//   //   path: 'product/:id',
//   //   component: ProductDetailComponent,
//   //   resolve: {
//   //     product: productResolver, // Дані продукту потрапляють у route.data['product']
//   //   },
//   // },
//   // {
//   //   path: 'products/:id/edit',
//   //   component: ProductFormComponent,
//   //   resolve: {
//   //     product: productResolver, // Підвантажуємо існуючий продукт для редагування
//   //   },
//   //   canDeactivate: [unsavedChangesGuard], // Попередження при виході з незбереженими змінами у формі
//   // },

//   // --- Lazy loading (альтернатива прямому імпорту компонентів через loadComponent / loadChildren) ---
//   // {
//   //   path: 'product/:id',
//   //   loadComponent: () =>
//   //     import('./components/product-detail/product-detail.component').then(
//   //       (m) => m.ProductDetailComponent
//   //     ),
//   // },

//   // --- Wildcard / Not Found (завжди ставте в самий кінець списку routes) ---
//   // {
//   //   path: '**',
//   //   redirectTo: 'products', // або component: NotFoundComponent
//   // },
// ];


// import { Routes } from '@angular/router';

// import { ProductListComponent } from './product-list/product-list.component';
// import { ProductDetailComponent } from './product-detail/product-detail.component';
// import { ProductEditComponent } from './product-edit/product-edit.component';

// export const routes: Routes = [
//   {
//     path: '',
//     redirectTo: 'products',
//     pathMatch: 'full',
//   },
//   {
//     path: 'products',
//     component: ProductListComponent,
//   },
//   {
//     path: 'product/new',
//     component: ProductEditComponent,
//   },


  
  
//   {
//     path: 'product/:id',
//     component: ProductDetailComponent,
//   },
//   {
//     path: 'products/:id/edit',
//     component: ProductEditComponent,
//   },
//   {
//     path: '**',
//     redirectTo: 'products',
//   },
// ];


// import { Routes } from '@angular/router';
// import { ProductListComponent } from './product-list/product-list.component';
// import { ProductDetailComponent } from './product-detail/product-detail.component';
// import { ProductEditComponent } from './product-edit/product-edit.component';
// import { unsavedChangesGuard } from './guards/unsaved-changes.guard';

// export const routes: Routes = [
//   { path: '', redirectTo: 'products', pathMatch: 'full' },
//   { path: 'products', component: ProductListComponent },
//   {
//     path: 'product/new',
//     component: ProductEditComponent,
//     canDeactivate: [unsavedChangesGuard],
//   },
//   { path: 'product/:id', component: ProductDetailComponent },
//   {
//     path: 'products/:id/edit',
//     component: ProductEditComponent,
//     canDeactivate: [unsavedChangesGuard],
//   },
//   { path: '**', redirectTo: 'products' },
// ];

import { Routes } from '@angular/router';
import { ProductListComponent } from './product-list/product-list.component';
import { ProductDetailComponent } from './product-detail/product-detail.component';
import { ProductEditComponent } from './product-edit/product-edit.component';
import { productResolver } from './resolvers/product.resolver';
import { unsavedChangesGuard } from './guards/unsaved-changes.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'products', pathMatch: 'full' },
  { path: 'products', component: ProductListComponent },
  {
    path: 'product/new',
    component: ProductEditComponent,
    canDeactivate: [unsavedChangesGuard],
  },
  {
    path: 'product/:id',
    component: ProductDetailComponent,
    resolve: { product: productResolver },
  },
  {
    path: 'products/:id/edit',
    component: ProductEditComponent,
    resolve: { product: productResolver },
    canDeactivate: [unsavedChangesGuard],
  },
  { path: '**', redirectTo: 'products' },
];