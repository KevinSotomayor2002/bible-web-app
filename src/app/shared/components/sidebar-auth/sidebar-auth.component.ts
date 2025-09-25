import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { FirebaseAuthService, User } from '../../../core/services/firebase-auth.service';

@Component({
  selector: 'app-sidebar-auth',
  templateUrl: './sidebar-auth.component.html',
  styleUrls: ['./sidebar-auth.component.css']
})
export class SidebarAuthComponent implements OnInit, OnDestroy {
  user: User | null = null;
  isLoading = false;
  showAuthModal = false;

  private destroy$ = new Subject<void>();

  constructor(
    private authService: FirebaseAuthService
  ) {}

  ngOnInit(): void {
    this.authService.user$
      .pipe(takeUntil(this.destroy$))
      .subscribe(user => {
        this.user = user;
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  async onAuthClick(): Promise<void> {
    if (this.user) {
      this.showUserMenu();
    } else {
      this.showAuthModal = true;
    }
  }

  showUserMenu(): void {
    // You could implement a user menu here or trigger a modal
    console.log('Show user menu');
  }

  closeAuthModal(): void {
    this.showAuthModal = false;
  }

  async signOut(): Promise<void> {
    if (this.isLoading) return;

    this.isLoading = true;
    try {
      await this.authService.signOut();
    } catch (error: any) {
      console.error('Sign out error:', error);
    } finally {
      this.isLoading = false;
    }
  }

  get isAuthenticated(): boolean {
    return !!this.user;
  }

  get userInitials(): string {
    if (!this.user) return '';
    
    if (this.user.displayName) {
      return this.user.displayName
        .split(' ')
        .map(name => name.charAt(0))
        .slice(0, 2)
        .join('')
        .toUpperCase();
    }
    
    return this.user.email.charAt(0).toUpperCase();
  }

  get tooltipText(): string {
    if (this.isAuthenticated) {
      return `${this.user?.displayName || 'User'} - Click for menu`;
    }
    return 'Sign in to your account';
  }
}