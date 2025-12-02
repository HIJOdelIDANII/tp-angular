import { Injectable, signal } from '@angular/core';
import { Cv } from './cv.service';

@Injectable({
  providedIn: 'root',
})
export class EmbaucheService {
  private embauches = signal<Cv[]>([]);

  getEmbauches() {
    return this.embauches.asReadonly();
  }

  embaucher(cv: Cv): boolean {
    if (this.embauches().find((e) => e.id === cv.id)) {
      return false;
    }
    this.embauches.update((embauches) => [...embauches, cv]);
    return true;
  }
}
