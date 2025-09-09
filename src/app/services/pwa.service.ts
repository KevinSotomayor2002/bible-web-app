import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PwaService {
  private deferredPrompt: any;
  private installPromptAvailable = new BehaviorSubject<boolean>(false);
  
  installPromptAvailable$ = this.installPromptAvailable.asObservable();

  constructor() {
    this.initPwaPrompt();
  }

  private initPwaPrompt(): void {
    window.addEventListener('beforeinstallprompt', (event) => {
      console.log('PWA install prompt available');
      event.preventDefault();
      this.deferredPrompt = event;
      this.installPromptAvailable.next(true);
    });

    window.addEventListener('appinstalled', () => {
      console.log('PWA was installed successfully');
      this.installPromptAvailable.next(false);
    });
  }

  async showInstallPrompt(): Promise<boolean> {
    if (!this.deferredPrompt) {
      return false;
    }

    this.deferredPrompt.prompt();
    
    const { outcome } = await this.deferredPrompt.userChoice;
    console.log(`User response to install prompt: ${outcome}`);
    
    this.deferredPrompt = null;
    this.installPromptAvailable.next(false);
    
    return outcome === 'accepted';
  }

  isInstallPromptAvailable(): boolean {
    return !!this.deferredPrompt;
  }

  isPwaInstalled(): boolean {
    return window.matchMedia('(display-mode: standalone)').matches ||
           (window.navigator as any).standalone === true;
  }

  createWidgetUrl(verse: string, theme: string = 'default'): string {
    const baseUrl = window.location.origin;
    const encodedVerse = encodeURIComponent(verse);
    return `${baseUrl}/widget?verse=${encodedVerse}&theme=${theme}`;
  }

  async shareWidget(verse: string): Promise<void> {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Verse Flow Widget',
          text: verse,
          url: this.createWidgetUrl(verse)
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      // Fallback: copy to clipboard
      await this.copyToClipboard(this.createWidgetUrl(verse));
    }
  }

  private async copyToClipboard(text: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(text);
      console.log('Widget URL copied to clipboard');
    } catch (error) {
      console.error('Failed to copy to clipboard:', error);
    }
  }
}