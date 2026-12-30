// Add your real registration numbers here. They appear on the site only when filled in.
const REGISTRATION = { 'SECP incorporation no.': '', 'PSEB registration no.': '' };

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

const reg = $('#reg');
Object.entries(REGISTRATION).filter(([, v]) => v).forEach(([k, v]) => {
    const s = document.createElement('span'); s.textContent = k + ': ' + v; reg.append(s); reg.hidden = false;
});

const tech = ['React', 'Node.js', 'Python', 'Flutter', 'Laravel', 'Firebase', 'AWS', 'PostgreSQL', 'Figma', 'Docker'];
$('#mt').innerHTML = [...tech, ...tech].map(t => `<span>${t}</span>`).join('');

const menu = $('#menu'), burger = $('#bg');
const setMenu = o => { menu.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); };
burger.onclick = () => setMenu(!menu.classList.contains('open'));
menu.onclick = () => setMenu(false);

addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    $('#pg').style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
}, { passive: true });

if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }));
    $$('h2, .ledger li, .steps li, .three div, blockquote, form').forEach(e => { e.classList.add('rv'); io.observe(e); });
    const spy = new IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting) $$('#menu a').forEach(a => a.classList.toggle('act', a.hash === '#' + e.target.id));
    }), { rootMargin: '-45% 0px -50% 0px' });
    $$('section[id]').forEach(s => spy.observe(s));
}

$('#f').addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(e.target);
    const text = `Name: ${d.get('name')}\nContact: ${d.get('contact')}\nService: ${d.get('service')}\n\n${d.get('msg')}`;
    if (e.submitter && e.submitter.value === 'mail') {
        location.href = 'mailto:ahtshamelahi6660@gmail.com?subject=Consultation request&body=' + encodeURIComponent(text);
        $('#ok').textContent = 'Your email app should open. Press send there to reach us.';
    } else {
        window.open('https://wa.me/923350846196?text=' + encodeURIComponent(text), '_blank', 'noopener');
        $('#ok').textContent = 'WhatsApp should open. Press send there to reach us.';
    }
});

(() => {
    const c = $('#cv'), x = c.getContext('2d');
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w, h, P = [], visible = true;
    const m = { x: -999, y: -999 };
    c.parentNode.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); m.x = e.clientX - r.left; m.y = e.clientY - r.top; });
    c.parentNode.addEventListener('pointerleave', () => { m.x = m.y = -999; });
    const size = () => {
        w = c.clientWidth; h = c.clientHeight; c.width = w; c.height = h;
        P = Array.from({ length: Math.min(70, Math.round(w * h / 14000)) }, () =>
            ({ x: Math.random() * w, y: Math.random() * h, a: (Math.random() - .5) * .35, b: (Math.random() - .5) * .35 }));
    };
    const draw = () => {
        if (visible) {
            x.clearRect(0, 0, w, h);
            P.forEach((p, i) => {
                p.x += p.a; p.y += p.b;
                const md = Math.hypot(p.x - m.x, p.y - m.y);
                if (md && md < 110) { p.x += (p.x - m.x) / md; p.y += (p.y - m.y) / md; }
                if (p.x < 0 || p.x > w) p.a *= -1;
                if (p.y < 0 || p.y > h) p.b *= -1;
                x.fillStyle = '#e0a91f'; x.beginPath(); x.arc(p.x, p.y, 2.2, 0, 7); x.fill();
                P.slice(i + 1).forEach(q => {
                    const d = Math.hypot(p.x - q.x, p.y - q.y);
                    if (d < 110) { x.strokeStyle = `rgba(29,43,100,${.2 * (1 - d / 110)})`; x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(q.x, q.y); x.stroke(); }
                });
            });
        }
        if (!still) requestAnimationFrame(draw);
    };
    let last = innerWidth;
    addEventListener('resize', () => { if (innerWidth !== last) { last = innerWidth; size(); if (still) draw(); } });
    if ('IntersectionObserver' in window) new IntersectionObserver(e => visible = e[0].isIntersecting).observe(c);
    size(); draw();
})();

const words = ['Healthcare', 'Education', 'Agriculture', 'eCommerce'], stages = ['Planning', 'Designing', 'Building', 'Testing', 'Deploying'];
let wi = 0, si = 0;
setInterval(() => {
    const r = $('#rot'); r.style.opacity = 0;
    setTimeout(() => { r.textContent = words[wi = (wi + 1) % words.length]; r.style.opacity = 1; }, 300);
}, 2600);
setInterval(() => { $('#stt').textContent = stages[si = (si + 1) % stages.length]; }, 1800);