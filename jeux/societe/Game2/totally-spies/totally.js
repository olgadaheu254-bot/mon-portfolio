let scoreTmp = 0;
let scoreActuel = [0, 0]; // [joueur 1, joueur 2]
let indexplayeur = 1; // ✅ joueur 1 commence (pas 0)
let boolplay = true;
let numbeTmp = 0;

// ✅ Initialisation correcte
document.querySelector(".score-1").textContent = "0";
document.querySelector(".score-2").textContent = "0";
document.querySelector(".current-score-1").textContent = "0";
document.querySelector(".current-score-2").textContent = "0";

document.querySelector(".btn-roll").addEventListener("click", function() {
    if (boolplay) {
        let randumNum = Math.floor(Math.random() * 6) + 1;
        document.querySelector(".image-roll").src = "pics/" + randumNum + ".png";
        
        if (randumNum == 1) {
            scoreTmp += 200;
            document.querySelector(".current-score-" + indexplayeur).textContent = scoreTmp;
        } else if (randumNum == 4) {
            scoreTmp += 30;
            document.querySelector(".current-score-" + indexplayeur).textContent = scoreTmp;
        } else if (randumNum != 3) {
            scoreTmp += randumNum;
            document.querySelector(".current-score-" + indexplayeur).textContent = scoreTmp;
        } else {
            // Changement de joueur si dé = 3
            indexplayeur = indexplayeur === 1 ? 2 : 1;
            scoreTmp = 0;
            document.querySelector(".current-score-1").textContent = "0";
            document.querySelector(".current-score-2").textContent = "0";

            let elem1 = document.querySelector(".part1").firstChild;
            let elem2 = document.querySelector(".part2").firstChild;
            elem1.classList.toggle("active");
            elem2.classList.toggle("active");
        }
        numbeTmp = randumNum;
    }
});

document.querySelector(".btn-hold").addEventListener("click", function() {
    if (boolplay) {
        // ✅ Ajouter le score final du joueur actuel
        scoreActuel[indexplayeur - 1] += scoreTmp;
        document.querySelector(".score-" + indexplayeur).textContent = scoreActuel[indexplayeur - 1];

        // Vérifier la victoire
        if (scoreActuel[indexplayeur - 1] >= 200) {
            document.querySelector(".name-" + indexplayeur).textContent = "Winner!"; // ✅ Ajout du point
            
            let elem1 = document.querySelector(".part1").firstChild;
            let elem2 = document.querySelector(".part2").firstChild;
            elem1.classList.remove("active");
            elem2.classList.remove("active");
            
            boolplay = false;
        } else {
            // Changement de joueur
            indexplayeur = indexplayeur === 2 ? 1 : 2;
            scoreTmp = 0;
            document.querySelector(".current-score-1").textContent = "0";
            document.querySelector(".current-score-2").textContent = "0";

            let elem1 = document.querySelector(".part1").firstChild;
            let elem2 = document.querySelector(".part2").firstChild;
            elem1.classList.toggle("active");
            elem2.classList.toggle("active");
        }
    }
});
