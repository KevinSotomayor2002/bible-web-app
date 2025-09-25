import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { AppError } from '../../../core/services/error-handler.service';

@Component({
  selector: 'app-error-display',
  template: `
    <div class="error-container" *ngIf="error || message">
      <div class="error-content">
        <ion-icon 
          name="alert-circle" 
          color="danger" 
          class="error-icon">
        </ion-icon>
        
        <div class="error-text">
          <h4 class="error-title">{{ getTitle() }}</h4>
          <p class="error-message">{{ getMessage() }}</p>
        </div>
      </div>

      <div class="error-actions" *ngIf="showActions">
        <ion-button 
          *ngIf="canRetry()" 
          fill="outline" 
          size="small"
          (click)="onRetry()"
          [disabled]="retrying">
          <ion-icon name="refresh" slot="start"></ion-icon>
          {{ retrying ? 'Retrying...' : 'Retry' }}
        </ion-button>

        <ion-button 
          fill="clear" 
          size="small"
          (click)="onDismiss()">
          <ion-icon name="close" slot="icon-only"></ion-icon>
        </ion-button>
      </div>
    </div>
  `,
  styles: [`
    .error-container {
      background: var(--ion-color-danger-tint);
      border: 1px solid var(--ion-color-danger);
      border-radius: 8px;
      padding: 16px;
      margin: 8px 0;
      opacity: 0.95;
    }

    .error-content {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      margin-bottom: 12px;
    }

    .error-icon {
      font-size: 24px;
      flex-shrink: 0;
      margin-top: 2px;
    }

    .error-text {
      flex: 1;
      min-width: 0;
    }

    .error-title {
      font-size: 16px;
      font-weight: 600;
      color: var(--ion-color-danger-shade);
      margin: 0 0 4px 0;
    }

    .error-message {
      font-size: 14px;
      color: var(--ion-color-danger-shade);
      margin: 0;
      line-height: 1.4;
    }

    .error-actions {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      padding-top: 8px;
      border-top: 1px solid rgba(var(--ion-color-danger-rgb), 0.2);
    }

    /* Compact mode */
    .error-container.compact {
      padding: 12px;
    }

    .error-container.compact .error-content {
      margin-bottom: 8px;
    }

    .error-container.compact .error-title {
      font-size: 14px;
    }

    .error-container.compact .error-message {
      font-size: 13px;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ErrorDisplayComponent {
  @Input() error: AppError | null = null;
  @Input() message: string = '';
  @Input() title: string = '';
  @Input() showActions: boolean = true;
  @Input() compact: boolean = false;
  @Input() retrying: boolean = false;

  @Output() retry = new EventEmitter<void>();
  @Output() dismiss = new EventEmitter<void>();

  getTitle(): string {
    if (this.title) return this.title;
    if (this.error) {
      switch (this.error.type) {
        case 'network': return 'Connection Error';
        case 'api': return 'Server Error';
        case 'validation': return 'Input Error';
        default: return 'Error';
      }
    }
    return 'Error';
  }

  getMessage(): string {
    if (this.message) return this.message;
    if (this.error) return this.error.message;
    return 'Something went wrong. Please try again.';
  }

  canRetry(): boolean {
    return this.error?.isRetryable ?? true;
  }

  onRetry(): void {
    this.retry.emit();
  }

  onDismiss(): void {
    this.dismiss.emit();
  }
}