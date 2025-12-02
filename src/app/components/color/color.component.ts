import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-color',
  templateUrl: './color.component.html',
  styleUrls: ['./color.component.css'],
})
export class ColorComponent {
  defaultColor = '#FFFFFF';
  color = signal(this.defaultColor);
  invalidLength = signal(false);

  resetColor(): void {
    this.color.set(this.defaultColor);
  }

  updateColor(inputColor: string) {
    const raw = (inputColor || '').trim();
    const startsWithHash = raw.startsWith('#');
    const noHash = startsWithHash ? raw.slice(1) : raw;

    if (noHash.length === 0) {
      this.invalidLength.set(false);
      return;
    }

    if (startsWithHash) {
      if ([3, 6].includes(noHash.length)) {
        this.invalidLength.set(false);
        this.color.set(raw);
      } else {
        this.invalidLength.set(true);
      }
    } else {
      this.invalidLength.set(false);
      this.color.set(raw);
    }
  }
}
