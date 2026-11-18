import { Component, computed, inject } from '@angular/core';
import { HabitosService } from '../habitos';
@Component({
 selector: 'app-estatisticas',
 templateUrl: './estatisticas.html',
})
export class Estatisticas {
 private servico = inject(HabitosService);
 total = computed(() => this.servico.habitos().length);
 concluidos = computed(() =>
 this.servico.habitos().filter(h => h.concluido).length
 );
 co2Evitado = computed(() =>
 this.servico.habitos()
 .filter(h => h.concluido)
 .reduce((soma, h) => soma + h.impacto, 0)
 );
 porcentagem = computed(() =>
 this.total() ? Math.round((this.concluidos() / this.total()) * 100) : 0
 );
}