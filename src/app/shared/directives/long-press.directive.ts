import { Directive, ElementRef, Output, EventEmitter, OnInit, OnDestroy } from '@angular/core';

@Directive({
  selector: '[appLongPress]'
})
export class LongPressDirective implements OnInit, OnDestroy {
  @Output() longPress = new EventEmitter<MouseEvent | TouchEvent>();

  private timeout?: number;
  private readonly longPressDelay = 500; // 500ms

  constructor(private elementRef: ElementRef) {}

  ngOnInit(): void {
    const element = this.elementRef.nativeElement;

    // Mouse events
    element.addEventListener('mousedown', this.onStart.bind(this));
    element.addEventListener('mouseup', this.onEnd.bind(this));
    element.addEventListener('mouseleave', this.onEnd.bind(this));

    // Touch events  
    element.addEventListener('touchstart', this.onStart.bind(this), { passive: true });
    element.addEventListener('touchend', this.onEnd.bind(this));
    element.addEventListener('touchcancel', this.onEnd.bind(this));
  }

  ngOnDestroy(): void {
    this.clearTimeout();
  }

  private onStart(event: MouseEvent | TouchEvent): void {
    this.timeout = window.setTimeout(() => {
      this.longPress.emit(event);
    }, this.longPressDelay);
  }

  private onEnd(): void {
    this.clearTimeout();
  }

  private clearTimeout(): void {
    if (this.timeout) {
      window.clearTimeout(this.timeout);
      this.timeout = undefined;
    }
  }
}