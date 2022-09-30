const data = require('../data/zoo_data');

function countEntrants(entrants) {
  let crianca = 0;
  let adulto = 0;
  let idoso = 0;
  entrants.forEach((element) => {
    if (element.age < 18) crianca += 1;
    if (element.age >= 18 && element.age < 50) adulto += 1;
    if (element.age >= 50) idoso += 1;
  });
  return { adult: adulto, child: crianca, senior: idoso };
}

function calculateEntry(entrants) {
  if (entrants === undefined) return 0;
  if (entrants.length == null) return 0;
  const { prices } = data;
  const { adult, child, senior } = prices;
  const arrayDePrecos = [adult, child, senior];
  return Object.values(countEntrants(entrants))
    .map((element, index) => element * arrayDePrecos[index])
    .reduce((acc, curr) => acc + curr);
}

module.exports = { calculateEntry, countEntrants };
