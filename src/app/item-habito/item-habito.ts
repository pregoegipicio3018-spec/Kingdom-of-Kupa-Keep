import { Component, input, output } from '@angular/core';
import { Habito } from '../habito';
@Component({
 selector: 'app-item-habito',
 templateUrl: './item-habito.html',
})
export class ItemHabito {
 habito = input.required<Habito>();
 concluir = output<number>();
 remover = output<number>();
}
