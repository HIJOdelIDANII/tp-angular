import { Routes } from '@angular/router';
import { ColorComponent } from './components/color/color.component';
import { BusinessCardComponent } from './components/business-card/business-card.component';
import { TtcComponent } from './components/ttc/ttc.component';
import { CvComponent } from './components/cv/cv.component';
import { CvDetailComponent } from './components/cv-detail/cv-detail.component';
import { LoginComponent } from './components/login/login.component';

export const routes: Routes = [
  { path: '', redirectTo: '/color', pathMatch: 'full' },
  { path: 'color', component: ColorComponent },
  { path: 'business-card', component: BusinessCardComponent },
  { path: 'ttc', component: TtcComponent },
  { path: 'cv', component: CvComponent },
  { path: 'cv/:id', component: CvDetailComponent },
  { path: 'login', component: LoginComponent },
];
