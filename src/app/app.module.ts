import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { IonicModule } from '@ionic/angular';

// Core and Shared modules
import { CoreModule } from './core/core.module';
import { SharedModule } from './shared/shared.module';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { MainContentComponent } from './main-content/main-content.component';
import { WidgetPageComponent } from './widget-page/widget-page.component';
import { HomeComponent } from './home/home.component';
import { SidebarService } from './services/sidebar.service';
import { PwaService } from './services/pwa.service';
import { BibleReaderComponent } from './bible-reader/bible-reader.component';
import { OrthodoxComponent } from './orthodox/orthodox.component';
import { OrthodoxHomeComponent } from './orthodox/orthodox-home/orthodox-home.component';
import { OrthodoxScriptureComponent } from './orthodox/orthodox-scripture/orthodox-scripture.component';
import { OrthodoxSaintsComponent } from './orthodox/orthodox-saints/orthodox-saints.component';
import { OrthodoxCalendarComponent } from './orthodox/orthodox-calendar/orthodox-calendar.component';
import { OrthodoxPrayersComponent } from './orthodox/orthodox-prayers/orthodox-prayers.component';
import { ProfileComponent } from './profile/profile.component';

@NgModule({
  declarations: [
    AppComponent,
    SidebarComponent,
    MainContentComponent,
    WidgetPageComponent,
    HomeComponent,
    BibleReaderComponent,
    OrthodoxComponent,
    OrthodoxHomeComponent,
    OrthodoxScriptureComponent,
    OrthodoxSaintsComponent,
    OrthodoxCalendarComponent,
    OrthodoxPrayersComponent,
    ProfileComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    AppRoutingModule,
    DragDropModule,
    IonicModule.forRoot(),
    
    // Core module - import only once
    CoreModule,
    
    // Shared module for common components
    SharedModule
  ],
  providers: [
    SidebarService, 
    PwaService
    // Note: ThemeService is now provided by CoreModule
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
