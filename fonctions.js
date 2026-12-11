
 export function calculerPromo(prix) {
  if (prix > 60) {
    return (prix * 0.4).toFixed(2);
  }

  return prix;
}

export function verifierprix(prix){
if (prix > 70){
    return ("Jeu cher");
}
else{
    return ("prix correct")
}
}