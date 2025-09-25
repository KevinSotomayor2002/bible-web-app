import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.verseflow.bible',
  appName: 'bible-web',
  webDir: 'dist/bible-web',
  bundledWebRuntime: false,
  plugins: {
    FirebaseAuthentication: {
      skipNativeAuth: false,
      providers: [
        "google.com",
        "apple.com", 
        "facebook.com",
        "twitter.com",
        "github.com",
        "microsoft.com"
      ]
    }
  }
};

export default config;
