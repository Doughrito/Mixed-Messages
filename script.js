const team = ["Ferrari", "McLaren", "Mercedes", "Red Bull", "Aston Martin", "Alpine", "Racing Bulls", "Haas", "Williams", "Audi", "Cadillac"]
const driver = ["Charles Leclerc", "Lewis Hamilton", "Lando Norris", "Oscar Piastri", "George Russell", "Kimi Antonelli", "Max Verstappen", "Isack Hadjar", "Fernando Alonso", "Lance Stroll", "Pierre Gasly", "Franco Colapinto", "Liam Lawson", "Arvid Lindblad", "Oliver Bearman", "Esteban Ocon", "Alexander Albon", "Carlos Sainz", "Nico Hulkenberg", "Gabriel Bortoleto", "Valtteri Bottas", "Sergio Perez"]

const yourTeam = team[Math.floor(Math.random() * 11)];
const firstDriver = driver[Math.floor(Math.random() * 22)];
const secondDriver = getSecondDriver(firstDriver);

function getSecondDriver(check) {
    let checkDriver = "None";
    do {
        checkDriver = driver[Math.floor(Math.random() * 22)];
    } while (checkDriver === check)
    return checkDriver;
}

console.log(`You are the team principal for ${yourTeam}. Your drivers are ${firstDriver} and ${secondDriver}. Good luck this season!`);