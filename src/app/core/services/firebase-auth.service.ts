import { Injectable } from '@angular/core';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { Router } from '@angular/router';
import { Observable, BehaviorSubject, of } from 'rxjs';
import { switchMap, map } from 'rxjs/operators';
import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';

export interface User {
  uid: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  emailVerified: boolean;
  createdAt?: Date;
  lastLoginAt?: Date;
  updatedAt?: Date;
  bio?: string;
  location?: string;
  favoriteVerse?: string;
  readingGoalMinutes?: number;
  readingStreak?: number;
  lastReadingAt?: Date;
  remindersEnabled?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class FirebaseAuthService {
  user$: Observable<User | null>;
  private currentUserSubject = new BehaviorSubject<User | null>(null);

  constructor(
    private afAuth: AngularFireAuth,
    private afs: AngularFirestore,
    private router: Router
  ) {
    this.user$ = this.afAuth.authState.pipe(
      switchMap(user => {
        if (!user) {
          this.currentUserSubject.next(null);
          return of(null);
        }

        const doc$ = this.afs.doc<User>(`users/${user.uid}`).valueChanges();

        return doc$.pipe(
          map(profile => {
            const createdAt = this.coerceDate(profile?.createdAt) ?? this.coerceDate(user.metadata?.creationTime) ?? new Date();
            const lastLoginAt = this.coerceDate(profile?.lastLoginAt) ?? this.coerceDate(user.metadata?.lastSignInTime) ?? new Date();
            const updatedAt = this.coerceDate(profile?.updatedAt);

            const userData: User = {
              uid: user.uid,
              email: user.email!,
              displayName: profile?.displayName ?? user.displayName ?? '',
              photoURL: profile?.photoURL ?? user.photoURL ?? '',
              emailVerified: user.emailVerified,
              createdAt,
              lastLoginAt,
              updatedAt,
              bio: profile?.bio ?? '',
              location: profile?.location ?? '',
              favoriteVerse: profile?.favoriteVerse ?? '',
              readingGoalMinutes: profile?.readingGoalMinutes ?? 15,
              readingStreak: profile?.readingStreak ?? 0,
              lastReadingAt: this.coerceDate(profile?.lastReadingAt),
              remindersEnabled: profile?.remindersEnabled ?? false
            };

            this.currentUserSubject.next(userData);
            return userData;
          })
        );
      })
    );
  }

  async signUp(email: string, password: string, displayName?: string): Promise<void> {
    try {
      const credential = await this.afAuth.createUserWithEmailAndPassword(email, password);
      
      if (credential.user) {
        if (displayName) {
          await credential.user.updateProfile({ displayName });
        }
        
        await this.updateUserData(credential.user);
        await this.sendEmailVerification();
      }
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async signIn(email: string, password: string): Promise<void> {
    try {
      const credential = await this.afAuth.signInWithEmailAndPassword(email, password);
      if (credential.user) {
        await this.updateUserData(credential.user);
      }
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async signInWithGoogle(): Promise<void> {
    try {
      const provider = new firebase.auth.GoogleAuthProvider();
      provider.addScope('email');
      provider.addScope('profile');
      const credential = await this.afAuth.signInWithPopup(provider);
      if (credential.user) {
        await this.updateUserData(credential.user);
      }
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async signInWithApple(): Promise<void> {
    try {
      const provider = new firebase.auth.OAuthProvider('apple.com');
      provider.addScope('email');
      provider.addScope('name');
      const credential = await this.afAuth.signInWithPopup(provider);
      if (credential.user) {
        await this.updateUserData(credential.user);
      }
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async signInWithFacebook(): Promise<void> {
    try {
      const provider = new firebase.auth.FacebookAuthProvider();
      provider.addScope('email');
      const credential = await this.afAuth.signInWithPopup(provider);
      if (credential.user) {
        await this.updateUserData(credential.user);
      }
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async signInWithTwitter(): Promise<void> {
    try {
      const provider = new firebase.auth.TwitterAuthProvider();
      const credential = await this.afAuth.signInWithPopup(provider);
      if (credential.user) {
        await this.updateUserData(credential.user);
      }
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async signInWithGitHub(): Promise<void> {
    try {
      const provider = new firebase.auth.GithubAuthProvider();
      provider.addScope('user:email');
      const credential = await this.afAuth.signInWithPopup(provider);
      if (credential.user) {
        await this.updateUserData(credential.user);
      }
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async signInWithMicrosoft(): Promise<void> {
    try {
      const provider = new firebase.auth.OAuthProvider('microsoft.com');
      provider.addScope('email');
      provider.addScope('profile');
      const credential = await this.afAuth.signInWithPopup(provider);
      if (credential.user) {
        await this.updateUserData(credential.user);
      }
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async signOut(): Promise<void> {
    try {
      await this.afAuth.signOut();
      this.currentUserSubject.next(null);
      this.router.navigate(['/']);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async sendEmailVerification(): Promise<void> {
    const user = await this.afAuth.currentUser;
    if (user) {
      await user.sendEmailVerification();
    }
  }

  async resetPassword(email: string): Promise<void> {
    try {
      await this.afAuth.sendPasswordResetEmail(email);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async updateProfile(displayName?: string, photoURL?: string): Promise<void> {
    const user = await this.afAuth.currentUser;
    if (user) {
      await user.updateProfile({ displayName, photoURL });
      await this.updateUserData(user);
    }
  }

  async updatePassword(newPassword: string): Promise<void> {
    const user = await this.afAuth.currentUser;
    if (user) {
      await user.updatePassword(newPassword);
    }
  }

  async deleteAccount(): Promise<void> {
    const user = await this.afAuth.currentUser;
    if (user) {
      await this.afs.doc(`users/${user.uid}`).delete();
      await user.delete();
      this.currentUserSubject.next(null);
      this.router.navigate(['/']);
    }
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  isAuthenticated(): Observable<boolean> {
    return this.user$.pipe(map(user => !!user));
  }

  isEmailVerified(): Observable<boolean> {
    return this.user$.pipe(map(user => user?.emailVerified || false));
  }

  private async updateUserData(user: firebase.User): Promise<void> {
    const userRef = this.afs.doc(`users/${user.uid}`);
    const doc = await userRef.get().toPromise();
    const existing = doc.data() as User | undefined;

    const userData: Partial<User> = {
      uid: user.uid,
      email: user.email!,
      displayName: user.displayName || existing?.displayName || '',
      photoURL: user.photoURL || existing?.photoURL || '',
      emailVerified: user.emailVerified,
      lastLoginAt: firebase.firestore.FieldValue.serverTimestamp() as any
    };

    if (!existing?.createdAt) {
      userData.createdAt = firebase.firestore.FieldValue.serverTimestamp() as any;
    }

    return userRef.set(userData, { merge: true });
  }

  async updateProfileDetails(details: Partial<User>): Promise<void> {
    const user = await this.afAuth.currentUser;
    if (!user) {
      throw new Error('You must be signed in to update your profile.');
    }

    const payload: Record<string, unknown> = { ...details };

    if (details.displayName !== undefined && details.displayName !== user.displayName) {
      await user.updateProfile({ displayName: details.displayName, photoURL: user.photoURL ?? undefined });
    }

    payload.updatedAt = firebase.firestore.FieldValue.serverTimestamp();

    await this.afs.doc(`users/${user.uid}`).set(payload, { merge: true });
  }

  async updateProfilePhoto(file: File | null): Promise<string | null> {
    const user = await this.afAuth.currentUser;
    if (!user) {
      throw new Error('You must be signed in to update your photo.');
    }

    let photoURL: string | null = null;

    if (file) {
      photoURL = await this.readFileAsDataUrl(file);
    }

    await user.updateProfile({ photoURL: photoURL ?? undefined, displayName: user.displayName ?? undefined });

    await this.afs.doc(`users/${user.uid}`).set(
      {
        photoURL: photoURL ?? '',
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      },
      { merge: true }
    );

    return photoURL;
  }

  private coerceDate(input: any): Date | undefined {
    if (!input) {
      return undefined;
    }

    if (input instanceof Date) {
      return input;
    }

    if (typeof input === 'string') {
      const parsed = new Date(input);
      return isNaN(parsed.getTime()) ? undefined : parsed;
    }

    if ((input as any)?.toDate) {
      try {
        return (input as firebase.firestore.Timestamp).toDate();
      } catch {
        return undefined;
      }
    }

    return undefined;
  }

  private readFileAsDataUrl(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = () => reject(new Error('Unable to read file'));
      reader.readAsDataURL(file);
    });
  }

  private handleError(error: any): Error {
    let message = 'An unknown error occurred';
    
    switch (error.code) {
      // Email/Password errors
      case 'auth/user-not-found':
        message = 'No user found with this email address.';
        break;
      case 'auth/wrong-password':
        message = 'Incorrect password.';
        break;
      case 'auth/email-already-in-use':
        message = 'An account with this email already exists.';
        break;
      case 'auth/weak-password':
        message = 'Password should be at least 6 characters long.';
        break;
      case 'auth/invalid-email':
        message = 'Please enter a valid email address.';
        break;
      case 'auth/user-disabled':
        message = 'This account has been disabled.';
        break;
      case 'auth/too-many-requests':
        message = 'Too many failed attempts. Please try again later.';
        break;
      case 'auth/network-request-failed':
        message = 'Network error. Please check your connection.';
        break;
        
      // Social auth errors
      case 'auth/popup-blocked':
        message = 'Sign-in popup was blocked. Please allow popups and try again.';
        break;
      case 'auth/popup-closed-by-user':
        message = 'Sign-in was cancelled. Please try again.';
        break;
      case 'auth/account-exists-with-different-credential':
        message = 'An account already exists with the same email but different sign-in method.';
        break;
      case 'auth/auth-domain-config-required':
        message = 'Authentication domain configuration required.';
        break;
      case 'auth/cancelled-popup-request':
        message = 'Sign-in request was cancelled.';
        break;
      case 'auth/operation-not-allowed':
        message = 'This sign-in method is not enabled. Please contact support.';
        break;
      case 'auth/unauthorized-domain':
        message = 'This domain is not authorized for authentication.';
        break;
        
      // Provider-specific errors
      case 'auth/invalid-oauth-provider':
        message = 'Invalid OAuth provider configuration.';
        break;
      case 'auth/invalid-oauth-client-id':
        message = 'Invalid OAuth client ID.';
        break;
        
      default:
        message = error.message || 'Authentication failed.';
    }
    
    return new Error(message);
  }
}
