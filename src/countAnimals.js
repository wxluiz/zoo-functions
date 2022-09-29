const data = require('../data/zoo_data');

function countAnimals(animal) {
  if (animal === undefined) {
    const obj = {};
    data.species.forEach((element) => {
      obj[element.name] = element.residents.length;
    });
    return obj;
  }
  const { species } = data;
  const filtraPorNome = species.find((element) => element.name === animal.specie);
  const filtraPorSex = filtraPorNome.residents.filter((element) => element.sex === animal.sex);
  if (animal.sex !== undefined) return filtraPorSex.length;
  if (animal.sex === undefined) return filtraPorNome.residents.length;
}

module.exports = countAnimals;
