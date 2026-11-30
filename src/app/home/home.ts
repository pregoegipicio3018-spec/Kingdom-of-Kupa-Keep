import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HabitosService } from '../habitos';

@Component({
  selector: 'app-home',
  imports: [FormsModule],
  templateUrl: './home.html',
})
export class Home {
  private servico = inject(HabitosService);

  habitos = this.servico.habitos;
  novoNome = '';

  adicionar() {
    if (!this.novoNome.trim()) {
      return;
    }

    this.servico.adicionar(this.novoNome.trim());
    this.novoNome = '';
  }

  concluir(id: number) {
    this.servico.alternar(id);
  }

  remover(id: number) {
    this.servico.remover(id);
  }
}

/*
  RESUMO DO ARQUIVO
  Lógica da tela principal. Pega o service com inject() e só lê a lista de hábitos;
  quem altera os dados é o service.
  FormsModule é necessário para o [(ngModel)] do campo de texto, e ItemHabito é o
  componente que desenha cada hábito.
  novoNome guarda o que a pessoa digita. O adicionar() ignora texto vazio (trim),
  manda o nome para o service e limpa o campo.
  concluir() e remover() só repassam o pedido para o service.
*/