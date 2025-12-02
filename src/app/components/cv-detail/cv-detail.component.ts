import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CvService, Cv } from '../../services/cv.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-cv-detail',
  imports: [],
  templateUrl: './cv-detail.component.html',
  styleUrl: './cv-detail.component.css',
})
export class CvDetailComponent implements OnInit {
  private cvService = inject(CvService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private toastr = inject(ToastrService);

  cv = signal<Cv | undefined>(undefined);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    const foundCv = this.cvService.getCvById(id);
    if (foundCv) {
      this.cv.set(foundCv);
    } else {
      this.toastr.error('CV non trouvé', 'Erreur');
      this.router.navigate(['/cv']);
    }
  }

  onDelete(): void {
    const currentCv = this.cv();
    if (currentCv) {
      const success = this.cvService.deleteCv(currentCv.id);
      if (success) {
        this.toastr.success(
          `CV de ${currentCv.firstname} ${currentCv.name} supprimé`,
          'Suppression réussie'
        );
        this.router.navigate(['/cv']);
      } else {
        this.toastr.error('Impossible de supprimer ce CV', 'Erreur');
      }
    }
  }

  onBack(): void {
    this.router.navigate(['/cv']);
  }
}
