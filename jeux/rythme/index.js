var bg = document.getElementById('particles-js');

document.addEventListener("keydown", function(event) {
    bg.style.backgroundColor = getRandomColor();
    var key = event.key.toLowerCase(); // marche aussi en majuscules
    playMusic(key);
});

function playMusic(key) {
    switch(key) {
        case "a":
            var audio = new Audio("Kick1.wav");
            audio.play();
            break;
        case "z":
            var audio = new Audio("kick2.mp3");
            audio.play();
            break;
        case "e":
            var audio = new Audio("kick.mp3");
            audio.play();
            break;
        case "r":
            var audio = new Audio("Clap1.wav");
            audio.play();
            break;
    }
}
function getRandomColor() {
    var letters = "0123456789ABCDEF";
    var color = "#";
    for (var i = 0; i < 6; i++) {
        color = color + letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

// Les boutons permettent de jouer à la souris ou sur téléphone
document.querySelectorAll(".pad").forEach(function(pad) {
    pad.addEventListener("click", function() {
        bg.style.backgroundColor = getRandomColor();
        playMusic(pad.dataset.key);
    });
});
