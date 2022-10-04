const data = require('../data/zoo_data');

const todosAnimais = {
  NE: ['lions', 'giraffes'],
  NW: ['tigers', 'bears', 'elephants'],
  SE: ['penguins', 'otters'],
  SW: ['frogs', 'snakes'],
};

const localizaAnimais = (local) => {
  const arrayAnimais = data.species.filter((element) => element.location === local);
  const arrayResidents = arrayAnimais.map((element) => element.residents);
  const arrayNomes = arrayResidents.map((element) => element.map((element2) => element2.name));
  const arraySpecies = arrayAnimais.map((element) => element.name);
  const arrayLocal = arraySpecies.map((nome, index) => (
    { [nome]: arrayNomes[index] }));
  return arrayLocal;
};

const localizaAnimaisSort = (local) => {
  const arrayAnimais = data.species.filter((element) => element.location === local);
  const arrayResidents = arrayAnimais.map((element) => element.residents);
  const arrayNomes = arrayResidents.map((element) => element.map((element2) => element2.name));
  const arraySpecies = arrayAnimais.map((element) => element.name);
  const arrayLocal = arraySpecies.map((nome, index) => (
    { [nome]: arrayNomes[index].sort() }));
  return arrayLocal;
};

const todosNomes = {
  NE: localizaAnimais('NE'),
  NW: localizaAnimais('NW'),
  SE: localizaAnimais('SE'),
  SW: localizaAnimais('SW'),
};

const todosNomesSort = {
  NE: localizaAnimaisSort('NE'),
  NW: localizaAnimaisSort('NW'),
  SE: localizaAnimaisSort('SE'),
  SW: localizaAnimaisSort('SW'),
};

const macho = (local) => {
  const arrayAnimais = data.species.filter((element) => element.location === local);
  const arrayResidents = arrayAnimais.map((element) => element.residents);
  const soMacho = arrayResidents.map((array) => array.filter((element) => element.sex === 'male'));
  const arrayNomes = soMacho.map((element) => element.map((element2) => element2.name));
  const arraySpecies = arrayAnimais.map((element) => element.name);
  const arrayLocal = arraySpecies.map((nome, index) => (
    { [nome]: arrayNomes[index] }));
  return arrayLocal;
};

const todosMacho = {
  NE: macho('NE'),
  NW: macho('NW'),
  SE: macho('SE'),
  SW: macho('SW'),
};

const femea = (local) => {
  const arrayAnimais = data.species.filter((element) => element.location === local);
  const arrayResidents = arrayAnimais.map((element) => element.residents);
  const soFemea = arrayResidents
    .map((array) => array.filter((element) => element.sex === 'female'));
  const arrayNomes = soFemea.map((element) => element.map((element2) => element2.name));
  const arraySpecies = arrayAnimais.map((element) => element.name);
  const arrayLocal = arraySpecies.map((nome, index) => (
    { [nome]: arrayNomes[index] }));
  return arrayLocal;
};

const todosFemea = {
  NE: femea('NE'),
  NW: femea('NW'),
  SE: femea('SE'),
  SW: femea('SW'),
};

const machoSort = (local) => {
  const arrayAnimais = data.species.filter((element) => element.location === local);
  const arrayResidents = arrayAnimais.map((element) => element.residents);
  const soMachoSort = arrayResidents
    .map((array) => array.filter((element) => element.sex === 'male'));
  const arrayNomes = soMachoSort.map((element) => element.map((element2) => element2.name));
  const arraySpecies = arrayAnimais.map((element) => element.name);
  const arrayLocal = arraySpecies.map((nome, index) => (
    { [nome]: arrayNomes[index].sort() }));
  return arrayLocal;
};

const todosMachoSort = {
  NE: machoSort('NE'),
  NW: machoSort('NW'),
  SE: machoSort('SE'),
  SW: machoSort('SW'),
};

const femeaSort = (local) => {
  const arrayAnimais = data.species.filter((element) => element.location === local);
  const arrayResidents = arrayAnimais.map((element) => element.residents);
  const soFemeaSort = arrayResidents
    .map((array) => array.filter((element) => element.sex === 'female'));
  const arrayNomes = soFemeaSort.map((element) => element.map((element2) => element2.name));
  const arraySpecies = arrayAnimais.map((element) => element.name);
  const arrayLocal = arraySpecies.map((nome, index) => (
    { [nome]: arrayNomes[index].sort() }));
  return arrayLocal;
};

const todosFemeaSort = {
  NE: femeaSort('NE'),
  NW: femeaSort('NW'),
  SE: femeaSort('SE'),
  SW: femeaSort('SW'),
};

const machoOuFemea = (options) => {
  if (options.sex === 'male' && options.sorted === undefined) return todosMacho;
  if (options.sex === 'female' && options.sorted === undefined) return todosFemea;
  return false;
};

const machoOuFemeaSort = (options) => {
  if (options.sex === 'male' && options.sorted === true) return todosMachoSort;
  if (options.sex === 'female' && options.sorted === true) return todosFemeaSort;
};

const indefinidos = (options) => {
  if (options.includeNames === true) return todosNomes;
};

const machoEFemea = (options) => {
  if (options.sorted !== undefined && options.sex !== undefined) return machoOuFemeaSort(options);
  if (options.sex !== undefined) return machoOuFemea(options);
};

function getAnimalMap(options) {
  if (options === undefined || options.includeNames === undefined) return todosAnimais;
  if (options.sex !== undefined) return machoEFemea(options);
  if (options.sorted !== undefined) return todosNomesSort;
  return indefinidos(options);
}

module.exports = getAnimalMap;
