const alunos = [
  {nome:"Ana",nota:8},
  {nome:"Carlos",nota:5},
  {nome:"Maria",nota:9}
];

const aprovados =
  alunos
    .filter(a => a.nota >= 7)
    .map(a => a.nome);

console.log(aprovados);