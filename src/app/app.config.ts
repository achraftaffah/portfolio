import {
  ApplicationConfig,
  importProvidersFrom,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBarModule } from '@angular/material/snack-bar';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // Root-level providers for the services this app injects outside of a component import
    // (project cards open the demo dialog, contact copy buttons raise a snackbar).
    importProvidersFrom(MatDialogModule, MatSnackBarModule),
  ],
};
