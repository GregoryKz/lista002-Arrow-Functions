const carrinho =
  [50,100,150];

const total =
  carrinho.reduce(
    (soma,item) => soma + item,
    0
  );

console.log(total);