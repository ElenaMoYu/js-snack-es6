// Snack 1
// Creare un array di oggetti:
// Ogni oggetto descriverà una bici da corsa con le seguenti proprietà: nome e peso.
// Stampare a schermo la bici con peso minore.

const bikes = [
  { type: "fastBike", weight: 28 },

  { type: "whateverBike", weight: 58 },
  { type: "slowBike", weight: 88 },
];

const lightestBike = bikes[0];

for (let i = 0; i < bikes.length; i++) {
  if (bikes.weight < bikes[i].weight) {
    bikes.weight = bikes[i].weight;
  }
}

console.log(lightestBike);

// Snack2
// Creare un array di oggetti di squadre di calcio.
// Ogni squadra avrà diverse proprietà: nome, punti fatti, falli subiti.
// Nome sarà l’unica proprietà da compilare, le altre saranno tutte settate a 0.
// Generare numeri random al posto degli 0 nelle proprietà “punti” fatti e “falli subiti”.
// Infine, creiamo un nuovo array i cui elementi contengono solo nomi e falli subiti e stampiamo tutto in console.

const teams = [
  { club: "Juve", points: 0, fouls: 0 },
  { club: "Inter", points: 0, fouls: 0 },
  { club: "Milan", points: 0, fouls: 0 },
];

for (let i = 0; i < teams.length; i++) {
  teams[i].points = Math.floor(Math.random() * 100);
  teams[i].fouls = Math.floor(Math.random() * 100);
}

const newScores = teams.map((team) => {
  return {
    club: team.club,
    fouls: team.fouls,
  };
});

console.log(newScores);
