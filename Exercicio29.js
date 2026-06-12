const alunos = [
{
  nome:"Ana",
  notas:[8,9,10]
},
{
  nome:"Carlos",
  notas:[5,6,7]
}
];

const medias =
  alunos.map(aluno => {

    const media =
      aluno.notas.reduce(
        (s,n)=>s+n,
        0
      ) / aluno.notas.length;

    return {
      nome: aluno.nome,
      media
    };

  });

console.log(medias);