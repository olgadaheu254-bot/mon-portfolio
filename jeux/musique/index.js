var bg = $("#particles-js");
$(document).keydown(function(){
    $(bg).css("background-color", getRandomColor)
});

$(".img").on ("click", function(){
//pour le NOM
    var name = $(this).attr("name");
    const initial = name.charAt(0).toUpperCase();
    const nameCapitalize = initial + name.slice(1);
    $("#titre").text(nameCapitalize);
//pour l'animation (relancée à chaque clic)
    $(this).removeClass("flash");
    void this.offsetWidth;
    $(this).addClass("flash");
//pour le son
    var music = $(this).attr("name");
    music += ".mp3";
    playMusic(music);

});

$("#btn").click(function(){
    // "Drake " ou "DRAKE" deviennent "drake", comme le nom du fichier
    var artiste = $("#input").val().trim().toLowerCase();
    if (artiste === "") {
        $("#titre").text("Tape le nom d'un artiste");
        return;
    }
    $("#titre").text(artiste.charAt(0).toUpperCase() + artiste.slice(1));
    playMusic(artiste + ".mp3");
});

// La touche Entrée fait comme le bouton JOUER
$("#input").on("keydown", function(event){
    if (event.key === "Enter") $("#btn").click();
});

var audio; // son en cours

function playMusic(music) {
    if (audio) audio.pause(); // un seul extrait à la fois
    audio = new Audio(music);
    audio.addEventListener("error", function() {
        $("#titre").text("Artiste introuvable : essaie booba, dave, drake, rick ou sting");
    });
    audio.play().catch(function() {});
}

function getRandomColor() {
    var letters = "0123456789ABCDEF";
    var color = "#";
    for (var i = 0; i < 6; i++) {
        color = color + letters[Math.floor(Math.random() * 16)];
    }   
    return color;
}