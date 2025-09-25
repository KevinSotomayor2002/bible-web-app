import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { FirebaseAuthService, User } from '../../../core/services/firebase-auth.service';

interface AuthMode {
  LOGIN: 'login';
  REGISTER: 'register';
  FORGOT_PASSWORD: 'forgot-password';
}

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.css']
})
export class AuthComponent implements OnInit, OnDestroy {
  authForm: FormGroup;
  currentMode: keyof AuthMode = 'LOGIN';
  isLoading = false;
  errorMessage = '';
  successMessage = '';
  user: User | null = null;
  showPassword = false;

  private destroy$ = new Subject<void>();

  readonly AuthModes: AuthMode = {
    LOGIN: 'login',
    REGISTER: 'register',
    FORGOT_PASSWORD: 'forgot-password'
  };

  constructor(
    private fb: FormBuilder,
    private authService: FirebaseAuthService
  ) {
    this.authForm = this.createForm();
  }

  ngOnInit(): void {
    this.authService.user$
      .pipe(takeUntil(this.destroy$))
      .subscribe(user => {
        this.user = user;
      });

    this.updateFormValidators();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private createForm(): FormGroup {
    return this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      displayName: [''],
      confirmPassword: ['']
    });
  }

  private updateFormValidators(): void {
    const passwordControl = this.authForm.get('password');
    const displayNameControl = this.authForm.get('displayName');
    const confirmPasswordControl = this.authForm.get('confirmPassword');

    if (this.currentMode === 'REGISTER') {
      displayNameControl?.setValidators([Validators.required]);
      confirmPasswordControl?.setValidators([Validators.required]);
      passwordControl?.setValidators([Validators.required, Validators.minLength(6)]);
    } else if (this.currentMode === 'FORGOT_PASSWORD') {
      passwordControl?.clearValidators();
      displayNameControl?.clearValidators();
      confirmPasswordControl?.clearValidators();
    } else {
      displayNameControl?.clearValidators();
      confirmPasswordControl?.clearValidators();
      passwordControl?.setValidators([Validators.required]);
    }

    displayNameControl?.updateValueAndValidity();
    confirmPasswordControl?.updateValueAndValidity();
    passwordControl?.updateValueAndValidity();
  }

  setAuthMode(mode: keyof AuthMode): void {
    this.currentMode = mode;
    this.clearMessages();
    this.authForm.reset();
    this.updateFormValidators();
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  async onSubmit(): Promise<void> {
    if (this.authForm.invalid) {
      this.markFormGroupTouched();
      return;
    }

    this.isLoading = true;
    this.clearMessages();

    const { email, password, displayName, confirmPassword } = this.authForm.value;

    try {
      switch (this.currentMode) {
        case 'LOGIN':
          await this.authService.signIn(email, password);
          this.successMessage = 'Successfully signed in!';
          break;

        case 'REGISTER':
          if (password !== confirmPassword) {
            throw new Error('Passwords do not match.');
          }
          await this.authService.signUp(email, password, displayName);
          this.successMessage = 'Account created successfully! Please check your email for verification.';
          this.setAuthMode('LOGIN');
          break;

        case 'FORGOT_PASSWORD':
          await this.authService.resetPassword(email);
          this.successMessage = 'Password reset email sent! Please check your inbox.';
          this.setAuthMode('LOGIN');
          break;
      }
    } catch (error: any) {
      this.errorMessage = error.message;
    } finally {
      this.isLoading = false;
    }
  }

  async signInWithGoogle(): Promise<void> {
    await this.socialSignIn('Google', () => this.authService.signInWithGoogle());
  }

  async signInWithApple(): Promise<void> {
    await this.socialSignIn('Apple', () => this.authService.signInWithApple());
  }

  async signInWithFacebook(): Promise<void> {
    await this.socialSignIn('Facebook', () => this.authService.signInWithFacebook());
  }

  async signInWithTwitter(): Promise<void> {
    await this.socialSignIn('Twitter', () => this.authService.signInWithTwitter());
  }

  async signInWithGitHub(): Promise<void> {
    await this.socialSignIn('GitHub', () => this.authService.signInWithGitHub());
  }

  async signInWithMicrosoft(): Promise<void> {
    await this.socialSignIn('Microsoft', () => this.authService.signInWithMicrosoft());
  }

  private async socialSignIn(providerName: string, signInMethod: () => Promise<void>): Promise<void> {
    if (this.isLoading) return;

    this.isLoading = true;
    this.clearMessages();

    try {
      await signInMethod();
      this.successMessage = `Successfully signed in with ${providerName}!`;
    } catch (error: any) {
      this.errorMessage = error.message;
    } finally {
      this.isLoading = false;
    }
  }

  async signOut(): Promise<void> {
    if (this.isLoading) return;

    this.isLoading = true;
    try {
      await this.authService.signOut();
    } catch (error: any) {
      this.errorMessage = error.message;
    } finally {
      this.isLoading = false;
    }
  }

  async resendVerificationEmail(): Promise<void> {
    if (this.isLoading) return;

    this.isLoading = true;
    this.clearMessages();

    try {
      await this.authService.sendEmailVerification();
      this.successMessage = 'Verification email sent!';
    } catch (error: any) {
      this.errorMessage = error.message;
    } finally {
      this.isLoading = false;
    }
  }

  getFieldError(fieldName: string): string {
    const field = this.authForm.get(fieldName);
    if (field?.errors && field?.touched) {
      if (field.errors['required']) {
        return `${this.getFieldDisplayName(fieldName)} is required.`;
      }
      if (field.errors['email']) {
        return 'Please enter a valid email address.';
      }
      if (field.errors['minlength']) {
        return `${this.getFieldDisplayName(fieldName)} must be at least ${field.errors['minlength'].requiredLength} characters.`;
      }
    }
    return '';
  }

  private getFieldDisplayName(fieldName: string): string {
    const displayNames: { [key: string]: string } = {
      email: 'Email',
      password: 'Password',
      displayName: 'Display Name',
      confirmPassword: 'Confirm Password'
    };
    return displayNames[fieldName] || fieldName;
  }

  private markFormGroupTouched(): void {
    Object.keys(this.authForm.controls).forEach(key => {
      const control = this.authForm.get(key);
      control?.markAsTouched();
    });
  }

  private clearMessages(): void {
    this.errorMessage = '';
    this.successMessage = '';
  }

  get isLoginMode(): boolean {
    return this.currentMode === 'LOGIN';
  }

  get isRegisterMode(): boolean {
    return this.currentMode === 'REGISTER';
  }

  get isForgotPasswordMode(): boolean {
    return this.currentMode === 'FORGOT_PASSWORD';
  }

  get isAuthenticated(): boolean {
    return !!this.user;
  }
}