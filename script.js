const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const card = document.getElementById('card');
const nameInput = document.getElementById('name-input');
const displayName = document.getElementById('display-name');
const surpriseBtn = document.getElementById('surprise-btn');
const musicToggle = document.getElementById('music-toggle');
const themeToggle = document.getElementById('theme-toggle');
const bgMusic = document.getElementById('bg-music');
const floatingContainer = document.getElementById('floating-elements');

let particles = [];
let animationFrame;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.size = Math.random() * 5 + 2;
        this.speedX = Math.random() * 6 - 3;
        this.speedY = Math.random() * -15 - 5;
        this.gravity = 0.2;
        this.opacity = 1;
    }
    update() {
        this.speedY += this.gravity;
        this.x += this.speedX;
        this.y += this.speedY;
        this.opacity -= 0.01;
    }
    draw() {
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function createFireworks() {
    const colors = ['#ff9a9e', '#fad0c4', '#f6d365', '#a18cd1', '#84ffc9'];
    for (let i = 0; i < 50; i++) {
        const x = Math.random() * canvas.width;
        const y = canvas.height;
        const color = colors[Math.floor(Math.random() * colors.length)];
        for (let j = 0; j < 20; j++) {
            particles.push(new Particle(x, y, color));
        }
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
        if (particles[i].opacity <= 0) {
            particles.splice(i, 1);
            i--;
        }
    }
    animationFrame = requestAnimationFrame(animateParticles);
}

function createFloatingEmoji() {
    const emojis = ['🎂', '🎈', '🎉', '❤️', '✨', '🎁'];
    const emoji = document.createElement('div');
    emoji.className = 'floating-emoji';
    emoji.innerText = emojis[Math.floor(Math.random() * emojis.length)];
    emoji.style.left = Math.random() * 100 + 'vw';
    emoji.style.animationDuration = Math.random() * 3 + 2 + 's';
    floatingContainer.appendChild(emoji);
    setTimeout(() => emoji.remove(), 5000);
}

function updateCountdown() {
    const now = new Date();
    const target = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    const diff = target - now;

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / 1000 / 60) % 60);
    const s = Math.floor((diff / 1000) % 60);

    document.getElementById('days').innerText = d.toString().padStart(2, '0');
    document.getElementById('hours').innerText = h.toString().padStart(2, '0');
    document.getElementById('minutes').innerText = m.toString().padStart(2, '0');
    document.getElementById('seconds').innerText = s.toString().padStart(2, '0');
}

nameInput.addEventListener('input', (e) => {
    displayName.innerText = e.target.value || 'Celebrant!';
});

card.addEventListener('click', () => {
    card.classList.toggle('open');
    if (card.classList.contains('open')) {
        createFireworks();
    }
});

surpriseBtn.addEventListener('click', () => {
    createFireworks();
    for(let i=0; i<15; i++) setTimeout(createFloatingEmoji, i * 100);
});

musicToggle.addEventListener('click', () => {
    if (bgMusic.paused) {
        bgMusic.play();
        musicToggle.innerText = '⏸️';
    } else {
        bgMusic.pause();
        musicToggle.innerText = '🎵';
    }
});

themeToggle.addEventListener('click', () => {
    const theme = document.body.getAttribute('data-theme');
    if (theme === 'dark') {
        document.body.removeAttribute('data-theme');
    } else {
        document.body.setAttribute('data-theme', 'dark');
    }
});

setInterval(updateCountdown, 1000);
setInterval(createFloatingEmoji, 2000);
animateParticles();