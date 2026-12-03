document.getElementById("valider").addEventListener("click", function() {
    let taille = Number(document.getElementById("infos").value);
    document.getElementById("res").innerHTML = ""; // on efface l'ancien résultat
    afficherTriangle(Trianglepascal(taille));
});

document.getElementById("valider-1").addEventListener("click", function() {
    let numero = Number(document.getElementById("stern").value);
    document.getElementById("stern-res").innerHTML = "";
    afficherStern(Stern(numero));
});

document.getElementById("retry").addEventListener("click", function() {
    document.location.reload(true);
});
document.getElementById("retry-1").addEventListener("click", function() {
    document.location.reload(true);
});

function Trianglepascal(taille) {
    let tab = new Array();
    for (let n = 0; n < taille; n++) {
         tab[n] = new Array();
        for (let p = 0; p < n + 1; p++) {
            if (p == 0 || p == n) {
                tab[n][p] = 1;
            } else {
                tab[n][p] = tab[n - 1][p - 1] + tab[n - 1][p];
            }
        }
    }
    return tab;
}
function afficherTriangle(tab) {
    for (let n = 0; n < tab.length; n++) {
        for (let p = 0; p < tab[n].length; p++) {
            document.getElementById("res").innerHTML += tab[n][p] + " ";
        }
        document.getElementById("res").innerHTML += "<br>";
    }
}


function Stern(numero){
    // Triangle de Pascal "modulo 2" : on ne garde que pair (0) ou impair (1)
    let tab1 = [];
    for (let n = 0; n < numero; n++) {
        tab1[n] = [];
        for (let p = 0; p <= n; p++) {
            tab1[n][p] = (p == 0 || p == n) ? 1 : (tab1[n - 1][p - 1] + tab1[n - 1][p]) % 2;
        }
    }
    let tab2 = [];
    for (let i = 0; i < numero; i++) {
        let sum = 0;
        for (let j = 0; j <= Math.trunc(i / 2); j++) {
            sum += tab1[i - j][j];
        }
        tab2.push(sum);
    }
    return tab2;
}

function afficherStern(tab){
    for(let i=0; i<tab.length; i++){
        let u = i+1;
        document.getElementById("stern-res").innerHTML += "s" + u + " = " + tab[i] + " ";
    }
}



