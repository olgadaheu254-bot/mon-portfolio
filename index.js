// Défilement doux
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
});

// Menu actif + bouton "revenir en haut"
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');
const scrollTopBtn = document.getElementById('scrollTop');

function onScroll() {
    let current = '';
    sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 200) current = section.id;
    });
    navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
    scrollTopBtn.classList.toggle('visible', window.scrollY > 300);
}
window.addEventListener('scroll', onScroll);
onScroll();

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Formulaire : vérification puis ouverture de la messagerie
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', e => {
    e.preventDefault();
    document.querySelectorAll('.error').forEach(error => error.textContent = '');
    const success = document.getElementById('successMessage');
    success.style.display = 'none';

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    let isValid = true;

    if (name.length < 2) {
        document.getElementById('nameError').textContent = 'Le nom doit contenir au moins 2 caractères';
        isValid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        document.getElementById('emailError').textContent = 'Veuillez entrer une adresse email valide';
        isValid = false;
    }
    if (message.length < 10) {
        document.getElementById('messageError').textContent = 'Le message doit contenir au moins 10 caractères';
        isValid = false;
    }
    if (!isValid) return;

    const subject = encodeURIComponent('Message de ' + name + ' via le portfolio');
    const body = encodeURIComponent(message + '\n\n' + name + ' (' + email + ')');
    success.style.display = 'block';
    window.location.href = 'mailto:olgadaheu254@gmail.com?subject=' + subject + '&body=' + body;
});

// Fenêtre de jeu : le jeu est réduit pour tenir sur l'écran
// (700 px de large ; hauteur 640 px, ou celle indiquée par data-height)
let gameHeight = 640;
const gameWindow = document.getElementById('gameWindow');
const gameFrame = document.getElementById('gameFrame');
const gameScreen = document.querySelector('.game-screen');

function fitGame() {
    const scale = Math.min(1, (window.innerWidth * 0.96 - 36) / 700, (window.innerHeight * 0.96 - 100) / gameHeight);
    gameFrame.style.transform = 'scale(' + scale + ')';
    gameScreen.style.width = 700 * scale + 'px';
    gameScreen.style.height = gameHeight * scale + 'px';
    gameFrame.style.height = gameHeight + 'px';
}

document.querySelectorAll('.play').forEach(button => {
    button.addEventListener('click', () => {
        document.getElementById('gameTitle').textContent = button.dataset.title;
        gameFrame.src = button.dataset.game;
        gameHeight = Number(button.dataset.height) || 640;
        fitGame();
        gameWindow.showModal();
    });
});

document.getElementById('gameClose').addEventListener('click', () => gameWindow.close());
gameWindow.addEventListener('close', () => { gameFrame.src = 'about:blank'; });
gameFrame.addEventListener('load', () => gameFrame.contentWindow.focus());
window.addEventListener('resize', fitGame);