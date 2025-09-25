import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { ErrorHandlerService } from '../services/error-handler.service';
import { AppStateService } from '../services/app-state.service';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
  
  constructor(
    private errorHandler: ErrorHandlerService,
    private appState: AppStateService
  ) {}

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        // Handle the error through our centralized error handler
        const appError = this.errorHandler.handleApiError(error, request.url);
        
        // Update app state
        this.appState.setError(appError.message);
        this.appState.setLoading(false);

        // For specific error types, we might want to take additional actions
        if (error.status === 401) {
          // Handle authentication errors
          // Could redirect to login page or refresh tokens
          console.warn('Authentication error - user may need to re-authenticate');
        }

        if (error.status === 0) {
          // Network error - update connectivity status
          this.appState.setOnlineStatus(false);
        }

        // Always re-throw the error so components can handle it if needed
        return throwError(() => error);
      })
    );
  }
}