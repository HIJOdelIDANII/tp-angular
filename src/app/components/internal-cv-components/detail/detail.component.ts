import { Component, input, inject } from '@angular/core';
import { Cv } from '../../../services/cv.service';
import { EmbaucheService } from '../../../services/embauche.service';

@Component({
  selector: 'app-detail',
  imports: [],
  templateUrl: './detail.component.html',
  styleUrl: './detail.component.css',
})
export class DetailComponent {
  private embaucheService = inject(EmbaucheService);

  cv = input<Cv | null>(null);

  onEmbaucher(): void {
    const currentCv = this.cv();
    if (currentCv) {
      const success = this.embaucheService.embaucher(currentCv);
      if (!success) {
        alert('Cette personne est déjà embauchée!');
      }
    }
  }
}
