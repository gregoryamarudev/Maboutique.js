 export class Boutique {
  constructor() {
    this.jeu = [];
  }

  ajouterJeu(Jeu) {
    this.jeu.push(Jeu);
  }

  supprimerJeu(index) {
    this.jeu.splice(index, 1);
  }

  afficherjeux(jeu) {
   return this(jeu);
  }

  nombreJeu() {
    return this.jeu.length;
  }
}

