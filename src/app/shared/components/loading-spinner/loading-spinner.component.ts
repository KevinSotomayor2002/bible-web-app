import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-loading-spinner',
  template: `
    <div class="loading-container" [class.overlay]="overlay">
      <ion-spinner [name]="spinnerType" [color]="color"></ion-spinner>
      <p *ngIf="message" class="loading-message">{{ message }}</p>
    </div>
  `,
  styles: [`
    .loading-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 20px;
      min-height: 100px;
    }

    .loading-container.overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(255, 255, 255, 0.8);
      z-index: 1000;
      backdrop-filter: blur(2px);
    }

    .dark .loading-container.overlay {
      background: rgba(0, 0, 0, 0.8);
    }

    .loading-message {
      margin-top: 12px;
      font-size: 14px;
      color: var(--ion-color-medium);
      text-align: center;
    }

    ion-spinner {
      width: 28px;
      height: 28px;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoadingSpinnerComponent {
  @Input() message: string = '';
  @Input() overlay: boolean = false;
  @Input() spinnerType: string = 'circular';
  @Input() color: string = 'primary';
}