import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withHashLocation } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient } from "@angular/common/http";

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    // provideRouter(routes),
    provideRouter(routes, withHashLocation()), 
    provideHttpClient()
  ]
};
  
 

 
// --- Базові провайдери та утиліти Angular ---
// import {
//   ApplicationConfig, // Тип конфігурації кореневого застосунку
//   InjectionToken, // Створення кастомних токенів залежностей (наприклад, для API URL або конфігів)
//   provideBrowserGlobalErrorListeners, // Глобальна обробка неперехоплених помилок браузера
//   provideZoneChangeDetection, // Налаштування Zone.js для оптимізації change detection
//   // provideZonelessChangeDetection, // Альтернатива Zone.js (за потреби використання zoneless-режиму)
// } from '@angular/core';

// // --- Маршрутизація (Angular Router) ---
// import {
//   provideRouter, // Реєструє маршрути (routes) у застосунку
//   withComponentInputBinding, // Дозволяє автоматично передавати route params, query params і data (з Resolver) у signal/input() компонента
//   // withHashLocation, // Використовує # у URL замість звичайних шляхів
//   // withInMemoryScrolling, // Керування прокруткою сторінки при переходах між маршрутами
//   // withViewTransitions, // Плавні анімації переходів між сторінками (View Transitions API)
// } from '@angular/router';

// // --- HTTP-клієнт та інтерцептори (@angular/common/http) ---
// import {
//   provideHttpClient, // Реєструє HttpClient для CRUD-запитів до бекенду (GET, POST, PUT, DELETE)
//   withInterceptors, // Підключає функціональні інтерцептори (HttpInterceptorFn)
//   // withFetch, // Переводить HttpClient на використання сучасного Fetch API замість XMLHttpRequest
//   // withJsonpSupport, // Підтримка JSONP-запитів (рідкісний випадок)
// } from '@angular/common/http';

// // --- Локальні маршрути, сервіси та інтерцептори проєкту ---
// import { routes } from './app.routes'; // Масив маршрутів вашого застосунку (/products, /product/new, /product/:id, /products/:id/edit)
// // import { API_BASE_URL } from './tokens/api.token'; // Приклад токена базової адреси API (напр., http://localhost:3000/api)
// // import { authInterceptor } from './interceptors/auth.interceptor'; // Приклад інтерцептора для додавання токена/заголовків
// // import { errorInterceptor } from './interceptors/error.interceptor'; // Приклад інтерцептора для централізованої обробки помилок HTTP

// export const appConfig: ApplicationConfig = {
//   providers: [
//     // Активні зараз провайдери:
//     provideBrowserGlobalErrorListeners(),
//     provideZoneChangeDetection({ eventCoalescing: true }),
//     provideRouter(
//       routes,
//       withComponentInputBinding(), // Зручно для отримання даних із Resolver або :id у компонентах
//     ),
//     provideHttpClient(), // Потрібен зараз для запитів до http://localhost:3000/api/products

//     // Закоментовані провайдери (розкоментуйте, коли знадобляться):
//     // { provide: API_BASE_URL, useValue: 'http://localhost:3000/api' },
//     // provideHttpClient(
//     //   withFetch(),
//     //   withInterceptors([authInterceptor, errorInterceptor])
//     // ),
//   ],
// };