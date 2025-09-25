import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { BibleVerseText } from '../../../bible-reader/interfaces/bible-reader.interfaces';

@Component({
  selector: 'app-verse-display',
  template: `
    <div class="verse" 
         [class.highlighted]="isHighlighted"
         [class.selected]="isSelected"
         [class.words-of-jesus]="verse.words_of_jesus"
         (click)="onVerseClick()">
      
      <span class="verse-number" *ngIf="showVerseNumber">
        {{ verse.number }}
      </span>
      
      <span class="verse-text" 
            [class.words-of-jesus]="verse.words_of_jesus"
            [innerHTML]="getVerseText()">
      </span>
    </div>
  `,
  styles: [`
    .verse {
      padding: 8px 12px;
      line-height: 1.6;
      cursor: pointer;
      border-radius: 4px;
      transition: background-color 0.2s ease;
      position: relative;
    }

    .verse:hover {
      background-color: rgba(var(--ion-color-primary-rgb), 0.05);
    }

    .verse.selected {
      background-color: rgba(var(--ion-color-primary-rgb), 0.1);
    }

    .verse.highlighted {
      background-color: rgba(var(--ion-color-warning-rgb), 0.15);
    }

    .verse-number {
      font-size: 12px;
      font-weight: 600;
      color: var(--ion-color-medium);
      margin-right: 8px;
      vertical-align: super;
      line-height: 1;
    }

    .verse-text {
      font-size: 16px;
      line-height: 1.6;
    }

    .verse-text.words-of-jesus {
      color: #d63031 !important;
      font-weight: 500;
    }

    /* Search highlighting */
    .verse-text :global(.search-highlight) {
      background-color: rgba(var(--ion-color-warning-rgb), 0.4);
      padding: 1px 2px;
      border-radius: 2px;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class VerseDisplayComponent {
  @Input() verse!: BibleVerseText;
  @Input() showVerseNumber: boolean = true;
  @Input() isSelected: boolean = false;
  @Input() isHighlighted: boolean = false;
  @Input() searchTerm: string = '';

  @Output() verseClick = new EventEmitter<number>();

  onVerseClick(): void {
    this.verseClick.emit(this.verse.number);
  }

  getVerseText(): string {
    if (!this.searchTerm) {
      return this.verse.text;
    }

    // Apply highlighting if search term is provided
    const regex = new RegExp(`(${this.escapeRegex(this.searchTerm)})`, 'gi');
    return this.verse.text.replace(regex, '<mark class="search-highlight">$1</mark>');
  }

  private escapeRegex(text: string): string {
    return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }
}