const data = require('../data/zoo_data');

const { species, hours } = data;

const keys = Object.keys(hours);
const values = Object.values(hours);

const horariosSemana = () => {
  const horariosAnimais = keys.map((element, index) => ({
    [element]: {
      officeHour: `Open from ${values[index].open}am until ${values[index].close}pm`,
      exhibition: species.filter(({ availability }) => availability
        .includes(element)).map((element2) => element2.name),
    },
  }));
  horariosAnimais[horariosAnimais.length - 1].Monday.officeHour = 'CLOSED';
  horariosAnimais[horariosAnimais.length - 1].Monday.exhibition = 'The zoo will be closed!';
  const transformaEmObj = Object.assign({}, ...horariosAnimais);
  return transformaEmObj;
};

const diferent = (scheduleTarget) => {
  let trueOrFalse = false;
  const isDay = keys.some((element) => element === scheduleTarget);
  if (isDay === true) trueOrFalse = true;
  const isAnimal = species.some((element) => element.name === scheduleTarget);
  if (isAnimal === true) trueOrFalse = true;
  return trueOrFalse;
};

function getSchedule(scheduleTarget) {
  if (!scheduleTarget) return horariosSemana();
  if (keys.includes(scheduleTarget)) return { [scheduleTarget]: horariosSemana()[scheduleTarget] };
  if (diferent(scheduleTarget) === false) return horariosSemana();
  const animal = species.find((element) => element.name === scheduleTarget);
  return animal.availability;
}

module.exports = getSchedule;
