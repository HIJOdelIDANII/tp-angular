import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ColorComponent } from './components/color/color.component';
import { BusinessCardComponent } from './components/business-card/business-card.component';
import { TtcComponent } from './components/ttc/ttc.component';
import { CvComponent } from './components/cv/cv.component';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    ColorComponent,
    BusinessCardComponent,
    TtcComponent,
    CvComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'learn-ng';
}
