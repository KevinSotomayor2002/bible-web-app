import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // Skip auth for public endpoints
    if (this.isPublicEndpoint(request.url)) {
      return next.handle(request);
    }

    // Add correlation ID for request tracing
    const correlationId = this.generateCorrelationId();
    
    // Clone the request and add headers
    const authRequest = request.clone({
      setHeaders: {
        'X-Correlation-ID': correlationId,
        'X-Client-Version': '1.0.0',
        // In the future, add auth token here:
        // 'Authorization': `Bearer ${token}`
      }
    });

    return next.handle(authRequest);
  }

  private isPublicEndpoint(url: string): boolean {
    const publicEndpoints = [
      '/bible/verse-of-the-day',
      '/bible/translations',
      '/bible/books',
      '/bible/chapter',
      '/bible/search',
      '/health'
    ];

    return publicEndpoints.some(endpoint => url.includes(endpoint));
  }

  private generateCorrelationId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
}