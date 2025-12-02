import { Routes } from '@angular/router';
import { ColorComponent } from './components/color/color.component';
import { BusinessCardComponent } from './components/business-card/business-card.component';
import { TtcComponent } from './components/ttc/ttc.component';
import { CvComponent } from './components/cv/cv.component';

export const routes: Routes = [
  { path: '', redirectTo: '/color', pathMatch: 'full' },
  { path: 'color', component: ColorComponent },
  { path: 'business-card', component: BusinessCardComponent },
  { path: 'ttc', component: TtcComponent },
  { path: 'cv', component: CvComponent },
];
