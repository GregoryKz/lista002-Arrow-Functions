const multiplicador =
  x =>
  y =>
  x * y;

const dobro =
  multiplicador(2);

console.log(dobro(10));