// The sleepy footer cat: click it to wake it up for a moment.
import { el } from './utils.js';

const MESSAGES = [
  'mrrp?',
  'purrrrr...',
  '5 more minutes...',
  '*yawn*',
  'meow!',
  'did you connect GND?',
  'low-power mode',
  'check your wiring!',
  'zzz... pinMode... zzz',
  'try delay(1000)',
  'it works on my breadboard',
  'pet detected: HIGH',
];

const AWAKE_MS = 2400;
const HEARTS = 3;

function spawnHearts(cat) {
  for (let i = 0; i < HEARTS; i += 1) {
    const heart = el('span', 'cat-cameo__heart');
    heart.setAttribute('aria-hidden', 'true');
    heart.style.setProperty('--x', `${25 + Math.random() * 45}%`);
    heart.style.setProperty('--drift', `${Math.round((Math.random() - 0.5) * 40)}px`);
    heart.style.setProperty('--delay', `${i * 120}ms`);
    heart.addEventListener('animationend', () => heart.remove());
    cat.append(heart);
  }
}

export function initCat() {
  const cat = document.querySelector('[data-cat]');
  if (!cat) return;

  const bubble = cat.querySelector('[data-cat-bubble]');
  let pets = 0;
  let lastMessage = -1;
  let sleepTimer;

  cat.addEventListener('click', () => {
    pets += 1;

    // Every 10th pet gets a special thank-you, otherwise a random line (never the same twice in a row)
    if (pets % 10 === 0) {
      bubble.textContent = `${pets} pets! thank you <3`;
    } else {
      let next;
      do {
        next = Math.floor(Math.random() * MESSAGES.length);
      } while (next === lastMessage);
      lastMessage = next;
      bubble.textContent = MESSAGES[next];
    }

    // Restart the hop animation even if the cat is already awake
    cat.classList.remove('is-awake');
    void cat.offsetWidth;
    cat.classList.add('is-awake');
    spawnHearts(cat);

    clearTimeout(sleepTimer);
    sleepTimer = setTimeout(() => cat.classList.remove('is-awake'), AWAKE_MS);
  });
}
