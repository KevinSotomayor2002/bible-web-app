// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,
  apiBaseUrl: 'http://192.168.1.149:8001/api',
  appVersion: '1.0.0',
  enableLogging: true,
  cacheTimeout: 300000, // 5 minutes
  retryAttempts: 2,
  requestTimeout: 30000, // 30 seconds
  authGuardEnabled: false,
  firebase: {
    apiKey: "AIzaSyC_z5ycgX32kLQrstRMeM2EaLcI9oHnIsc",
    authDomain: "verseflow-465d7.firebaseapp.com",
    projectId: "verseflow-465d7",
    storageBucket: "verseflow-465d7.firebasestorage.app",
    messagingSenderId: "688118781300",
    appId: "1:688118781300:ios:c8be3de1faf086c21c0821"
  }
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.
