package com.example.bibleweb;

import android.app.Application;
import com.google.firebase.FirebaseApp;
import com.getcapacitor.FirebaseInitializer;

public class MainApplication extends Application {
    @Override
    public void onCreate() {
        super.onCreate();
        
        // Initialize Firebase
        FirebaseApp.initializeApp(this);
        
        // Initialize Capacitor Firebase plugins
        FirebaseInitializer.initialize(this);
    }
}