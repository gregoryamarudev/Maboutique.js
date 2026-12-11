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

  nombreJeu() {
    return this.jeu.length;
  }
}

