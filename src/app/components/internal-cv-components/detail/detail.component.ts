import { Component, input, inject } from '@angular/core';
import { Cv } from '../../../services/cv.service';
import { EmbaucheService } from '../../../services/embauche.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-detail',
  imports: [],
  templateUrl: './detail.component.html',
  styleUrl: './detail.component.css',
})
export class DetailComponent {
  private embaucheService = inject(EmbaucheService);
  private toastr = inject(ToastrService);

  cv = input<Cv | null>(null);

  onEmbaucher(): void {
    const currentCv = this.cv();
    if (currentCv) {
      const success = this.embaucheService.embaucher(currentCv);
      if (success) {
        this.toastr.success(
          `${currentCv.firstname} ${currentCv.name} a été embauché(e) avec succès!`,
          'Embauche réussie'
        );
      } else {
        this.toastr.warning(
          `${currentCv.firstname} ${currentCv.name} est déjà dans la liste des embauchés!`,
          'Déjà embauché(e)'
        );
      }
    }
  }
}
