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