import { Component, OnInit, OnDestroy, HostListener, HostBinding } from '@angular/core';
import { Router } from '@angular/router';
import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { SidebarService } from '../services/sidebar.service';
import { ThemeService } from '../core/services/theme.service';
import { Subscription } from 'rxjs';

interface SidebarItem {
  id: string;
  label: string;
  icon?: string;
  route: string;
}

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent implements OnInit, OnDestroy {
  sidebarItems: SidebarItem[] = [
    { id: '1', label: 'Home', route: '/home' },
    { id: '2', label: 'Bible Reader', route: '/bible' },
    { id: '3', label: 'Search', route: '/search' },
    { id: '4', label: 'Favorites', route: '/favorites' },
    { id: '5', label: 'History', route: '/history' },
    { id: '6', label: 'Orthodox', icon: '☦', route: '/orthodox' },
    { id: '7', label: 'Create Widget', route: '/widget' }
  ];

  isDarkMode = false;
  isCollapsed = false;
  private subscriptions = new Subscription();
  private lastScrollTop = 0;

  @HostBinding('class.collapsed')
  get collapsed() {
    return this.isCollapsed;
  }

  constructor(
    private router: Router,
    private sidebarService: SidebarService,
    private themeService: ThemeService
  ) { }

  ngOnInit(): void {
    // Subscribe to theme changes
    this.subscriptions.add(
      this.themeService.theme$.subscribe(theme => {
        this.isDarkMode = theme === 'dark';
      })
    );

    // Subscribe to sidebar state
    this.subscriptions.add(
      this.sidebarService.isCollapsed$.subscribe(collapsed => {
        this.isCollapsed = collapsed;
      })
    );
  }

  getIonIcon(itemId: string): string {
    const isActive = this.isActiveRoute(this.sidebarItems.find(item => item.id === itemId)?.route || '');
    
    const iconMap: { [key: string]: { outline: string, filled: string } } = {
      '1': { outline: 'home-outline', filled: 'home' },
      '2': { outline: 'book-outline', filled: 'book' },
      '3': { outline: 'search-outline', filled: 'search' },
      '4': { outline: 'heart-outline', filled: 'heart' },
      '5': { outline: 'time-outline', filled: 'time' },
      '6': { outline: 'library-outline', filled: 'library' },
      '7': { outline: 'add-circle-outline', filled: 'add-circle' }
    };
    
    const iconData = iconMap[itemId];
    if (!iconData) return 'ellipse-outline';
    
    return isActive ? iconData.filled : iconData.outline;
  }

  onItemClick(item: SidebarItem, event: Event): void {
    console.log('Navigating to:', item.route);
    this.router.navigate([item.route]);
  }

  toggleTheme(): void {
    console.log('🌙 Theme toggle clicked!', {
      currentTheme: this.themeService.getCurrentTheme(),
      isDarkMode: this.isDarkMode,
      timestamp: new Date().toLocaleTimeString()
    });
    this.themeService.toggleTheme();
    console.log('🌙 Theme toggled to:', this.themeService.getCurrentTheme());
  }

  trackByItemId(index: number, item: SidebarItem): string {
    return item.id;
  }

  toggleSidebar(): void {
    this.sidebarService.toggleSidebar();
  }

  onDrop(event: CdkDragDrop<SidebarItem[]>): void {
    moveItemInArray(this.sidebarItems, event.previousIndex, event.currentIndex);
  }

  isActiveRoute(route: string): boolean {
    return this.router.url === route;
  }

  // Mobile scroll handling
  @HostListener('window:scroll', ['$event'])
  onWindowScroll(): void {
    if (window.innerWidth <= 768) {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      
      if (scrollTop > this.lastScrollTop && scrollTop > 100) {
        // Scrolling down - hide sidebar
        this.sidebarService.collapseSidebar();
      } else if (scrollTop < this.lastScrollTop) {
        // Scrolling up - show sidebar
        this.sidebarService.expandSidebar();
      }
      
      this.lastScrollTop = scrollTop;
    }
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }
}
