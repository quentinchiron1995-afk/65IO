// ---------------------------
// ELEMENTS
// ---------------------------
const pages = {
    sound: document.getElementById('page-sound'),
    home: document.getElementById('page-home'),
    menu: document.getElementById('page-menu'),
    game: document.getElementById('page-game')
};

const btnActivateSound = document.getElementById('btn-activate-sound');
const btnPlay = document.getElementById('btn-play');
const diffs = document.querySelectorAll('.diff');
const btnEndGame = document.getElementById('btn-end-game');
const chronoEl = document.getElementById('chrono');

// ---------------------------
// AUDIO
// ---------------------------
const bgMusic = document.getElementById("music");
bgMusic.volume = 1;

const coupsAudio = new Audio("coups.mp3");
coupsAudio.volume = 1;

// ---------------------------
// FONCTIONS PAGES
// ---------------------------
function showPage(page){
    Object.values(pages).forEach(p => p.classList.remove('active'));
    page.classList.add('active');
}

// ---------------------------
// CHRONO
// ---------------------------
let timerInterval = null;
let timeLeft = 0;

function startTimer(duration){
    clearInterval(timerInterval);
    timeLeft = duration;
    updateChrono();
    btnEndGame.style.display = 'none';

    timerInterval = setInterval(() => {
        timeLeft--;
        updateChrono();

        if(timeLeft <= 0){
            clearInterval(timerInterval);
            chronoEl.textContent = '00:00';
            btnEndGame.style.display = 'block';

            // Jouer le son coups automatiquement
            coupsAudio.currentTime = 0;
            coupsAudio.play().catch(e => console.log("Erreur lecture coups :", e));
        }
    }, 1000);
}

function updateChrono(){
    const m = Math.floor(timeLeft / 60);
    const s = timeLeft % 60;
    chronoEl.textContent = `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}

// ---------------------------
// EVENTS
// ---------------------------

// 1️⃣ Clic initial pour débloquer tous les sons
btnActivateSound.addEventListener('click', async () => {
    try { await bgMusic.play(); } catch(e){ console.log("Erreur musique :", e); }
    try { await coupsAudio.play(); coupsAudio.pause(); coupsAudio.currentTime = 0; } 
    catch(e){ console.log("Erreur preload coups :", e); }

    showPage(pages.home);
});

// 2️⃣ Jouer -> menu
btnPlay.addEventListener('click', () => showPage(pages.menu));

// 3️⃣ Choix difficulté -> lancer chrono
diffs.forEach(d => {
    d.addEventListener('click', () => {
        const sec = parseInt(d.dataset.sec);
        startTimer(sec);
        showPage(pages.game);
    });
});

// 4️⃣ Fin de partie -> menu
btnEndGame.addEventListener('click', () => {
    showPage(pages.menu);
    btnEndGame.style.display = 'none';
});
