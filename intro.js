// Animation d'ouverture : des points lumineux forment le monogramme OD
// puis l'écran s'ouvre sur l'accueil. Pour changer la vitesse : VITESSE (1 = normal).
(function () {
    const VITESSE = 1;
    const intro = document.getElementById('intro');
    const reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canvas = intro.querySelector('canvas');
    const ctx = canvas.getContext && canvas.getContext('2d');
    let fini = false;

    function terminer() {
        if (fini) return;
        fini = true;
        intro.remove();
        document.documentElement.classList.remove('intro-running');
        document.body.classList.add('intro-done');
        window.removeEventListener('keydown', touche);
    }
    function touche(e) { if (e.key === 'Escape') terminer(); }

    // Pas d'animation : lien direct vers une section, ou animations désactivées sur l'appareil
    if (!ctx || reduit || location.hash) { terminer(); return; }

    document.documentElement.classList.add('intro-running');
    intro.addEventListener('click', terminer);
    window.addEventListener('keydown', touche);

    // Les formes du monogramme (les mêmes que dans "À propos")
    const O = new Path2D('M77 190a88 112 0 1 0 176 0a88 112 0 1 0 -176 0Z M110 190a55 106 0 1 0 110 0a55 106 0 1 0 -110 0Z');
    const D = new Path2D('M170 130H218C290 130 327 170 327 220S290 310 218 310H170V305C186 304 190 300 190 290V150C190 140 186 136 170 135Z M218 135V305C265 305 292 272 292 220S265 135 218 135Z');

    // Image cachée du monogramme, qui sert de modèle aux points
    const modele = document.createElement('canvas');
    modele.width = modele.height = 800;
    const m = modele.getContext('2d');
    m.scale(2, 2);
    m.translate(0, 6);
    const gO = m.createLinearGradient(77, 78, 253, 302);
    gO.addColorStop(0, '#00d4ff'); gO.addColorStop(1, '#b84fff');
    m.fillStyle = gO; m.fill(O, 'evenodd');
    const gD = m.createLinearGradient(327, 130, 170, 310);
    gD.addColorStop(0, '#ffffff'); gD.addColorStop(.45, '#ff6b9d'); gD.addColorStop(1, '#b84fff');
    m.strokeStyle = '#0a0a0a'; m.lineWidth = 7; m.stroke(D);
    m.fillStyle = gD; m.fill(D);

    const pixels = m.getImageData(0, 0, 800, 800).data;
    const points = [];
    for (let y = 0; y < 800; y += 11) {
        for (let x = 0; x < 800; x += 11) {
            const i = (y * 800 + x) * 4;
            if (pixels[i + 3] > 200 && pixels[i] + pixels[i + 1] + pixels[i + 2] > 120) {
                const angle = Math.random() * Math.PI * 2;
                const loin = 500 + Math.random() * 600;
                points.push({
                    x: x / 2, y: y / 2,
                    dx: 200 + Math.cos(angle) * loin, dy: 200 + Math.sin(angle) * loin,
                    retard: Math.random() * .6,
                    couleur: 'rgb(' + pixels[i] + ',' + pixels[i + 1] + ',' + pixels[i + 2] + ')'
                });
            }
        }
    }

    const reflet = document.createElement('canvas');
    reflet.width = reflet.height = 800;
    const r = reflet.getContext('2d');

    let largeur, hauteur;
    function dimensionner() {
        const d = Math.min(window.devicePixelRatio || 1, 2);
        largeur = window.innerWidth; hauteur = window.innerHeight;
        canvas.width = largeur * d; canvas.height = hauteur * d;
        ctx.setTransform(d, 0, 0, d, 0, 0);
    }
    dimensionner();
    window.addEventListener('resize', dimensionner);

    const borne = v => Math.max(0, Math.min(1, v));
    const doux = v => 1 - Math.pow(1 - v, 3);
    let debut;

    function image(maintenant) {
        if (fini) return;
        if (!debut) debut = maintenant;
        const t = (maintenant - debut) / 1000 * VITESSE;

        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 1;
        ctx.fillStyle = '#0a0a0a';
        ctx.fillRect(0, 0, largeur, hauteur);

        const ouverture = borne((t - 3.4) / 1);            // 3,4 s à 4,4 s
        const taille = Math.min(largeur, hauteur) * .75 * (1 + ouverture * ouverture * .5);
        const e = taille / 400;
        const gauche = largeur / 2 - 200 * e, haut = hauteur / 2 - 215 * e;
        const plein = borne((t - 1.9) / .6);               // le monogramme apparaît

        // 1. Les points volent vers leur place, reliés comme une constellation
        const places = points.map(p => {
            const a = doux(borne((t - p.retard) / 1.6));
            return [gauche + (p.dx + (p.x - p.dx) * a) * e, haut + (p.dy + (p.y - p.dy) * a) * e];
        });
        ctx.lineWidth = 1;
        ctx.strokeStyle = '#b84fff';
        ctx.globalAlpha = .35 * (1 - plein);
        ctx.beginPath();
        for (let i = 0; i < places.length; i += 9) {
            for (let j = i + 9; j < places.length; j += 9) {
                const dx = places[i][0] - places[j][0], dy = places[i][1] - places[j][1];
                if (dx * dx + dy * dy < 5000) {
                    ctx.moveTo(places[i][0], places[i][1]);
                    ctx.lineTo(places[j][0], places[j][1]);
                }
            }
        }
        ctx.stroke();
        ctx.globalAlpha = (1 - plein) * (1 - ouverture);
        points.forEach((p, i) => {
            ctx.fillStyle = p.couleur;
            ctx.beginPath();
            ctx.arc(places[i][0], places[i][1], Math.max(1.2, 1.9 * e), 0, Math.PI * 2);
            ctx.fill();
        });

        // 2. Le monogramme net, avec un reflet qui passe dessus
        r.globalCompositeOperation = 'source-over';
        r.clearRect(0, 0, 800, 800);
        r.drawImage(modele, 0, 0);
        const x = -250 + borne((t - 2.4) / .9) * 1300;
        const eclat = r.createLinearGradient(x - 120, 0, x + 120, 90);
        eclat.addColorStop(0, 'rgba(255,255,255,0)');
        eclat.addColorStop(.5, 'rgba(255,255,255,.9)');
        eclat.addColorStop(1, 'rgba(255,255,255,0)');
        r.globalCompositeOperation = 'source-atop';
        r.fillStyle = eclat;
        r.fillRect(0, 0, 800, 800);

        ctx.globalAlpha = plein * (1 - ouverture);
        ctx.shadowColor = '#b84fff';
        ctx.shadowBlur = 40;
        ctx.drawImage(reflet, gauche, haut, taille, taille);
        ctx.shadowBlur = 0;

        // 3. "Portfolio" sous le monogramme
        ctx.globalAlpha = borne((t - 2.3) / .6) * (1 - ouverture);
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.font = 'italic 500 ' + Math.max(24, 34 * e) + "px 'Bodoni Moda', Didot, Georgia, serif";
        ctx.fillText('Portfolio', largeur / 2, haut + 370 * e);

        // 4. Un cercle de lumière s'ouvre sur l'accueil
        if (ouverture > 0) {
            intro.classList.add('ouvre');
            document.body.classList.add('intro-done');
            const rayon = doux(ouverture) * Math.hypot(largeur, hauteur) * .6;
            ctx.globalAlpha = 1;
            ctx.globalCompositeOperation = 'destination-out';
            ctx.beginPath();
            ctx.arc(largeur / 2, hauteur / 2, rayon, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalCompositeOperation = 'source-over';
            ctx.strokeStyle = '#ff6b9d';
            ctx.lineWidth = 3;
            ctx.globalAlpha = 1 - ouverture;
            ctx.stroke();
        }

        if (t >= 4.4) terminer();
        else requestAnimationFrame(image);
    }
    requestAnimationFrame(image);
    // Sécurité : l'accueil s'affiche même si l'animation est bloquée
    setTimeout(terminer, 8000 / VITESSE);
})();