import { Component, input, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Cv } from '../../../services/cv.service';

@Component({
  selector: 'app-item',
  imports: [],
  templateUrl: './item.component.html',
  styleUrl: './item.component.css',
})
export class ItemComponent {
  private router = inject(Router);

  cv = input.required<Cv>();

  onViewDetails(event: Event): void {
    event.stopPropagation();
    this.router.navigate(['/cv', this.cv().id]);
  }
}
