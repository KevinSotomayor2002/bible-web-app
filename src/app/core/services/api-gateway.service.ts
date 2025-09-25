import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, throwError, timer } from 'rxjs';
import { retry, catchError, timeout, map } from 'rxjs/operators';
import { environment } from '../../../environments/environment';

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

export interface ApiRequestOptions {
  timeout?: number;
  retries?: number;
  skipErrorHandling?: boolean;
  cacheKey?: string;
  headers?: { [key: string]: string };
}

@Injectable({
  providedIn: 'root'
})
export class ApiGatewayService {
  private readonly baseUrl = environment.apiBaseUrl || 'http://localhost:8001/api';
  private readonly defaultTimeout = 30000; // 30 seconds
  private readonly defaultRetries = 2;

  constructor(private http: HttpClient) {}

  get<T>(
    endpoint: string,
    params?: HttpParams | { [key: string]: any },
    options?: ApiRequestOptions
  ): Observable<T> {
    return this.makeRequest<T>('GET', endpoint, null, params, options);
  }

  post<T>(
    endpoint: string,
    body: any,
    options?: ApiRequestOptions
  ): Observable<T> {
    return this.makeRequest<T>('POST', endpoint, body, null, options);
  }

  put<T>(
    endpoint: string,
    body: any,
    options?: ApiRequestOptions
  ): Observable<T> {
    return this.makeRequest<T>('PUT', endpoint, body, null, options);
  }

  delete<T>(
    endpoint: string,
    options?: ApiRequestOptions
  ): Observable<T> {
    return this.makeRequest<T>('DELETE', endpoint, null, null, options);
  }

  private makeRequest<T>(
    method: string,
    endpoint: string,
    body?: any,
    params?: HttpParams | { [key: string]: any },
    options?: ApiRequestOptions
  ): Observable<T> {
    const url = this.buildUrl(endpoint);
    const httpOptions = this.buildHttpOptions(params, options);
    
    const timeoutMs = options?.timeout || this.defaultTimeout;
    const retries = options?.retries || this.defaultRetries;

    let request: Observable<ApiResponse<T>>;

    switch (method.toLowerCase()) {
      case 'get':
        request = this.http.get<ApiResponse<T>>(url, httpOptions) as unknown as Observable<ApiResponse<T>>;
        break;
      case 'post':
        request = this.http.post<ApiResponse<T>>(url, body, httpOptions) as unknown as Observable<ApiResponse<T>>;
        break;
      case 'put':
        request = this.http.put<ApiResponse<T>>(url, body, httpOptions) as unknown as Observable<ApiResponse<T>>;
        break;
      case 'delete':
        request = this.http.delete<ApiResponse<T>>(url, httpOptions) as unknown as Observable<ApiResponse<T>>;
        break;
      default:
        throw new Error(`Unsupported HTTP method: ${method}`);
    }

    return request.pipe(
      timeout(timeoutMs),
      retry(retries),
      map(response => {
        if (response.success) {
          return response.data;
        } else {
          throw new Error(response.message || response.error || 'API request failed');
        }
      }),
      catchError(error => {
        if (!options?.skipErrorHandling) {
          console.error(`API Error [${method} ${url}]:`, error);
        }
        return throwError(() => error);
      })
    );
  }

  private buildUrl(endpoint: string): string {
    // Remove leading slash if present
    const cleanEndpoint = endpoint.startsWith('/') ? endpoint.slice(1) : endpoint;
    return `${this.baseUrl}/${cleanEndpoint}`;
  }

  private buildHttpOptions(
    params?: HttpParams | { [key: string]: any },
    options?: ApiRequestOptions
  ): any {
    let httpHeaders = new HttpHeaders({
      'Content-Type': 'application/json',
      'X-Request-ID': this.generateRequestId()
    });

    // Add custom headers
    if (options?.headers) {
      Object.keys(options.headers).forEach(key => {
        httpHeaders = httpHeaders.set(key, options.headers![key]);
      });
    }

    // Convert params object to HttpParams if needed
    let httpParams: HttpParams | undefined;
    if (params) {
      if (params instanceof HttpParams) {
        httpParams = params;
      } else {
        httpParams = new HttpParams();
        Object.keys(params).forEach(key => {
          if (params[key] !== null && params[key] !== undefined) {
            httpParams = httpParams!.set(key, String(params[key]));
          }
        });
      }
    }

    return {
      headers: httpHeaders,
      params: httpParams
    };
  }

  private generateRequestId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  // Health check endpoint
  healthCheck(): Observable<boolean> {
    return this.get<{ status: string }>('health', undefined, {
      timeout: 5000,
      retries: 1,
      skipErrorHandling: true
    }).pipe(
      map(() => true),
      catchError(() => [false])
    );
  }

  // Get base URL for external use
  getBaseUrl(): string {
    return this.baseUrl;
  }
}