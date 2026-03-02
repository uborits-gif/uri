const hero = document.getElementById('hero');
const trail = document.getElementById('trail');

const photos = [
  'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1521119989659-a83eee488004?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1520813792240-56fc4a3765a7?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1542206395-9feb3edaa68d?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1506863530036-1efeddceb993?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1557053910-d9eadeed1c58?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1529946179074-87642f6204d9?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1525134479668-1bee5c7c6845?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1525873765963-8931ab571545?auto=format&fit=crop&w=700&q=80',
];

let index = 0;
let lastX = Number.NaN;
let lastY = Number.NaN;

function spawn(x, y) {
  const item = document.createElement('span');
  item.className = 'trail__item';
  item.style.left = `${x}px`;
  item.style.top = `${y}px`;
  item.style.setProperty('--rot', `${(Math.random() * 16 - 8).toFixed(1)}deg`);
  item.style.backgroundImage = `url(${photos[index % photos.length]})`;
  trail.appendChild(item);

  requestAnimationFrame(() => item.classList.add('is-visible'));

  setTimeout(() => {
    item.style.opacity = '0';
    item.style.transform = 'translate(-50%, -50%) scale(0.78)';
  }, 620);

  setTimeout(() => item.remove(), 1050);

  index += 1;
}

hero.addEventListener('pointermove', (event) => {
  const rect = hero.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  if (Number.isNaN(lastX) || Number.isNaN(lastY)) {
    spawn(x, y);
    lastX = x;
    lastY = y;
    return;
  }

  const distance = Math.hypot(x - lastX, y - lastY);
  if (distance > 18) {
    spawn(x, y);
    lastX = x;
    lastY = y;
  }
});
