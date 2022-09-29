const data = require('../data/zoo_data');

function getAnimalsOlderThan(animal, age) {
  const isOlder = data.species.find((element) => element.name === animal);
  return isOlder.residents.every((element) => element.age >= age);
}

module.exports = getAnimalsOlderThan;
