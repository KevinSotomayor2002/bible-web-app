import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

// Components
import { LoadingSpinnerComponent } from './components/loading-spinner/loading-spinner.component';
import { ErrorDisplayComponent } from './components/error-display/error-display.component';
import { VerseDisplayComponent } from './components/verse-display/verse-display.component';
import { ThemeToggleComponent } from './components/theme-toggle/theme-toggle.component';
import { AuthComponent } from './components/auth/auth.component';
import { SidebarAuthComponent } from './components/sidebar-auth/sidebar-auth.component';

// Pipes
import { SafeHtmlPipe } from './pipes/safe-html.pipe';
import { VerseReferencePipe } from './pipes/verse-reference.pipe';
import { HighlightPipe } from './pipes/highlight.pipe';

// Directives
import { AutoFocusDirective } from './directives/auto-focus.directive';
import { LongPressDirective } from './directives/long-press.directive';

const COMPONENTS = [
  LoadingSpinnerComponent,
  ErrorDisplayComponent,
  VerseDisplayComponent,
  ThemeToggleComponent,
  AuthComponent,
  SidebarAuthComponent
];

const PIPES = [
  SafeHtmlPipe,
  VerseReferencePipe,
  HighlightPipe
];

const DIRECTIVES = [
  AutoFocusDirective,
  LongPressDirective
];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonicModule
  ],
  declarations: [
    ...COMPONENTS,
    ...PIPES,
    ...DIRECTIVES
  ],
  exports: [
    // Angular modules
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonicModule,
    
    // Shared components
    ...COMPONENTS,
    
    // Shared pipes
    ...PIPES,
    
    // Shared directives
    ...DIRECTIVES
  ]
})
export class SharedModule { }