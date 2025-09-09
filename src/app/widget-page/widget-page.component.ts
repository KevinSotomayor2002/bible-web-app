import { Component, OnInit, OnDestroy } from '@angular/core';
import { ThemeService } from '../services/theme.service';
import { PwaService } from '../services/pwa.service';

@Component({
  selector: 'app-widget-page',
  templateUrl: './widget-page.component.html',
  styleUrls: ['./widget-page.component.css']
})
export class WidgetPageComponent implements OnInit, OnDestroy {
  selectedVerse: string = '';
  selectedTheme: string = 'gradient-ocean';
  selectedFont: string = 'font-serif';
  selectedFontColor: string = 'text-white';
  backgroundImage: string = '';
  backgroundOverlay: number = 0.3;
  showInstallPrompt: boolean = false;
  
  // Auto-rotation properties
  enableAutoRotation: boolean = false;
  selectedVerses: string[] = [];
  rotationStartTime: string = '06:00';
  rotationEndTime: string = '22:00';
  rotationInterval: number = 1; // hours
  private rotationTimer: any;
  private currentVerseIndex: number = 0;
  
  favoriteVerses: string[] = [
    'John 3:16 - "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life."',
    'Psalm 23:1 - "The Lord is my shepherd, I lack nothing."',
    'Philippians 4:13 - "I can do all this through him who gives me strength."',
    'Romans 8:28 - "And we know that in all things God works for the good of those who love him."',
    'Isaiah 41:10 - "So do not fear, for I am with you; do not be dismayed, for I am your God."',
    'Jeremiah 29:11 - "For I know the plans I have for you," declares the Lord, "plans to prosper you and not to harm you."'
  ];

  widgetThemes = [
    { id: 'gradient-ocean', name: 'Ocean Depths', preview: 'from-blue-400 via-cyan-500 to-teal-600', type: 'gradient' },
    { id: 'gradient-sunset', name: 'Golden Sunset', preview: 'from-yellow-400 via-orange-500 to-red-500', type: 'gradient' },
    { id: 'gradient-forest', name: 'Deep Forest', preview: 'from-green-400 via-emerald-500 to-teal-600', type: 'gradient' },
    { id: 'gradient-royal', name: 'Royal Purple', preview: 'from-purple-400 via-pink-500 to-red-500', type: 'gradient' },
    { id: 'gradient-cosmic', name: 'Cosmic Dreams', preview: 'from-indigo-500 via-purple-600 to-pink-600', type: 'gradient' },
    { id: 'gradient-fire', name: 'Fire & Ice', preview: 'from-red-400 via-pink-500 to-purple-600', type: 'gradient' },
    { id: 'gradient-mint', name: 'Fresh Mint', preview: 'from-teal-300 via-green-400 to-blue-500', type: 'gradient' },
    { id: 'gradient-midnight', name: 'Midnight Blue', preview: 'from-gray-800 via-blue-900 to-black', type: 'gradient' },
    { id: 'solid-white', name: 'Clean White', preview: 'widget-theme-white', type: 'solid' },
    { id: 'solid-black', name: 'Pure Black', preview: 'widget-theme-black', type: 'solid' }
  ];

  fontOptions = [
    { id: 'font-serif', name: 'Classic Serif', class: 'font-serif' },
    { id: 'font-sans', name: 'Modern Sans', class: 'font-sans' },
    { id: 'font-mono', name: 'Monospace', class: 'font-mono' },
    { id: 'font-script', name: 'Elegant Script', class: 'font-serif italic' },
    { id: 'font-playfair', name: 'Playfair Display', class: 'font-serif font-bold tracking-wide' },
    { id: 'font-inter', name: 'Inter Medium', class: 'font-sans font-medium tracking-tight' },
    { id: 'font-crimson', name: 'Crimson Text', class: 'font-serif font-normal leading-relaxed' }
  ];

  fontColorOptions = [
    { id: 'text-white', name: 'White Text', class: 'text-white', preview: '#ffffff' },
    { id: 'text-black', name: 'Black Text', class: 'text-black', preview: '#000000' }
  ];

  constructor(
    private themeService: ThemeService,
    private pwaService: PwaService
  ) { }

  ngOnInit(): void {
    this.pwaService.installPromptAvailable$.subscribe(available => {
      this.showInstallPrompt = available;
    });
    
    // Load saved rotation settings from localStorage
    this.loadRotationSettings();
  }

  selectVerse(verse: string): void {
    this.selectedVerse = verse;
  }

  selectTheme(themeId: string): void {
    this.selectedTheme = themeId;
  }

  selectFont(fontId: string): void {
    this.selectedFont = fontId;
  }

  selectFontColor(colorId: string): void {
    this.selectedFontColor = colorId;
  }

  onBackgroundImageChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const reader = new FileReader();
      reader.onload = (e) => {
        this.backgroundImage = e.target?.result as string;
      };
      reader.readAsDataURL(input.files[0]);
    }
  }

  removeBackgroundImage(): void {
    this.backgroundImage = '';
  }

  updateOverlay(value: number): void {
    this.backgroundOverlay = value;
  }

  async createWidget(): Promise<void> {
    if (!this.selectedVerse) return;

    if (this.pwaService.isPwaInstalled()) {
      // PWA is installed, can create widget
      await this.shareWidget();
    } else if (this.showInstallPrompt) {
      // Show install prompt first
      const installed = await this.pwaService.showInstallPrompt();
      if (installed) {
        setTimeout(() => this.shareWidget(), 1000);
      }
    } else {
      // Fallback: share widget URL
      await this.shareWidget();
    }
  }

  async shareWidget(): Promise<void> {
    await this.pwaService.shareWidget(this.selectedVerse);
  }

  async installApp(): Promise<void> {
    await this.pwaService.showInstallPrompt();
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  getThemeClasses(themeId: string): string {
    const theme = this.widgetThemes.find(t => t.id === themeId);
    if (!theme) return 'bg-gradient-to-br from-blue-400 via-cyan-500 to-teal-600';
    
    if (theme.type === 'solid') {
      return theme.preview;
    } else {
      return `bg-gradient-to-br ${theme.preview}`;
    }
  }

  getFontClasses(fontId: string): string {
    const font = this.fontOptions.find(f => f.id === fontId);
    return font ? font.class : 'font-serif';
  }

  getFontColorClasses(colorId: string): string {
    const color = this.fontColorOptions.find(c => c.id === colorId);
    return color ? color.class : 'text-white';
  }

  getWidgetStyle(): any {
    const style: any = {};
    
    if (this.backgroundImage) {
      style['background-image'] = `linear-gradient(rgba(0,0,0,${this.backgroundOverlay}), rgba(0,0,0,${this.backgroundOverlay})), url(${this.backgroundImage})`;
      style['background-size'] = 'cover';
      style['background-position'] = 'center';
      style['background-repeat'] = 'no-repeat';
    }
    
    return style;
  }

  // Auto-rotation methods
  toggleAutoRotation(): void {
    if (this.enableAutoRotation) {
      this.startRotationTimer();
      // If we have selected verses, use the first one for preview
      if (this.selectedVerses.length > 0) {
        this.selectedVerse = this.selectedVerses[0];
        this.currentVerseIndex = 0;
      }
    } else {
      this.stopRotationTimer();
      this.selectedVerses = [];
    }
    this.saveRotationSettings();
  }

  toggleVerseSelection(verse: string): void {
    const index = this.selectedVerses.indexOf(verse);
    if (index > -1) {
      this.selectedVerses.splice(index, 1);
    } else {
      this.selectedVerses.push(verse);
    }
    
    // Update preview verse
    if (this.selectedVerses.length > 0) {
      this.selectedVerse = this.selectedVerses[0];
      this.currentVerseIndex = 0;
    }
    
    this.saveRotationSettings();
  }

  private startRotationTimer(): void {
    this.stopRotationTimer(); // Clear any existing timer
    
    if (!this.enableAutoRotation || this.selectedVerses.length < 2) return;
    
    const checkAndRotate = () => {
      const now = new Date();
      const currentTime = now.getHours() + ':' + now.getMinutes().toString().padStart(2, '0');
      
      // Check if we're within rotation time window
      if (currentTime >= this.rotationStartTime && currentTime <= this.rotationEndTime) {
        this.rotateToNextVerse();
      }
    };
    
    // Check immediately
    checkAndRotate();
    
    // Set timer for the specified interval
    const intervalMs = this.rotationInterval * 60 * 60 * 1000; // Convert hours to milliseconds
    this.rotationTimer = setInterval(checkAndRotate, intervalMs);
    
    console.log(`Verse rotation started: every ${this.rotationInterval} hour(s) between ${this.rotationStartTime}-${this.rotationEndTime}`);
  }

  private stopRotationTimer(): void {
    if (this.rotationTimer) {
      clearInterval(this.rotationTimer);
      this.rotationTimer = null;
    }
  }

  private rotateToNextVerse(): void {
    if (this.selectedVerses.length < 2) return;
    
    this.currentVerseIndex = (this.currentVerseIndex + 1) % this.selectedVerses.length;
    this.selectedVerse = this.selectedVerses[this.currentVerseIndex];
    
    console.log(`Rotated to verse ${this.currentVerseIndex + 1}/${this.selectedVerses.length}`);
  }

  private saveRotationSettings(): void {
    const settings = {
      enableAutoRotation: this.enableAutoRotation,
      selectedVerses: this.selectedVerses,
      rotationStartTime: this.rotationStartTime,
      rotationEndTime: this.rotationEndTime,
      rotationInterval: this.rotationInterval,
      currentVerseIndex: this.currentVerseIndex
    };
    localStorage.setItem('verseRotationSettings', JSON.stringify(settings));
  }

  private loadRotationSettings(): void {
    const savedSettings = localStorage.getItem('verseRotationSettings');
    if (savedSettings) {
      const settings = JSON.parse(savedSettings);
      this.enableAutoRotation = settings.enableAutoRotation || false;
      this.selectedVerses = settings.selectedVerses || [];
      this.rotationStartTime = settings.rotationStartTime || '06:00';
      this.rotationEndTime = settings.rotationEndTime || '22:00';
      this.rotationInterval = settings.rotationInterval || 1;
      this.currentVerseIndex = settings.currentVerseIndex || 0;
      
      // Set current verse for preview
      if (this.enableAutoRotation && this.selectedVerses.length > 0) {
        this.selectedVerse = this.selectedVerses[this.currentVerseIndex] || this.selectedVerses[0];
        this.startRotationTimer();
      }
    }
  }

  // Cleanup timer when component is destroyed
  ngOnDestroy(): void {
    this.stopRotationTimer();
  }
}