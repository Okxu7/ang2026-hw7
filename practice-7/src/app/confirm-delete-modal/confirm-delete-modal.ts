// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-confirm-delete-modal',
//   imports: [],
//   templateUrl: './confirm-delete-modal.html',
//   styleUrl: './confirm-delete-modal.css',
// })
// export class ConfirmDeleteModal {

// }



import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-confirm-delete-modal',
  standalone: true,
  template: `
    <div class="modal-backdrop">
      <div class="modal-window" role="dialog" aria-modal="true">
        <p>{{ message() }}</p>
        <div class="modal-actions">
          <button type="button" (click)="confirmed.emit()">Так, видалити</button>
          <button type="button" (click)="cancelled.emit()">Скасувати</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.45);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
    }
    .modal-window {
      background: #fff;
      padding: 20px;
      border-radius: 8px;
      min-width: 280px;
      max-width: 420px;
    }
    .modal-actions {
      display: flex;
      gap: 10px;
      justify-content: flex-end;
      margin-top: 16px;
    }
  `],
})
export class ConfirmDeleteModalComponent {
  message = input<string>('Ви дійсно хочете видалити цей продукт?');
  confirmed = output<void>();
  cancelled = output<void>();
}