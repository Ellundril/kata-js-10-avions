// =====================================================
// Kata JS 10 — Pilotes, avions et vols
// Les questions du TP 7, en JavaScript.
// Suis les TODO dans l'ordre. pilotes, avions et vols viennent de avion.js.
// Chaque fonction RETOURNE son résultat : les affichages sont en bas du fichier.
// =====================================================

// ---------- Partie 1 — Sur une seule table ----------

// TODO 1 — Question 1
// Les numéros des pilotes en service et les villes de départ de leurs vols.
// Retourne un tableau d'objets { numPil, villeDep }.
function pilotesEtVillesDepart() {
  return vols.map((vol) => {
    return { numPil: vol.numPil, villeDep: vol.villeDep };
  });
}

// TODO 2 — Question 2
// Les vols au départ d'Oslo allant à Paris et décollant avant 18 heures.
// Retourne les vols entiers.
function volsOsloParis() {
  return vols.filter(
    (vol) =>
      vol.villeDep === "Oslo" && vol.villeAr === "Paris" && vol.heureDep < 18,
  );
}

// ---------- Partie 2 — Jointures et calculs ----------

// TODO 3 — Les jointures
// trouverPilote(3) retourne l'objet du pilote numéro 3.
// trouverAvion(4) retourne l'objet de l'avion numéro 4.
function trouverPilote(numPil) {
  return pilotes.filter((pilote) => pilote.numPil === numPil);
}
function trouverAvion(numAvion) {
  return avions.filter((avion) => avion.numAvion === numAvion);
}
// TODO 4 — Question 3
// Les villes de départ des vols des pilotes habitant à Nice.
// Retourne un tableau de villes.
function villesDepartPilotesNice() {
  const pilotesNice = pilotes.filter((pilote) => pilote.adresse === "Nice");
  let volsPilotesNice = [];
  for (const pilote of pilotesNice) {
    for (const vol of vols) {
      if (pilote.numPil === vol.numPil) {
        volsPilotesNice.push(vol);
      }
    }
  }
  return volsPilotesNice.map((vol) => vol.villeDep);
}

// TODO 5 — Question 4
// a. dureeVol(vol) retourne la durée d'un vol, en heures.
// b. dureeMoyenneVersParis() retourne le temps moyen d'un vol à destination de Paris.
function dureeVol(vol) {
  return vol.heureAr - vol.heureDep;
}

function dureeMoyenneVersParis() {
  const volsVersParis = vols.filter((vol) => vol.villeAr === "Paris");
  let somme = 0;
  for (const vol of volsVersParis) {
    somme += dureeVol(vol);
  }
  return Math.round((somme / volsVersParis.length) * 100) / 100;
}

// TODO 6 — Question 5
// Le nombre de vols de chaque pilote.
// Retourne un tableau d'objets { nomPil, nbVols }.
function nombreDeVolsParPilote() {
  let nbVolsPilote = [];
  for (const pilote of pilotes) {
    const tabVols = vols.filter((vol) => vol.numPil === pilote.numPil);
    nbVolsPilote.push({ nomPil: pilote.nomPil, nbVols: tabVols.length });
  }
  return nbVolsPilote;
}

// TODO 7 — Question 6
// Le nom des pilotes qui ont volé sur un avion localisé à Paris,
// chaque nom une seule fois. Retourne un tableau de noms.
function pilotesAvionsDeParis() {}

// TODO 8 — Question 7
// Pour chaque avion, son nom et le nombre de vols effectués,
// y compris les avions qui n'ont fait aucun vol.
// Retourne un tableau d'objets { nomAvion, nbVols }.
function nombreDeVolsParAvion() {}

// ---------- Affichages (ne pas modifier) ----------

console.log("Question 1");
console.table(pilotesEtVillesDepart());

console.log("Question 2");
console.table(volsOsloParis());

console.log("Question 3");
console.table(villesDepartPilotesNice());

console.log("Question 4");
console.log(dureeMoyenneVersParis());

console.log("Question 5");
console.table(nombreDeVolsParPilote());

console.log("Question 6");
console.table(pilotesAvionsDeParis());

console.log("Question 7");
console.table(nombreDeVolsParAvion());

// =====================================================
// Questions de recul (réponds en commentaire ici)
// 1.
// 2.
// 3.
// =====================================================
