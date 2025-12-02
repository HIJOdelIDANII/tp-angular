import { Component, input } from '@angular/core';
import { Cv } from '../../../services/cv.service';

@Component({
  selector: 'app-item',
  imports: [],
  templateUrl: './item.component.html',
  styleUrl: './item.component.css',
})
export class ItemComponent {
  cv = input.required<Cv>();
}
