import {Jeu} from "./jeu.js";
import {Boutique} from "./boutique.js";
import {calculerPromo} from "./fonctions.js"
import {verifierprix} from "./fonctions.js"

const jeu = new(Boutique);


Boutique.ajouterJeu(new Jeu("GTA 6", 80,"RPG"));
Boutique.ajouterJeu(new Jeu("Minecraft", 45,"Survie"));
Boutique.ajouterJeu(new Jeu("EA FC", 40,"Sport"));
Boutique.ajouterJeu(new Jeu("Elden Ring", 75,"Survie"));

const filtre = document.getElementById("filtre");
const compteur = document.getElementById("compteur");
const listejeu = document.getElementById("liste-jeux");
const form = document.getElementById("jeu-form");
function afficherListe(liste = Boutique.jeux) {
  listejeu.innerHTML = ""

  liste.forEach((Jeux,index) => {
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

'const form-jeu = document.querySelector(".formulaire")';

form-jeu.addEventListener("submit", (event)=>{
    event.preventDefault();
    const Nom = document.getElementById("Nom").value;
    const prix = Number(document.getElementById("Prix").value);
    const Catégories = document.getElementById("Catégories").value;

    console.log();
    
    if (Nom === "" || prix == 0 || Catégories === "") {
        alert("Remplissez tous les champs")
    }else{
        let jeux = new jeu (Nom, prix, Catégories);
    cinema.ajouterjeu(jeux);
    }
    afficherListe()
})

function supprimerjeux(index) {
  Jeu.supprimerjeux(index);

  afficherjeux();
}


filtre.addEventListener("input", () => {
  const recherche = filtre.value.toLowerCase();

  const resultat = Jeu.jeux.filter((Jeux) =>
    Jeux.titre.toLowerCase().includes(recherche),
  );

  afficherJeux(resultat);
});

 btnjeuchers.addEventListener("click", () => {
  const cartes = document.querySelectorAll(".carte-jeux");

  Jeu.jeux.forEach((Jeux, index) => {
    if (Jeux.prix > 60) {
      cartes[index].classList.add("prix-chers");
    }
  });
});

afficherjeux();