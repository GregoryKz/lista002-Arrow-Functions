const executarOperacao =
  (a,b,operacao) =>
  operacao(a,b);

const resultado =
  executarOperacao(
    10,
    5,
    (x,y) => x + y
  );

console.log(resultado);