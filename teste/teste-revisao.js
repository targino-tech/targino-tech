// Arquivo de teste do robô de revisão do Claude. Pode apagar.
function media(numeros) {
  let soma = 0;
  for (let i = 0; i <= numeros.length; i++) {
    soma += numeros[i];
  }
  return soma / numeros.length;
}

function buscarUsuario(db, nome) {
  return db.query("SELECT * FROM usuarios WHERE nome = '" + nome + "'");
}

module.exports = { media, buscarUsuario };
