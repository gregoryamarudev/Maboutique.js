import {Jeu} from "./jeu.js";
import {Boutique} from "./boutique.js";
import {calculerPromo} from "./fonctions.js"
import {verifierprix} from "./fonctions.js"

const jeu = new(Boutique);


Boutique.ajouterJeu(new Jeu("GTA 6", 80,"RPG"));
Boutique.ajouterJeu(new Jeu("Minecraft", 45,"Survie"));
Boutique.ajouterJeu(new Jeu("EA FC", 40,"Sport"));
Boutique.ajouterJeu(new Jeu("Elden Ring", 75,"Survie"));


const compteur = document.getElementById("compteur");
const listejeu = document.getElementById("liste-jeux");
const form = document.getElementById("jeu-form");
function afficherjeux(liste = Boutique.jeux) {
  listejeu.innerHTML = "";

  liste.forEach((Jeux, index) => {
    const promo = calculerPromo(jeu.prix);
    listejeu.innerHTML += "";
        
            <div class="carte-jeux">
            
                <h3>${Jeux.titre}</h3>
                
                <p>Durée : ${Jeux.catégorie}</p>
                
                <p>
                    Prix : ${Jeux.prix}€
                    → ${promo}€
                </p>
                
                <p>${verifierprix(Jeux.prix)}</p>
                
                <button onclick="supprimerjeux(${index})">
                    Supprimer
                </button>
            
            </div>
        
        "";
  });

  compteur.textContent = 'Nombre de jeux : ${Jeu.nombreJeux()}';
}
