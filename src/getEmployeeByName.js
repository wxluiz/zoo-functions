const data = require('../data/zoo_data');

function getEmployeeByName(employeeName) {
  const colaborador = data.employees
    .find((element) => (element.firstName === employeeName || element.lastName === employeeName));
  if (employeeName === undefined) return {};
  return colaborador;
}

module.exports = getEmployeeByName;
