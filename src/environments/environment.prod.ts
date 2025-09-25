export const environment = {
  production: true,
  apiBaseUrl: 'http://localhost:8001/api',
  appVersion: '1.0.0',
  enableLogging: false,
  cacheTimeout: 300000, // 5 minutes
  retryAttempts: 2,
  requestTimeout: 30000, // 30 seconds
  authGuardEnabled: true,
  firebase: {
    apiKey: "AIzaSyC_z5ycgX32kLQrstRMeM2EaLcI9oHnIsc",
    authDomain: "verseflow-465d7.firebaseapp.com",
    projectId: "verseflow-465d7",
    storageBucket: "verseflow-465d7.firebasestorage.app",
    messagingSenderId: "688118781300",
    appId: "1:688118781300:ios:c8be3de1faf086c21c0821"
  }
};
