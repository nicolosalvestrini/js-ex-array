const amici = ["Luca", "Giulia", "Marco", "Sara", "Federico"];

for (let index = 0; index < amici.length; index++) {
    const element = amici[index];
    console.log(element)
    
}

const libri = [
  { titolo: "Il Signore degli Anelli", autore: "J.R.R. Tolkien", pagine: 1178 },
  { titolo: "1984", autore: "George Orwell", pagine: 328 },
  { titolo: "Harry Potter e la Pietra Filosofale", autore: "J.K. Rowling", pagine: 223 },
  { titolo: "Il Piccolo Principe", autore: "Antoine de Saint-Exupéry", pagine: 96 },
  { titolo: "La Divina Commedia", autore: "Dante Alighieri", pagine: 798 }
];
libri.push({titolo: "banjamin button", autore: "nicolò"})
libri.forEach(libro => {
    console.log(libro.titolo)
})