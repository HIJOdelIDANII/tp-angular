import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-color',
  templateUrl: './color.component.html',
  styleUrls: ['./color.component.css'],
})
export class ColorComponent {
  defaultColor = '#FFFFFF';
  color = signal(this.defaultColor);

  private removeHash(str: string): string {
    if (!str) return str;
    return str.startsWith('#') ? str.slice(1) : str;
  }

  resetColor(): void {
    this.color.set(this.defaultColor);
  }

  updateColor(inputColor: string) {
    const inputColorNoHash = this.removeHash(inputColor || '').trim();
    if ([3, 6].includes(inputColorNoHash.length)) {
      this.color.set(inputColor.trim());
    } else {
      console.log('invalid color length');
    }
  }
}
