import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';
import { catchError, of } from 'rxjs';

export interface Cv {
  id: number;
  name: string;
  firstname: string;
  age: number;
  cin: string;
  job: string;
  path: string;
}

const FAKE_CVS: Cv[] = [
  {
    id: 1,
    name: 'Doe',
    firstname: 'John',
    age: 30,
    cin: '12345678',
    job: 'Software Engineer',
    path: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=200&h=200&fit=crop',
  },
  {
    id: 2,
    name: 'Smith',
    firstname: 'Jane',
    age: 28,
    cin: '87654321',
    job: 'Product Manager',
    path: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
  },
  {
    id: 3,
    name: 'Johnson',
    firstname: 'Michael',
    age: 35,
    cin: '11223344',
    job: 'DevOps Engineer',
    path: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
  },
];

@Injectable({
  providedIn: 'root',
})
export class CvService {
  private http = inject(HttpClient);
  private toastr = inject(ToastrService);
  private apiUrl = 'https://apilb.tridevs.net/api/personnes';
  
  private cvs = signal<Cv[]>([]);

  constructor() {
    this.loadCvs();
  }

  private loadCvs(): void {
    this.http.get<Cv[]>(this.apiUrl)
      .pipe(
        catchError((error) => {
          console.error('Erreur lors de la récupération des CVs:', error);
          this.toastr.error(
            'Impossible de récupérer les données. Affichage des données de démonstration.',
            'Erreur API'
          );
          return of(FAKE_CVS);
        })
      )
      .subscribe((cvs) => {
        this.cvs.set(cvs);
      });
  }

  getCvs() {
    return this.cvs.asReadonly();
  }

  getCvById(id: number): Cv | undefined {
    return this.cvs().find((cv) => cv.id === id);
  }

  deleteCv(id: number): boolean {
    const index = this.cvs().findIndex((cv) => cv.id === id);
    if (index !== -1) {
      this.cvs.update((cvs) => cvs.filter((cv) => cv.id !== id));
      return true;
    }
    return false;
  }
}
