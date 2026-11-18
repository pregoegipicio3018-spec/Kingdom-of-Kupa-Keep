import { Injectable, signal } from '@angular/core';
import { Habito } from './habito';

@Injectable({
  providedIn: 'root',
})
export class HabitosService {
  private chave = 'habitos-sustentaveis';

  habitos = signal<Habito[]>(this.carregar());

  private carregar(): Habito[] {
    const salvo = localStorage.getItem(this.chave);

    if (salvo) {
      return JSON.parse(salvo);
    }

    return [
      {
        id: 1,
        nome: 'Tomar banho de até 5 minutos',
        concluido: false,
        impacto: 0.5,
      },
      {
        id: 2,
        nome: 'Usar garrafa reutilizável',
        concluido: false,
        impacto: 0.1,
      },
      {
        id: 3,
        nome: 'Separar lixo reciclável',
        concluido: false,
        impacto: 0.8,
      },
      {
        id: 4,
        nome: 'Apagar as luzes ao sair do cômodo',
        concluido: false,
        impacto: 0.3,
      },
      {
        id: 5,
        nome: 'Levar sacola própria ao mercado',
        concluido: false,
        impacto: 0.2,
      },
      {
        id: 6,
        nome: 'Ir a pé ou de bicicleta',
        concluido: false,
        impacto: 2.0,
      },
      {
        id: 7,
        nome: 'Desligar aparelhos da tomada',
        concluido: false,
        impacto: 0.4,
      },
      {
        id: 8,
        nome: 'Evitar desperdício de comida',
        concluido: false,
        impacto: 1.0,
      },
    ];
  }

  private salvar() {
    localStorage.setItem(
      this.chave,
      JSON.stringify(this.habitos())
    );
  }

  adicionar(nome: string, impacto = 0.5) {
    const novo: Habito = {
      id: Date.now(),
      nome,
      concluido: false,
      impacto,
    };

    this.habitos.update(lista => [...lista, novo]);
    this.salvar();
  }

  alternar(id: number) {
    this.habitos.update(lista =>
      lista.map(h =>
        h.id === id
          ? { ...h, concluido: !h.concluido }
          : h
      )
    );

    this.salvar();
  }

  remover(id: number) {
    this.habitos.update(lista =>
      lista.filter(h => h.id !== id)
    );

    this.salvar();
  }
}