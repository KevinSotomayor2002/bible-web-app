import { Component, OnInit } from '@angular/core';

interface Book {
  id: string;
  name: string;
  chapters: number;
  testament: 'OT' | 'NT';
}

@Component({
  selector: 'app-orthodox-scripture',
  templateUrl: './orthodox-scripture.component.html',
  styleUrls: ['./orthodox-scripture.component.css']
})
export class OrthodoxScriptureComponent implements OnInit {
  selectedBook: string = '';
  selectedChapter: string = '';
  currentVerses: string[] = [];

  oldTestamentBooks: Book[] = [
    { id: 'GEN', name: 'Genesis', chapters: 50, testament: 'OT' },
    { id: 'EXO', name: 'Exodus', chapters: 40, testament: 'OT' },
    { id: 'LEV', name: 'Leviticus', chapters: 27, testament: 'OT' },
    { id: 'NUM', name: 'Numbers', chapters: 36, testament: 'OT' },
    { id: 'DEU', name: 'Deuteronomy', chapters: 34, testament: 'OT' },
    { id: 'JOS', name: 'Joshua', chapters: 24, testament: 'OT' },
    { id: 'JDG', name: 'Judges', chapters: 21, testament: 'OT' },
    { id: 'RUT', name: 'Ruth', chapters: 4, testament: 'OT' },
    { id: 'WIS', name: 'Wisdom of Solomon', chapters: 19, testament: 'OT' },
    { id: 'SIR', name: 'Sirach', chapters: 51, testament: 'OT' },
    { id: 'PSA', name: 'Psalms', chapters: 151, testament: 'OT' }
  ];

  newTestamentBooks: Book[] = [
    { id: 'MAT', name: 'Matthew', chapters: 28, testament: 'NT' },
    { id: 'MAR', name: 'Mark', chapters: 16, testament: 'NT' },
    { id: 'LUK', name: 'Luke', chapters: 24, testament: 'NT' },
    { id: 'JOH', name: 'John', chapters: 21, testament: 'NT' },
    { id: 'ACT', name: 'Acts', chapters: 28, testament: 'NT' },
    { id: 'ROM', name: 'Romans', chapters: 16, testament: 'NT' },
    { id: 'GAL', name: 'Galatians', chapters: 6, testament: 'NT' },
    { id: 'EPH', name: 'Ephesians', chapters: 6, testament: 'NT' },
    { id: 'REV', name: 'Revelation', chapters: 22, testament: 'NT' }
  ];

  get allBooks(): Book[] {
    return [...this.oldTestamentBooks, ...this.newTestamentBooks];
  }

  constructor() { }

  ngOnInit(): void {
    // Sample verses for demonstration
    this.currentVerses = [
      "In the beginning God created the heaven and the earth.",
      "And the earth was without form, and void; and darkness was upon the face of the deep.",
      "And the Spirit of God moved upon the face of the waters.",
      "And God said, Let there be light: and there was light.",
      "And God saw the light, that it was good: and God divided the light from the darkness."
    ];
  }

  getChapters(): number[] {
    if (!this.selectedBook) return [];
    const book = this.allBooks.find(b => b.id === this.selectedBook);
    return book ? Array.from({ length: book.chapters }, (_, i) => i + 1) : [];
  }

  getBookName(): string {
    const book = this.allBooks.find(b => b.id === this.selectedBook);
    return book ? book.name : '';
  }

}
