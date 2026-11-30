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

/*
  RESUMO DO ARQUIVO
  Componente que mostra um hábito da lista.
  input(): recebe o hábito do pai (required, porque sem ele não faz sentido).
  output(): avisa o pai quando a pessoa clica em concluir ou remover, enviando o id.
  O componente não altera a lista: ele só mostra e avisa, e quem muda os dados é o pai.
*/