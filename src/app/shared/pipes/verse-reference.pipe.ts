import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'verseReference',
  pure: true
})
export class VerseReferencePipe implements PipeTransform {
  
  transform(book: string, chapter: number, verse?: number, translation?: string): string {
    if (!book || !chapter) {
      return '';
    }

    let reference = `${book} ${chapter}`;
    
    if (verse) {
      reference += `:${verse}`;
    }
    
    if (translation) {
      reference += ` (${translation})`;
    }

    return reference;
  }
}