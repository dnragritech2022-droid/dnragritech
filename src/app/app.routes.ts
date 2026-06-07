import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { MicronutrientsComponent } from './pages/micronutrients/micronutrients.component';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'micronutrients', component: MicronutrientsComponent },
    // Add more routes here as needed
];
