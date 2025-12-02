import { Component, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-ttc',
  imports: [FormsModule, DecimalPipe],
  templateUrl: './ttc.component.html',
  styleUrl: './ttc.component.css',
})
export class TtcComponent {
  quantity = signal(1);
  priceHT = signal(0);
  tva = signal(18);

  discount = computed(() => {
    const qty = this.quantity();
    if (qty >= 10 && qty <= 15) return 20;
    if (qty > 15) return 30;
    return 0;
  });

  totalHT = computed(() => {
    return this.quantity() * this.priceHT();
  });

  discountAmount = computed(() => {
    return (this.totalHT() * this.discount()) / 100;
  });

  totalAfterDiscount = computed(() => {
    return this.totalHT() - this.discountAmount();
  });

  tvaAmount = computed(() => {
    return (this.totalAfterDiscount() * this.tva()) / 100;
  });

  priceTTC = computed(() => {
    return this.totalAfterDiscount() + this.tvaAmount();
  });
}
