// Molde de um hábito. Todas as partes do app (service, telas e componente)
// usam esse mesmo formato para falar de um hábito.
export interface Habito {
  id: number;  // número único, serve para achar o hábito certo ao concluir ou remover
  nome: string;   // texto que aparece na lista
  concluido: boolean;  // true quando a pessoa já fez o hábito, false quando ainda não
  impacto: number; // kg de CO₂ evitados por vez
}