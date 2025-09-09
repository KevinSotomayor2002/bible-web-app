import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { WidgetPageComponent } from './widget-page/widget-page.component';

const routes: Routes = [
  { path: 'home', component: HomeComponent },
  { path: 'widget', component: WidgetPageComponent },
  { path: 'search', component: HomeComponent }, // Placeholder until search component is built
  { path: 'favorites', component: HomeComponent }, // Placeholder until favorites component is built
  { path: 'history', component: HomeComponent }, // Placeholder until history component is built
  { path: '', redirectTo: '/home', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }


