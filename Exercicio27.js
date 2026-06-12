const categorias =
[
  "eletronicos",
  "casa",
  "eletronicos"
];

const resultado =
  categorias.reduce(
    (acc,item) => {

      acc[item] =
        (acc[item] || 0) + 1;

      return acc;

    },
    {}
  );

console.log(resultado);