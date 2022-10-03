const data = require('../data/zoo_data');

function isManager(id) {
  return data.employees.some((element) => element.managers
    .some((element2) => element2 === id));
}

function getRelatedEmployees(managerId) {
  if (isManager(managerId)) {
    return data.employees.filter((element) => element.managers
      .reduce((acc, curr) => curr === managerId, ''))
      .reduce((acc, curr) => acc.concat(`${curr.firstName} ${curr.lastName}`), []);
  }
  throw new Error('O id inserido não é de uma pessoa colaboradora gerente!');
}

module.exports = { isManager, getRelatedEmployees };
