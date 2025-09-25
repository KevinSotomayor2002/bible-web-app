import { Component, OnInit, OnDestroy } from '@angular/core';
import { SidebarService } from './services/sidebar.service';
import { ThemeService } from './core/services/theme.service';
import { Router, NavigationEnd } from '@angular/router';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit, OnDestroy {
  title = 'bible-web';
  isCollapsed = false;
  isSidebarCollapsed = false;
  showFloatingLogo = false;
  isOrthodoxRoute = false;
  private subscription: Subscription = new Subscription();

  constructor(
    private sidebarService: SidebarService,
    private themeService: ThemeService,
    public router: Router
  ) {}

  ngOnInit(): void {
    this.subscription.add(
      this.sidebarService.isCollapsed$.subscribe(collapsed => {
        this.isCollapsed = collapsed;
        this.isSidebarCollapsed = collapsed;
        
        if (collapsed) {
          // Show floating logo after sidebar animation completes
          setTimeout(() => {
            this.showFloatingLogo = true;
          }, 300);
        } else {
          // Hide floating logo immediately when expanding
          this.showFloatingLogo = false;
        }
      })
    );

    // Track Orthodox route
    this.subscription.add(
      this.router.events.pipe(
        filter(event => event instanceof NavigationEnd)
      ).subscribe((event: NavigationEnd) => {
        this.isOrthodoxRoute = event.url.startsWith('/orthodox');
        console.log('Route changed:', event.url, 'isOrthodoxRoute:', this.isOrthodoxRoute);
      })
    );
    
    // Check initial route
    this.isOrthodoxRoute = this.router.url.startsWith('/orthodox');
    console.log('Initial route:', this.router.url, 'isOrthodoxRoute:', this.isOrthodoxRoute);
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  toggleSidebar(event?: Event): void {
    console.log('🍔 HAMBURGER CLICKED!', {
      event: event,
      currentRoute: this.router.url,
      isCollapsed: this.isCollapsed,
      isOrthodoxRoute: this.isOrthodoxRoute,
      timestamp: new Date().toLocaleTimeString()
    });
    
    if (event) {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
    }
    
    console.log('Calling sidebar service toggle...');
    this.sidebarService.toggleSidebar();
    console.log(' Sidebar service toggle called');
  }
}
