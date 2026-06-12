const datas =
  ["10/05/2026","01/01/2025"];

const formatadas =
  datas.map(data => {

    const [dia,mes,ano] =
      data.split("/");

    return {
      dia,
      mes,
      ano
    };

  });

console.log(formatadas);