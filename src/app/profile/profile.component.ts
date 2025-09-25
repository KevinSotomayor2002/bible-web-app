import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Subject, of } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { FirebaseAuthService, User } from '../core/services/firebase-auth.service';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProfileComponent implements OnInit, OnDestroy {
  readonly isAuthOptional = !environment.authGuardEnabled;

  profileForm: FormGroup;
  user: User | null = null;
  isSaving = false;
  isUploading = false;
  feedback: { type: 'success' | 'error'; message: string } | null = null;
  isMockProfile = false;

  private destroy$ = new Subject<void>();
  private mockUser: User | null = null;

  constructor(
    private fb: FormBuilder,
    private authService: FirebaseAuthService,
    private cdr: ChangeDetectorRef
  ) {
    this.profileForm = this.fb.group({
      displayName: ['', [Validators.required, Validators.maxLength(48)]],
      bio: ['', [Validators.maxLength(260)]],
      location: ['', [Validators.maxLength(64)]],
      favoriteVerse: ['', [Validators.maxLength(120)]],
      readingGoalMinutes: [15, [Validators.min(1), Validators.max(240)]]
    });
  }

  ngOnInit(): void {
    this.authService.user$
      .pipe(takeUntil(this.destroy$))
      .subscribe(user => {
        if (user) {
          this.user = user;
          this.isMockProfile = false;
          this.profileForm.enable({ emitEvent: false });
          this.profileForm.patchValue({
            displayName: user.displayName ?? '',
            bio: user.bio ?? '',
            location: user.location ?? '',
            favoriteVerse: user.favoriteVerse ?? '',
            readingGoalMinutes: user.readingGoalMinutes ?? 15
          }, { emitEvent: false });
        } else if (this.isAuthOptional) {
          const mock = this.getMockUser();
          this.user = mock;
          this.isMockProfile = true;
          this.profileForm.patchValue({
            displayName: mock.displayName ?? '',
            bio: mock.bio ?? '',
            location: mock.location ?? '',
            favoriteVerse: mock.favoriteVerse ?? '',
            readingGoalMinutes: mock.readingGoalMinutes ?? 15
          }, { emitEvent: false });
          this.profileForm.disable({ emitEvent: false });
        } else {
          this.user = null;
          this.profileForm.disable({ emitEvent: false });
        }
        this.cdr.markForCheck();
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  get avatar(): string {
    return this.user?.photoURL || '';
  }

  get joinedOn(): string {
    if (!this.user?.createdAt) {
      return '';
    }
    return new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric' }).format(this.user.createdAt);
  }

  async saveProfile(): Promise<void> {
    if (this.isMockProfile) {
      this.feedback = { type: 'success', message: 'Preview mode: changes are not persisted.' };
      this.cdr.markForCheck();
      return;
    }

    if (this.profileForm.invalid || !this.user) {
      return;
    }

    this.isSaving = true;
    this.feedback = null;
    this.cdr.markForCheck();

    try {
      const { displayName, bio, location, favoriteVerse, readingGoalMinutes } = this.profileForm.value;
      await this.authService.updateProfileDetails({
        displayName,
        bio,
        location,
        favoriteVerse,
        readingGoalMinutes: readingGoalMinutes ? Number(readingGoalMinutes) : undefined
      });
      this.feedback = { type: 'success', message: 'Profile updated successfully.' };
    } catch (error: any) {
      this.feedback = { type: 'error', message: error?.message || 'Unable to save profile.' };
    } finally {
      this.isSaving = false;
      this.cdr.markForCheck();
    }
  }

  onAvatarChange(event: Event): void {
    if (this.isMockProfile) {
      this.feedback = { type: 'success', message: 'Preview mode: avatar changes are disabled.' };
      this.cdr.markForCheck();
      return;
    }

    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) {
      return;
    }

    const isImage = file.type.startsWith('image/');
    if (!isImage) {
      this.feedback = { type: 'error', message: 'Please select a valid image file.' };
      this.cdr.markForCheck();
      return;
    }

    const maxFileSizeMb = 5;
    if (file.size > maxFileSizeMb * 1024 * 1024) {
      this.feedback = { type: 'error', message: 'Image too large. Please choose a file under 5 MB.' };
      this.cdr.markForCheck();
      return;
    }

    this.uploadAvatar(file);
  }

  async removeAvatar(): Promise<void> {
    if (this.isMockProfile) {
      this.feedback = { type: 'success', message: 'Preview mode: avatar removal skipped.' };
      this.cdr.markForCheck();
      return;
    }

    this.isUploading = true;
    this.feedback = null;
    this.cdr.markForCheck();

    try {
      await this.authService.updateProfilePhoto(null);
      this.feedback = { type: 'success', message: 'Profile photo removed.' };
    } catch (error: any) {
      this.feedback = { type: 'error', message: error?.message || 'Unable to remove photo.' };
    } finally {
      this.isUploading = false;
      this.cdr.markForCheck();
    }
  }

  async resendVerificationEmail(): Promise<void> {
    if (this.isMockProfile) {
      this.feedback = { type: 'success', message: 'Preview mode: verification email simulated.' };
      this.cdr.markForCheck();
      return;
    }

    this.isUploading = true;
    this.feedback = null;
    this.cdr.markForCheck();

    try {
      await this.authService.sendEmailVerification();
      this.feedback = { type: 'success', message: 'Verification email sent.' };
    } catch (error: any) {
      this.feedback = { type: 'error', message: error?.message || 'Unable to send verification.' };
    } finally {
      this.isUploading = false;
      this.cdr.markForCheck();
    }
  }

  triggerFileSelect(input: HTMLInputElement): void {
    if (this.isMockProfile) {
      this.feedback = { type: 'success', message: 'Preview mode: avatar changes are disabled.' };
      this.cdr.markForCheck();
      return;
    }
    input.click();
  }

  private async uploadAvatar(file: File): Promise<void> {
    if (this.isMockProfile) {
      this.feedback = { type: 'success', message: 'Preview mode: avatar update skipped.' };
      this.cdr.markForCheck();
      return;
    }

    this.isUploading = true;
    this.feedback = null;
    this.cdr.markForCheck();

    try {
      await this.authService.updateProfilePhoto(file);
      this.feedback = { type: 'success', message: 'Profile photo updated.' };
    } catch (error: any) {
      this.feedback = { type: 'error', message: error?.message || 'Unable to update photo.' };
    } finally {
      this.isUploading = false;
      this.cdr.markForCheck();
    }
  }

  private getMockUser(): User {
    if (this.mockUser) {
      return this.mockUser;
    }

    const now = new Date();
    this.mockUser = {
      uid: 'preview-user',
      email: 'you@example.com',
      displayName: 'Guest Reader',
      photoURL: '',
      emailVerified: true,
      createdAt: new Date('2022-01-05'),
      lastLoginAt: now,
      updatedAt: now,
      bio: 'Previewing the modern profile experience. Add your story, rhythms, and goals.',
      location: 'Jerusalem, Israel',
      favoriteVerse: 'Psalm 119:105',
      readingGoalMinutes: 20,
      readingStreak: 7,
      lastReadingAt: now,
      remindersEnabled: true
    };

    return this.mockUser;
  }
}
