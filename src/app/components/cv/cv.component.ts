import { Component, inject, signal } from '@angular/core';
import { ListeComponent } from '../internal-cv-components/liste/liste.component';
import { DetailComponent } from '../internal-cv-components/detail/detail.component';
import { CvService, Cv } from '../../services/cv.service';
import { EmbaucheComponent } from '../embauche/embauche.component';

@Component({
  selector: 'app-cv',
  imports: [ListeComponent, DetailComponent, EmbaucheComponent],
  templateUrl: './cv.component.html',
  styleUrl: './cv.component.css',
})
export class CvComponent {
  private cvService = inject(CvService);

  cvs = this.cvService.getCvs();
  selectedCv = signal<Cv | null>(null);

  onCvSelected(cv: Cv): void {
    this.selectedCv.set(cv);
  }
}
