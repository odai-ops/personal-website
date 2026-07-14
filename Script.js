// Terminal typing sequence
const lines = [
  { html: '<span class="prompt">odai@smart-methods</span>:~$ initiate_scan --target self', delay: 0 },
  { html: 'Loading modules... <span class="ok">done</span>', delay: 550 },
  { html: 'Scanning ports............ <span class="ok">complete</span>', delay: 1000 },
  { html: 'Checking known CVEs....... <span class="ok">0 critical found</span>', delay: 900 },
  { html: 'Reviewing configs......... <span class="warn">2 recommendations</span>', delay: 900 },
  { html: '', delay: 400 },
  { html: '<span class="prompt">status:</span> profile hardened', delay: 500 },
  { html: '<span class="prompt">identity:</span> Odai Alsheikh', delay: 400 },
  { html: '<span class="prompt">role:</span>     Cyber Security Trainee', delay: 400 },
  { html: '<span class="prompt">org:</span>      Smart Methods Company', delay: 400 },
  { html: '<span class="cursor"></span>', delay: 500 }
];

const body = document.getElementById('termBody');
let total = 0;
lines.forEach((l, i) => {
  total += l.delay;
  setTimeout(() => {
    const div = document.createElement('div');
    div.className = 'line';
    div.innerHTML = l.html;
    body.appendChild(div);
  }, total);
});

// Scroll reveal
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => io.observe(el));