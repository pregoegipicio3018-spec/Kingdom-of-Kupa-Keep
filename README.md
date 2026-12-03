# [Nome da aplicação]

Aplicação web em Angular para ajudar as pessoas a organizar hábitos sustentáveis do dia a dia.

**Dupla:** Rafael Fernandes e [nome completo do João]
**Disciplina:** [nome da disciplina] | **Atividade:** OAT, Aplicação Web de Sustentabilidade

## O problema

Pequenos hábitos do dia a dia, como gastar muita água, deixar luzes acesas ou não separar o lixo, parecem pouco, mas somados causam um grande impacto no meio ambiente. O app ajuda a lembrar e organizar esses hábitos.

## O que o app faz

- Mostra uma lista de hábitos sustentáveis, com 8 já cadastrados.
- Permite adicionar novos hábitos, marcar como concluídos e remover.
- Tem uma tela de **Estatísticas**, com hábitos concluídos, barra de progresso e uma estimativa de CO2 evitado.
- Guarda os dados no navegador (`localStorage`), então a lista continua igual depois de recarregar ou fechar a página.

## Tecnologias

- Angular
- TypeScript
- Tailwind CSS
- `localStorage` para a persistência dos dados

## Como executar

É preciso ter o [Node.js](https://nodejs.org) (versão LTS) e o Angular CLI instalados:

```
npm install -g @angular/cli
```

Depois:

```
git clone https://github.com/pregoegipicio3018-spec/Kingdom-of-Kupa-Keep.git
cd Kingdom-of-Kupa-Keep
npm install
ng serve
```

Abra http://localhost:4200 no navegador.

## Estrutura principal

| Arquivo | Para que serve |
|---|---|
| `src/app/habito.ts` | Molde de um hábito (id, nome, concluído, impacto) |
| `src/app/habitos.ts` | Service: guarda a lista, salva e carrega os dados |
| `src/app/home/` | Tela principal, com o formulário e a lista |
| `src/app/item-habito/` | Componente de um hábito (`input()` e `output()`) |
| `src/app/estatisticas/` | Segunda tela, com o impacto dos hábitos |
| `src/app/app.routes.ts` | Rotas entre as duas telas |
