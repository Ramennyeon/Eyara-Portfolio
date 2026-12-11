'use strict';

const bio = document.querySelector('.bio');
const topics = [...bio.querySelectorAll('.bio-topic')];
let pinnedTopic = null;
let leaveTimer;

// Hover previews a topic; clicking keeps it open.
function showTopic(selectedTopic) {
    bio.classList.toggle('has-topic', Boolean(selectedTopic));
    for (const topic of topics) {
        const active = topic === selectedTopic;
        topic.classList.toggle('is-open', active);
        topic.querySelector('button').setAttribute('aria-expanded', String(active));
        topic.querySelector('.bio-panel').setAttribute('aria-hidden', String(!active));
    }
}

function enterTopic(topic) {
    clearTimeout(leaveTimer);
    showTopic(topic);
}

function leaveTopic() {
    clearTimeout(leaveTimer);
    leaveTimer = setTimeout(() => showTopic(pinnedTopic), 180);
}

function resetTopics() {
    clearTimeout(leaveTimer);
    pinnedTopic = null;
    showTopic(null);
}

for (const topic of topics) {
    const trigger = topic.querySelector('button');
    const panel = topic.querySelector('.bio-panel');
    for (const element of [trigger, panel]) {
        element.addEventListener('pointerenter', event => {
            if (event.pointerType !== 'touch') enterTopic(topic);
        });
        element.addEventListener('pointerleave', leaveTopic);
    }
    trigger.addEventListener('focus', () => enterTopic(topic));
    trigger.addEventListener('blur', leaveTopic);
    trigger.addEventListener('click', () => {
        clearTimeout(leaveTimer);
        pinnedTopic = pinnedTopic === topic ? null : topic;
        showTopic(pinnedTopic);
    });
}
showTopic(null);
document.addEventListener('keydown', event => {
    if (event.key === 'Escape') resetTopics();
});
document.addEventListener('click', event => {
    if (!event.target.closest('.bio-topic')) resetTopics();
});

// Small moon parallax and hidden message.
const moon = document.querySelector('.moon');
if (!reduceMotion) {
    document.addEventListener('pointermove', event => {
        moon.style.setProperty('--moon-dx', `${(event.clientX / innerWidth - 0.5) * 14}px`);
        moon.style.setProperty('--moon-dy', `${(event.clientY / innerHeight - 0.5) * 14}px`);
    }, { passive: true });
}
let moonClicks = 0;
moon.addEventListener('click', () => {
    if (++moonClicks !== 5) return;
    moonClicks = 0;
    const message = document.createElement('div');
    message.className = 'secret-message';
    message.setAttribute('role', 'status');
    message.textContent = '✦ Hidden constellation discovered! Curiosity begins every adventure.';
    document.querySelector('main').append(message);
    setTimeout(() => message.remove(), 4500);
});
