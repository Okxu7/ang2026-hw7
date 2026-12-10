// import { CanDeactivateFn } from '@angular/router';

// export interface HasUnsavedChanges {
//   hasUnsavedChanges(): boolean;
// }

// export const unsavedChangesGuard: CanDeactivateFn<HasUnsavedChanges> = (component) => {
//   if (!component.hasUnsavedChanges()) {
//     return true;
//   }

//   return confirm('У вас є незбережені зміни. Ви впевнені, що хочете залишити сторінку?');
// };

import { CanDeactivateFn } from '@angular/router';

export interface CanComponentDeactivate {
  hasUnsavedChanges: () => boolean;
}

export const unsavedChangesGuard: CanDeactivateFn<CanComponentDeactivate> = (component) => {
  const hasChanges = component.hasUnsavedChanges();
  console.log('[Guard] unsavedChangesGuard викликано. hasUnsavedChanges():', hasChanges);

  if (!hasChanges) {
    console.log('[Guard] Змін немає — перехід дозволено');
    return true;
  }

  const confirmed = confirm('У вас є незбережені зміни. Ви впевнені, що хочете залишити сторінку?');
  console.log('[Guard] Користувач підтвердив вихід:', confirmed);
  return confirmed;
};