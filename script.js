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
  return pilotes.find((pilote) => pilote.numPil === numPil);
}
function trouverAvion(numAvion) {
  return avions.find((avion) => avion.numAvion === numAvion);
}

// TODO 4 — Question 3
// Les villes de départ des vols des pilotes habitant à Nice.
// Retourne un tableau de villes.
function villesDepartPilotesNice() {
  const volsPilotesNice = vols.filter(
    (vol) => trouverPilote(vol.numPil).adresse === "Nice",
  );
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
// J'ai arrondi au centième pour avoir un résultat plus court et que ça corresponde à ma requête sql pour laquelle j'avais arrondi aussi

// TODO 6 — Question 5
// Le nombre de vols de chaque pilote.
// Retourne un tableau d'objets { nomPil, nbVols }.
function nombreDeVolsParPilote() {
  return pilotes.map((pilote) => {
    const nbVols = vols.filter((vol) => vol.numPil === pilote.numPil).length;
    return { nomPil: pilote.nomPil, nbVols: nbVols };
  });
}

// TODO 7 — Question 6
// Le nom des pilotes qui ont volé sur un avion localisé à Paris,
// chaque nom une seule fois. Retourne un tableau de noms.
function pilotesAvionsDeParis() {
  let noms = [];
  for (const vol of vols) {
    if (trouverAvion(vol.numAvion).loc === "Paris") {
      if (!noms.includes(trouverPilote(vol.numPil).nomPil)) {
        noms.push(trouverPilote(vol.numPil).nomPil);
      }
    }
  }
  return noms;
}

// TODO 8 — Question 7
// Pour chaque avion, son nom et le nombre de vols effectués,
// y compris les avions qui n'ont fait aucun vol.
// Retourne un tableau d'objets { nomAvion, nbVols }.
function nombreDeVolsParAvion() {
  return avions.map((avion) => {
    listeVols = vols.filter((vol) => vol.numAvion === avion.numAvion);
    return { nomAvion: avion.nomAvion, nbVols: listeVols.length };
  });
}
//---------------Pour aller plus loin ---------------

//TODO 9 - Question 8
function capaciteParPilote() {
  return pilotes.map((pilote) => {
    const listeVols = vols.filter((vol) => vol.numPil === pilote.numPil);
    let capacite = 0;
    const listeAvions = listeVols.map((vol) => trouverAvion(vol.numAvion));
    for (const avion of listeAvions) {
      capacite += avion.capacite;
    }
    return { nomPil: pilote.nomPil, capacite: capacite };
  });
}

//TODO 10 - Question 9
function pilotesSansVol() {
  return pilotes.filter((pilote) => {
    return vols.filter((vol) => vol.numPil === pilote.numPil).length === 0;
  });
}
//TODO 11 - Question 10
function volsDepuisChezSoi() {
  const volDepuisDomicile = vols.filter(
    (vol) => vol.villeDep === trouverPilote(vol.numPil).adresse,
  );
  return volDepuisDomicile.map((vol) => vol.numVol);
}

//TODO 12 - Question 11
function piloteLePlusLongTemps() {
  const dureesVols = vols.map((vol) => {
    return { numPil: vol.numPil, duree: dureeVol(vol) };
  });
  return pilotes
    .map((pilote) => {
      let dureeTotal = 0;
      const volsPilote = dureesVols.filter(
        (vol) => vol.numPil === pilote.numPil,
      );
      for (const vol of volsPilote) {
        dureeTotal += vol.duree;
      }
      return { nomPil: pilote.nomPil, dureeTotal: dureeTotal };
    })
    .sort((a, b) => b.dureeTotal - a.dureeTotal)[0];
}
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

console.log("Question 8");
console.table(capaciteParPilote());

console.log("Question 9");
console.table(pilotesSansVol());

console.log("Question 10");
console.table(volsDepuisChezSoi());

console.log("Question 11");
console.log(piloteLePlusLongTemps());

// =====================================================
// Questions de recul (réponds en commentaire ici)
// 1. En JS on ne perds pas le concorde car la liste de ses vols est certes vide mais sa longueur est de 0 et comme on affiche la longueur de la liste de vols on le prends en compte même s'il n'a pas de correspondance avec la liste des vols.

// 2. J'ai trouvé que les requêtes SQL étaient plus faciles que le JS sur tous les exercices. La syntaxe SQL est plus courte et puis comme on en a fait toute la semaine c'était peut-être plus automatique.

// 3. Avec un millions de vols, il faut parcourir un millions de vol, pour chacun chercher un avion donc on va un million de fois chercher un avion et ensuite le .includes parcourt le tableau de noms que l'on a créé donc tout dépend du nombre de pilote mais on peut être vite sur de la complexité de 0(n²) j'imagine.
// =====================================================
