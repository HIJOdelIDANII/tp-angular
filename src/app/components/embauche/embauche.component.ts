import { Component, inject } from '@angular/core';
import { EmbaucheService } from '../../services/embauche.service';

@Component({
  selector: 'app-embauche',
  imports: [],
  templateUrl: './embauche.component.html',
  styleUrl: './embauche.component.css',
})
export class EmbaucheComponent {
  private embaucheService = inject(EmbaucheService);

  embauches = this.embaucheService.getEmbauches();
}
