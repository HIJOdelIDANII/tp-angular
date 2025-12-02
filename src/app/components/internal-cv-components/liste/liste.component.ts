import { Component, input, Output, EventEmitter } from '@angular/core';
import { Cv } from '../../../services/cv.service';
import { ItemComponent } from '../item/item.component';

@Component({
  selector: 'app-liste',
  imports: [ItemComponent],
  templateUrl: './liste.component.html',
  styleUrl: './liste.component.css',
})
export class ListeComponent {
  cvs = input<Cv[]>([]);
  @Output() cvSelected = new EventEmitter<Cv>();

  onSelectCv(cv: Cv): void {
    this.cvSelected.emit(cv);
  }
}
