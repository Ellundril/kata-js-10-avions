// La base « avion » du TP 7, en JavaScript.
// Une table = un tableau, une ligne = un objet, une colonne = une propriété.
// Ce fichier est relié avant script.js dans index.html.

const pilotes = [
  { numPil: 1, nomPil: "Bertrand", adresse: "Nice", salaire: 1200 },
  { numPil: 2, nomPil: "Ferrero", adresse: "Paris", salaire: 1900 },
  { numPil: 3, nomPil: "Bidal", adresse: "Toulouse", salaire: 950 },
  { numPil: 4, nomPil: "Lemaire", adresse: "Nice", salaire: 800 },
]

const avions = [
  { numAvion: 1, nomAvion: "A320", capacite: 300, loc: "Paris" },
  { numAvion: 2, nomAvion: "B707", capacite: 250, loc: "Moscou" },
  { numAvion: 3, nomAvion: "A380", capacite: 500, loc: "Paris" },
  { numAvion: 4, nomAvion: "Concorde", capacite: 120, loc: "Moscou" },
  { numAvion: 5, nomAvion: "B747", capacite: 400, loc: "Tokyo" },
  { numAvion: 6, nomAvion: "A310", capacite: 220, loc: "Marseille" },
]

// numPil pointe vers un pilote, numAvion vers un avion : ce sont les clés étrangères.
const vols = [
  { numVol: 1, numPil: 2, numAvion: 5, villeDep: "Paris", villeAr: "Moscou", heureDep: 12, heureAr: 19 },
  { numVol: 2, numPil: 1, numAvion: 1, villeDep: "Lisbonne", villeAr: "Rome", heureDep: 20, heureAr: 23 },
  { numVol: 3, numPil: 2, numAvion: 1, villeDep: "Tokyo", villeAr: "Bangkok", heureDep: 9, heureAr: 12 },
  { numVol: 4, numPil: 4, numAvion: 6, villeDep: "Marseille", villeAr: "Prague", heureDep: 5, heureAr: 7 },
  { numVol: 5, numPil: 3, numAvion: 5, villeDep: "Sao Paulo", villeAr: "Cayenne", heureDep: 18, heureAr: 22 },
  { numVol: 6, numPil: 2, numAvion: 3, villeDep: "Toronto", villeAr: "Copenhague", heureDep: 10, heureAr: 22 },
  { numVol: 7, numPil: 3, numAvion: 2, villeDep: "Oslo", villeAr: "Paris", heureDep: 12, heureAr: 15 },
  { numVol: 8, numPil: 3, numAvion: 2, villeDep: "Toulouse", villeAr: "Paris", heureDep: 2, heureAr: 3 },
  { numVol: 9, numPil: 1, numAvion: 3, villeDep: "Kolkata", villeAr: "Paris", heureDep: 14, heureAr: 18 },
]
