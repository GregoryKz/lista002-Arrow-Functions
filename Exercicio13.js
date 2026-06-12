const usuarios = [
  {id:1,nome:"Ana"},
  {id:2,nome:"Carlos"},
  {id:3,nome:"Gregory"}
];

const usuario =
  usuarios.find(u => u.id === 3);

console.log(usuario);