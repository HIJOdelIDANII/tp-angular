import { Injectable, signal } from '@angular/core';

export interface Cv {
  id: number;
  name: string;
  firstname: string;
  age: number;
  cin: string;
  job: string;
  path: string;
}

@Injectable({
  providedIn: 'root',
})
export class CvService {
  private cvs = signal<Cv[]>([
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
  ]);

  getCvs() {
    return this.cvs.asReadonly();
  }
}
