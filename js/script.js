document.querySelectorAll('[data-av]').forEach(i => i.addEventListener('change', () => { const f = i.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { const l = i.parentNode; l.querySelector('img')?.remove(); const m = document.createElement('img'); m.src = r.result; m.alt = ''; l.prepend(m) }; r.readAsDataURL(f) }));
const mn = document.getElementById('menu'); document.getElementById('bg').onclick = () => mn.classList.toggle('open'); mn.onclick = () => mn.classList.remove('open');
if (window.gsap) {
    gsap.from('.hx', { opacity: 0, y: 26, duration: .8, stagger: .12, ease: 'power3.out' });
    document.querySelectorAll('[data-n]').forEach(el => { const o = { v: 0 }, n = +el.dataset.n; gsap.to(o, { v: n, duration: 1.6, delay: .6, ease: 'power2.out', onUpdate: () => el.textContent = Math.round(o.v) }) })
}
else document.querySelectorAll('[data-n]').forEach(el => el.textContent = el.dataset.n);

document.documentElement.classList.add('js');
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const pg = $('#pg'), up = $('#up'), hd = $('header');
addEventListener('scroll', () => { const d = document.documentElement; pg.style.width = (scrollY / Math.max(1, d.scrollHeight - innerHeight) * 100) + '%'; hd.classList.toggle('sc', scrollY > 10); up.classList.toggle('show', scrollY > 600) }, { passive: true });
up.onclick = () => scrollTo({ top: 0, behavior: 'smooth' });
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: .12 });
$$('.rv').forEach(e => io.observe(e));
const lk = $$('#menu a'); const so = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) lk.forEach(a => a.classList.toggle('act', a.getAttribute('href') === '#' + e.target.id)) }), { rootMargin: '-45% 0px -50% 0px' }); $$('main section[id]').forEach(s => so.observe(s));
const W = ['Healthcare', 'Education', 'Agriculture', 'eCommerce']; let wi = 0; const rt = $('#rot');
setInterval(() => { rt.style.opacity = 0; setTimeout(() => { wi = (wi + 1) % W.length; rt.textContent = W[wi]; rt.style.opacity = 1 }, 300) }, 2600);
$$('.tilt').forEach(c => { c.addEventListener('mousemove', e => { const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; c.style.transform = `perspective(700px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)` }); c.addEventListener('mouseleave', () => c.style.transform = '') });
const ST = [['Consult', 'We listen to your idea, your users and your goals, then agree what success looks like.'], ['Plan', 'We map features, design the screens and give you a clear timeline and cost.'], ['Build', 'Our engineers build in short cycles and show you working progress along the way.'], ['Launch and support', 'We test, launch and stay with you after release with updates and support.']];
const sp = $('#stp'); const show = i => { $$('.st').forEach((b, k) => b.classList.toggle('on', k === i)); sp.innerHTML = '<h3>' + ST[i][0] + '</h3><p>' + ST[i][1] + '</p>' }; show(0);
$$('.st').forEach((b, i) => b.onclick = () => show(i));
const tt = $('#toast'); const note = m => { tt.textContent = m; tt.classList.add('show'); setTimeout(() => tt.classList.remove('show'), 2200) };
$$('[data-c]').forEach(b => b.onclick = () => { (navigator.clipboard ? navigator.clipboard.writeText(b.dataset.c) : Promise.reject()).then(() => note('Copied: ' + b.dataset.c), () => note('Select and copy: ' + b.dataset.c)) });

(function () {
    const cv = document.getElementById('cv'); if (!cv) return; const x = cv.getContext('2d'), box = cv.parentNode, m = { x: -999, y: -999 }; let w, h, P = [];
    const rs = () => { const r = box.getBoundingClientRect(), d = devicePixelRatio || 1; w = r.width; h = r.height; cv.width = w * d; cv.height = h * d; x.setTransform(d, 0, 0, d, 0, 0); P = Array.from({ length: Math.round(w * h / 6500) }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .45, vy: (Math.random() - .5) * .45, r: 1.6 + Math.random() * 2, c: Math.random() < .35 ? '#1d2b64' : '#d9a21b' })) };
    rs(); addEventListener('resize', rs);
    box.addEventListener('mousemove', e => { const r = box.getBoundingClientRect(); m.x = e.clientX - r.left; m.y = e.clientY - r.top }); box.addEventListener('mouseleave', () => m.x = -999);
    const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
    const line = (a, b, c) => { x.strokeStyle = c; x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke() };
    function f() {
        x.clearRect(0, 0, w, h);
        for (const p of P) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > w) p.vx *= -1; if (p.y < 0 || p.y > h) p.vy *= -1; const dx = p.x - m.x, dy = p.y - m.y, d = Math.hypot(dx, dy) || 1; if (d < 110) { p.x += dx / d * 1.3; p.y += dy / d * 1.3 } }
        for (let i = 0; i < P.length; i++) {
            const a = P[i]; for (let k = i + 1; k < P.length; k++) { const b = P[k], d = Math.hypot(a.x - b.x, a.y - b.y); if (d < 95) line(a, b, 'rgba(168,124,7,' + (.25 * (1 - d / 95)) + ')') }
            const dm = Math.hypot(a.x - m.x, a.y - m.y); if (dm < 150) line(a, m, 'rgba(29,43,100,' + (.45 * (1 - dm / 150)) + ')');
            x.fillStyle = a.c; x.beginPath(); x.arc(a.x, a.y, a.r, 0, 7); x.fill()
        }
        if (!still) requestAnimationFrame(f)
    }
    f()
})();
const S = ['Planning', 'Designing', 'Building', 'Testing', 'Deploying']; let si = 0; const stt = document.getElementById('stt'); if (stt) setInterval(() => { si = (si + 1) % S.length; stt.textContent = S[si] }, 1800);