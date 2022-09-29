const data = require('../data/zoo_data');

function getSpeciesByIds(...ids) {
  const animais = ids.reduce((acc, curr) => {
    const especie = data.species.filter((element) => element.id === curr);
    return acc.concat(especie);
  }, []);
  return animais;
}

module.exports = getSpeciesByIds;
