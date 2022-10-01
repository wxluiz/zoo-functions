const data = require('../data/zoo_data');

function objeto(param) {
  const colaborador = data.employees
    .find((element) => (element.id === param.id));
  const animais = colaborador.responsibleFor
    .reduce((acc, curr) => acc.concat((data.species
      .find((element) => element.id === curr)).name), []);
  const locacao = animais.reduce((acc, curr) => acc
    .concat((data.species.find((element) => element.name === curr)).location), []);
  return {
    id: colaborador.id,
    fullName: colaborador.firstName.concat(' ').concat(colaborador.lastName),
    species: animais,
    locations: locacao,
  };
}

const objetoFinal = (obj) => {
  const colaborador = data.employees
    .find((element) => (element.firstName === obj
      .name || element.lastName === obj.name || element.id === obj.id));
  const animais = colaborador.responsibleFor
    .reduce((acc, curr) => acc.concat((data.species
      .find((element) => element.id === curr)).name), []);
  const locacao = animais.reduce((acc, curr) => acc
    .concat((data.species.find((element) => element.name === curr)).location), []);
  return {
    id: colaborador.id,
    fullName: colaborador.firstName.concat(' ').concat(colaborador.lastName),
    species: animais,
    locations: locacao,
  };
};

function getEmployeesCoverage(obj) {
  if (obj === undefined) return data.employees.map((element) => objeto(element));
  // try {
  if (data.employees.some((element) => obj
    .id === element.id || obj.name === element.firstName || obj.name === element.lastName)) {
    return objetoFinal(obj);
  }
  throw new Error('Informações inválidas');
  // } catch (error) {
  //   return error.message;
  // }
}

module.exports = getEmployeesCoverage;
