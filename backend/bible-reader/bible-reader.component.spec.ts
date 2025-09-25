import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BibleReaderComponent } from './bible-reader.component';

describe('BibleReaderComponent', () => {
  let component: BibleReaderComponent;
  let fixture: ComponentFixture<BibleReaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BibleReaderComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BibleReaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
