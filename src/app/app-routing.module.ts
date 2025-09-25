import { NgModule } from '@angular/core';
import { RouterModule, Routes, Route } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { WidgetPageComponent } from './widget-page/widget-page.component';
import { BibleReaderComponent } from './bible-reader/bible-reader.component';
import { OrthodoxComponent } from './orthodox/orthodox.component';
import { OrthodoxHomeComponent } from './orthodox/orthodox-home/orthodox-home.component';
import { OrthodoxScriptureComponent } from './orthodox/orthodox-scripture/orthodox-scripture.component';
import { OrthodoxSaintsComponent } from './orthodox/orthodox-saints/orthodox-saints.component';
import { OrthodoxCalendarComponent } from './orthodox/orthodox-calendar/orthodox-calendar.component';
import { OrthodoxPrayersComponent } from './orthodox/orthodox-prayers/orthodox-prayers.component';
import { ProfileComponent } from './profile/profile.component';
import { AuthComponent } from './shared/components/auth/auth.component';
import { AuthGuard } from './core/guards/auth.guard';
import { environment } from '../environments/environment';

const profileRoute: Route = environment.authGuardEnabled
  ? { path: 'profile', component: ProfileComponent, canActivate: [AuthGuard] }
  : { path: 'profile', component: ProfileComponent };

const routes: Routes = [
  { path: 'home', component: HomeComponent },
  { path: 'widget', component: WidgetPageComponent },
  { path: 'bible', component: BibleReaderComponent },
  { path: 'search', component: HomeComponent },
  { path: 'favorites', component: HomeComponent },
  { path: 'history', component: HomeComponent },
  profileRoute,
  { path: 'auth', component: AuthComponent },
  {
    path: 'orthodox',
    component: OrthodoxComponent,
    children: [
      { path: '', component: OrthodoxHomeComponent },
      { path: 'scripture', component: OrthodoxScriptureComponent },
      { path: 'saints', component: OrthodoxSaintsComponent },
      { path: 'calendar', component: OrthodoxCalendarComponent },
      { path: 'prayers', component: OrthodoxPrayersComponent }
    ]
  },
  { path: '', redirectTo: '/home', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
