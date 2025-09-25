import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ThemeService } from '../../../core/services/theme.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-theme-toggle',
  template: `
    <ion-button 
      fill="clear" 
      (click)="toggleTheme()"
      [title]="(theme$ | async) === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'">
      <ion-icon 
        [name]="(theme$ | async) === 'dark' ? 'sunny' : 'moon'" 
        slot="icon-only">
      </ion-icon>
    </ion-button>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ThemeToggleComponent {
  theme$: Observable<'light' | 'dark'>;

  constructor(private themeService: ThemeService) {
    this.theme$ = this.themeService.theme$;
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }
}
