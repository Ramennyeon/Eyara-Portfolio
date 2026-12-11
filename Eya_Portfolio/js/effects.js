'use strict';

// Background stars and cursor particles.
const sky = document.querySelector('.sky');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const stars = [];

if (sky) {
    for (let i = 0; i < 48; i++) {
        const star = document.createElement('span');
        star.className = 'star';
        star.textContent = i % 9 === 0 ? '✦' : '·';
        const x = (i * 37.71) % 100;
        const y = (i * 19.43) % 86;
        star.style.left = `${x}%`;
        star.style.top = `${y}%`;
        star.style.setProperty('--size', `${i % 9 === 0 ? 13 : 7 + i % 5}px`);
        star.style.setProperty('--duration', `${2 + i % 4}s`);
        star.style.setProperty('--delay', `${-(i % 7)}s`);
        sky.append(star);
        stars.push({ x, y });
    }
    const shootingStar = document.createElement('span');
    shootingStar.className = 'shoot';
    sky.append(shootingStar);
}

if (!reduceMotion && matchMedia('(pointer: fine)').matches) {
    let lastParticle = 0;
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    const interactiveSky = !document.body.classList.contains('home-page') && sky && context;
    if (interactiveSky) {
        canvas.className = 'sky-connections';
        sky.append(canvas);
    }
    document.addEventListener('pointermove', event => {
        if (interactiveSky) {
            if (canvas.width !== innerWidth || canvas.height !== innerHeight) {
                canvas.width = innerWidth;
                canvas.height = innerHeight;
            }
            context.clearRect(0, 0, canvas.width, canvas.height);
            for (const star of stars) {
                const x = star.x * canvas.width / 100;
                const y = star.y * canvas.height / 100;
                const distance = Math.hypot(x - event.clientX, y - event.clientY);
                if (distance > 110) continue;
                context.strokeStyle = `rgba(233,201,148,${0.45 * (1 - distance / 110)})`;
                context.beginPath();
                context.moveTo(x, y);
                context.lineTo(event.clientX, event.clientY);
                context.stroke();
            }
        }
        if (performance.now() - lastParticle < 75) return;
        lastParticle = performance.now();
        const particle = document.createElement('span');
        particle.className = 'trail';
        particle.textContent = '✧';
        particle.style.left = `${event.clientX + 7}px`;
        particle.style.top = `${event.clientY + 7}px`;
        document.body.append(particle);
        setTimeout(() => particle.remove(), 700);
    }, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => {
        if (interactiveSky) context.clearRect(0, 0, canvas.width, canvas.height);
    });
}
