import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ColorComponent } from './components/color/color.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ColorComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'learn-ng';
}
