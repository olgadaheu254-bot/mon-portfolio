let taille = 0;
let tab = [];
const champ = document.getElementById("tab");

// 1er bouton : on choisit la taille du tableau
document.getElementById("envoyer-1").addEventListener("click", function() {
    const valeur = Number(document.getElementById("taille").value);
    if (!Number.isInteger(valeur) || valeur < 1) {
        alert("Entrez une taille : un nombre entier supérieur à 0.");
        return;
    }
    taille = valeur;
    viderTableau();
});

// 2e bouton : on ajoute les chiffres un par un
document.getElementById("envoyer-2").addEventListener("click", function() {
    const chiffre = parseFloat(champ.value.replace(",", "."));
    if (taille === 0) {
        alert("Validez d'abord la taille du tableau.");
        return;
    }
    if (isNaN(chiffre) || tab.length >= taille) return;

    tab.push(chiffre);
    champ.value = "";
    champ.placeholder = tab.length + " sur " + taille + " chiffres saisis";

    // Quand le tableau est plein, on affiche les résultats
    if (tab.length === taille) {
        document.getElementById("moyenne").textContent = moyenne(tab);
        document.getElementById("variance").textContent = variance(tab);
        document.getElementById("ecart-type").textContent = ecartType(tab);
    }
});

function viderTableau() {
    tab = [];
    champ.value = "";
    champ.placeholder = "Tapez vos chiffres!";
    ["moyenne", "variance", "ecart-type"].forEach(function(id) {
        document.getElementById(id).textContent = "";
    });
}

document.getElementById("reset-1").addEventListener("click", function() {
    document.location.reload();
});
document.getElementById("reset-2").addEventListener("click", viderTableau);

function moyenne(tableau){
    var somme = 0;
    for(var j = 0; j < tableau.length; j++){
        somme += parseFloat(tableau[j]);
    }
    return somme / tableau.length;
}
function variance(tableau){
    var moy = moyenne(tableau);
    var somme = 0; 
    for(var j = 0; j < tableau.length; j++){
        somme += Math.pow((parseFloat(tableau[j]) - moy), 2);
    }
    return somme / tableau.length;
}
function ecartType(tableau){
    var a = variance(tableau);
    return Math.sqrt(a);
}
