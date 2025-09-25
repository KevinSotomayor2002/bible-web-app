import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface AppError {
  id: string;
  message: string;
  type: 'network' | 'api' | 'validation' | 'unknown';
  timestamp: Date;
  details?: any;
  isRetryable: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class ErrorHandlerService {
  private readonly errors$ = new BehaviorSubject<AppError[]>([]);
  private readonly maxErrors = 10; // Keep last 10 errors

  readonly currentErrors$ = this.errors$.asObservable();

  handleError(error: any, context?: string): AppError {
    const appError = this.createAppError(error, context);
    
    if (environment.enableLogging) {
      this.logError(appError, context);
    }

    this.addToErrorQueue(appError);
    return appError;
  }

  handleApiError(error: any, endpoint?: string): AppError {
    const context = endpoint ? `API: ${endpoint}` : 'API';
    return this.handleError(error, context);
  }

  handleNetworkError(error: any): AppError {
    return this.handleError(error, 'Network');
  }

  clearError(errorId: string): void {
    const currentErrors = this.errors$.value;
    const filteredErrors = currentErrors.filter(err => err.id !== errorId);
    this.errors$.next(filteredErrors);
  }

  clearAllErrors(): void {
    this.errors$.next([]);
  }

  getErrorById(errorId: string): AppError | null {
    return this.errors$.value.find(err => err.id === errorId) || null;
  }

  private createAppError(error: any, context?: string): AppError {
    const errorId = this.generateErrorId();
    let message = 'An unexpected error occurred';
    let type: AppError['type'] = 'unknown';
    let isRetryable = false;

    // Determine error type and message
    if (error?.name === 'HttpErrorResponse' || error?.status) {
      type = 'api';
      isRetryable = this.isRetryableHttpError(error.status);
      
      if (error.status === 0) {
        type = 'network';
        message = 'Unable to connect to the server. Please check your internet connection.';
        isRetryable = true;
      } else if (error.status >= 500) {
        message = 'Server error. Please try again later.';
        isRetryable = true;
      } else if (error.status === 404) {
        message = 'The requested resource was not found.';
      } else if (error.status === 400) {
        type = 'validation';
        message = error.error?.message || 'Invalid request. Please check your input.';
      } else if (error.status === 401) {
        message = 'Authentication required. Please log in.';
      } else if (error.status === 403) {
        message = 'Access denied. You do not have permission for this action.';
      } else {
        message = error.error?.message || error.message || `HTTP ${error.status} error occurred`;
      }
    } else if (error?.name === 'TimeoutError') {
      type = 'network';
      message = 'Request timed out. Please check your connection and try again.';
      isRetryable = true;
    } else if (error instanceof Error) {
      message = error.message;
      
      // Check for specific error types
      if (error.message.toLowerCase().includes('network')) {
        type = 'network';
        isRetryable = true;
      } else if (error.message.toLowerCase().includes('validation')) {
        type = 'validation';
      }
    } else if (typeof error === 'string') {
      message = error;
    }

    return {
      id: errorId,
      message,
      type,
      timestamp: new Date(),
      details: error,
      isRetryable
    };
  }

  private isRetryableHttpError(status: number): boolean {
    // Retry on network errors (0), server errors (5xx), and some 4xx errors
    return status === 0 || status >= 500 || status === 408 || status === 429;
  }

  private generateErrorId(): string {
    return `error_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  private logError(error: AppError, context?: string): void {
    const logMessage = `[${error.type.toUpperCase()}] ${context || 'Unknown'}: ${error.message}`;
    
    console.group(`🚨 Error ${error.id}`);
    console.error(logMessage);
    console.error('Timestamp:', error.timestamp.toISOString());
    console.error('Retryable:', error.isRetryable);
    
    if (error.details) {
      console.error('Details:', error.details);
    }
    
    console.groupEnd();
  }

  private addToErrorQueue(error: AppError): void {
    const currentErrors = this.errors$.value;
    const newErrors = [error, ...currentErrors].slice(0, this.maxErrors);
    this.errors$.next(newErrors);
  }

  // Helper method to create user-friendly error messages
  getUserFriendlyMessage(error: AppError): string {
    switch (error.type) {
      case 'network':
        return 'Connection problem. Please check your internet and try again.';
      case 'api':
        return error.isRetryable 
          ? 'Server temporarily unavailable. Please try again.'
          : 'Unable to complete request. Please contact support if this persists.';
      case 'validation':
        return error.message; // Validation messages are usually user-friendly
      default:
        return 'Something went wrong. Please try again.';
    }
  }

  // Method to suggest actions to users
  getSuggestedAction(error: AppError): string {
    if (error.isRetryable) {
      return 'Tap to retry';
    }
    
    switch (error.type) {
      case 'network':
        return 'Check connection';
      case 'validation':
        return 'Review input';
      default:
        return 'Contact support';
    }
  }
}