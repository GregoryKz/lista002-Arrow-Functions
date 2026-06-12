const usuarios =
  ["User","Admin","Teste"];

const existe =
  usuarios.some(
    nome => nome === "Admin"
  );

console.log(existe);