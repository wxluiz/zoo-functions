const data = require('../data/zoo_data');

function getOldestFromFirstSpecies(id) {
  const pessoaColab = data.employees.find((element) => element.id === id);
  const primeiraEspecie = pessoaColab.responsibleFor[0];
  const especie = data.species.find((element) => element.id === primeiraEspecie);
  const maisVelho = especie.residents.reduce((acc, curr) => (acc.age > curr.age ? acc : curr));
  return Object.values(maisVelho);
}

module.exports = getOldestFromFirstSpecies;
