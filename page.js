(() => {
const { $, $$, tx, reserve, start, hooks, still } = LUX;
/* lamp: follows the pointer, wanders by itself until someone takes it */
const L = $('.lamp'); let gx = .64, gy = .4, x = gx, y = gy, held = 0, live = true, t0 = performance.now();
const aim = e => { const r = L.getBoundingClientRect(); gx = (e.clientX - r.left) / r.width; gy = (e.clientY - r.top) / r.height; held = performance.now(); };
L.addEventListener('pointermove', aim); L.addEventListener('pointerdown', aim); L.addEventListener('touchmove', e => aim(e.touches[0]), { passive: true });
new IntersectionObserver(e => { live = e[0].isIntersecting; if (live) requestAnimationFrame(loop); }).observe(L);
function loop(t) { if (!live) return; if (!still && t - held > 2600) { const k = (t - t0) / 1000; gx = .55 + .24 * Math.sin(k * .42); gy = .44 + .22 * Math.sin(k * .61 + 1); } x += (gx - x) * .075; y += (gy - y) * .075; L.style.setProperty('--x', (x * 100).toFixed(2) + '%'); L.style.setProperty('--y', (y * 100).toFixed(2) + '%'); requestAnimationFrame(loop); }
/* tray */
const P = [['hoops', ['Gold hoops', 'أقراط ذهبية'], ['Yellow gold', 'ذهب أصفر']], ['eternity', ['Eternity ring', 'خاتم مرصّع'], ['Diamonds', 'ألماس']], ['crescent', ['Crescent', 'هلال'], ['Fine chain', 'سلسلة رفيعة']], ['drop', ['Long drop', 'قلادة متدلية'], ['Fine chain', 'سلسلة رفيعة']], ['strand', ['Double strand', 'سلسلة مزدوجة'], ['Yellow gold', 'ذهب أصفر']], ['keys', ['Little keys', 'مفاتيح صغيرة'], ['Station necklace', 'قلادة بتعليقات']], ['velvet', ['Diamond cluster', 'عنقود ألماس'], ['Rings and pendant', 'خواتم وقلادة']], ['hearts', ['Hearts', 'قلوب'], ['Station necklace', 'قلادة بتعليقات']]];
let on = [];
const list = () => P.map(p => `<button type="button" class="pc ${on.includes(p[0]) ? 'on' : ''}" data-p="${p[0]}" aria-pressed="${on.includes(p[0])}"><span class="f"><img src="media/${p[0]}.jpg" loading="lazy" alt="${tx(p[1])}"></span><b>${tx(p[1])}</b><small>${on.includes(p[0]) ? tx(['On your tray', 'على صينيتك']) : tx(p[2])}</small></button>`).join('');
const bar = () => { $('#bar').classList.toggle('on', on.length > 0); $('#barT').textContent = on.map(k => tx(P.find(p => p[0] === k)[1])).join(tx([', ', '، '])); $('#slots').innerHTML = on.slice(-5).map(k => `<img src="media/${k}.jpg" alt="">`).join(''); };
hooks.push(() => { $('#pieces').innerHTML = list(); bar(); });
$('#pieces').addEventListener('click', e => {
 const b = e.target.closest('.pc'); if (!b) return; const k = b.dataset.p, add = !on.includes(k); on = add ? [...on, k] : on.filter(z => z !== k); b.classList.toggle('on', add); b.setAttribute('aria-pressed', add); $('small', b).textContent = add ? tx(['On your tray', 'على صينيتك']) : tx(P.find(p => p[0] === k)[2]);
 if (add && !still) { const im = $('img', b), r = im.getBoundingClientRect(), f = im.cloneNode(); f.className = 'fly'; f.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`; document.body.append(f); bar(); const s = $('#slots').lastElementChild, q = $('#bar').getBoundingClientRect(); s.style.opacity = 0; f.getBoundingClientRect(); const tr = s.getBoundingClientRect(); Object.assign(f.style, { left: tr.left + 'px', top: Math.min(tr.top, innerHeight - 88) + 'px', width: '54px', height: '70px' }); setTimeout(() => { f.remove(); s.style.opacity = 1; }, 830); } else bar();
});
$('#barB').onclick = () => { const n = i => on.map(k => P.find(p => p[0] === k)[1][i]).join(i ? '، ' : ', '); reserve({ svc: on.includes('eternity') || on.includes('velvet') ? 'ring' : 'gold' }, [n(0), n(1)]); };
/* occasions */
const bs = $$('.ol button'), ps = [...$('.op').children], show = i => { bs.forEach((b, n) => b.classList.toggle('on', n === i)); ps.forEach((p, n) => p.classList.toggle('on', n === i)); }; bs.forEach((b, i) => { b.onmouseenter = () => show(i); b.onfocus = () => show(i); b.onclick = () => { show(i); reserve({ svc: ['ring', 'wed', 'gold', 'gift'][i] }); }; }); show(0);
start();
})();
