// A real shift: you actually do the job's work in short tasks (tally invoices, bill customers,
// fix an ad, help a sneaker customer, take chai orders). How well you do changes the pay and the skill.
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const inr = n => '₹' + Math.round(n).toLocaleString('en-IN');

// Each generator returns {q, sub, options:[text], answer:index, hint}
const TASKS = {
  lotus: () => {
    const amt = rnd(1200, 98000), vendor = pick(['Patel Traders', 'Sai Electricals', 'Mehta & Sons', 'Kumar Printers', 'Shree Logistics', 'Joshi Caterers']);
    const near = [amt + rnd(1, 9) * 10, amt - rnd(1, 9) * 100, amt + rnd(1, 9) * 1000].map(Math.abs);
    const opts = shuffle([amt, ...near.slice(0, 2)]);
    return { q: `Invoice #LL-${rnd(2000, 9999)} · ${vendor}`, sub: `Bill amount ${inr(amt)}. Ledger mein sahi entry chuno.`, options: opts.map(v => `${vendor} · ${inr(v)}`), answer: opts.indexOf(amt), hint: 'Amount dhyan se milao.' };
  },
  kalpana: () => {
    const lines = [['Mumbai ki raftaar, NAAW ke saath', 'Mumbai ki raftar, NAAW ke saath', 'Mumbai ki raftaar, NAW ke saath'], ['Har kadam, ek kahani', 'Har kadam, ek kahaani', 'Har kadam ek kahani!!'], ['Chai, chaska aur Mumbai', 'Chai, chaska or Mumbai', 'Chai chaska, aur Mumbai'], ['Sapne bado, kadam badhao', 'Sapne bade, kadam badhao', 'Sapne bade kadam badao']];
    const set = pick(lines), right = set[set[0].includes('bado') ? 1 : 0], opts = shuffle(set);
    return { q: 'Client ka ad headline', sub: 'Kaunsa headline bina galti ke hai? Brief: saaf, sahi spelling, brand ka naam sahi.', options: opts, answer: opts.indexOf(right), hint: 'Spelling aur brand ka naam dekho.' };
  },
  rafiq: () => {
    const items = shuffle([['Atta 5kg', 245], ['Toor dal 1kg', 168], ['Sugar 1kg', 46], ['Tea 250g', 135], ['Soap', 38], ['Milk 1L', 66], ['Rice 5kg', 390], ['Biscuits', 30]]).slice(0, rnd(2, 3));
    const total = items.reduce((s, i) => s + i[1], 0), paid = [500, 1000, 2000].find(p => p >= total) || 2000, change = paid - total;
    const opts = shuffle([change, change + 10, Math.max(0, change - 20)]);
    return { q: 'Customer ka bill', sub: items.map(i => `${i[0]} ${inr(i[1])}`).join(' + ') + ` = ? · Customer ne ${inr(paid)} diye. Kitna wapas doge?`, options: opts.map(inr), answer: opts.indexOf(change), hint: `Total ${inr(total)} hai.` };
  },
  naaw: () => {
    const shoes = [['NAAW Zari Red', 3299, 'red'], ['NAAW Neelkanth', 3499, 'blue'], ['NAAW Rooh', 3299, 'tan'], ['NAAW Kantha Blue', 2999, 'blue'], ['NAAW Kantha Tan', 2999, 'tan'], ['NAAW Zari Mocha', 3299, 'brown'], ['NAAW Chikankari Purple', 3599, 'purple']];
    const want = pick(shoes), budget = want[1] + rnd(0, 3) * 100, size = rnd(6, 11);
    const others = shuffle(shoes.filter(s => s[2] !== want[2] || s[1] > budget)).slice(0, 2), opts = shuffle([want, ...others]);
    return { q: `Customer: "Size ${size}, ${want[2]} colour, ${inr(budget)} tak"`, sub: 'Sahi pair dikhao.', options: opts.map(s => `${s[0]} · ${s[2]} · ${inr(s[1])}`), answer: opts.indexOf(want), hint: 'Colour aur budget dono milao.' };
  },
  chai: () => {
    const menu = [['Cutting chai', 12], ['Vada pav', 20], ['Poha', 30], ['Bun maska', 30], ['Samosa', 18]];
    const order = shuffle(menu).slice(0, 2).map(m => [m[0], m[1], rnd(1, 3)]), total = order.reduce((s, o) => s + o[1] * o[2], 0);
    const opts = shuffle([total, total + 6, total - 6]);
    return { q: 'Order: ' + order.map(o => `${o[2]} ${o[0]}`).join(' + '), sub: 'Customer kitna dega?', options: opts.map(inr), answer: opts.indexOf(total), hint: order.map(o => `${o[0]} ${inr(o[1])}`).join(', ') };
  },
};
const SCENE = {
  lotus: { title: 'Lotus Ledger · Accounts desk', bg: 'linear-gradient(180deg,#dfe6ea,#c9d3d8)', emoji: '🧾', chatter: ['Meera: "Month end hai, dhyan se!"', 'Colleague: "Chai break 11 baje?"', 'Boss: "GST wali file aaj chahiye."'] },
  kalpana: { title: 'Kalpana Brand Works · Studio', bg: 'linear-gradient(180deg,#2d2a3e,#1c1a29)', emoji: '🎨', chatter: ['Art director: "Font thoda bada karo."', 'Client call 4 baje hai.', 'Intern: "Moodboard ready hai!"'] },
  rafiq: { title: 'Rafiq General Store · Counter', bg: 'linear-gradient(180deg,#f3e3c3,#e2c995)', emoji: '🛒', chatter: ['Rafiq: "Udhaar mat dena!"', 'Customer: "Bhaiya jaldi karo."', 'Delivery ka phone aaya.'] },
  naaw: { title: 'NAAW Sneakers · Shop floor', bg: 'linear-gradient(180deg,#f6efe8,#ead9cc)', emoji: '👟', chatter: ['Zoya: "Try-on lounge mein le jao."', 'Customer: "Ye limited edition hai?"', 'Manager: "Aaj target 20 pairs."'] },
  chai: { title: 'Anita Tai ki Chai · Stall', bg: 'linear-gradient(180deg,#f7d9a8,#e9b871)', emoji: '☕', chatter: ['Anita Tai: "Chai ubalne do!"', 'Customer: "Ek cutting kadak."', 'Rush hour hai, jaldi!'] },
};

const CSS = `
#workday{position:fixed;inset:0;z-index:55;display:flex;align-items:center;justify-content:center;background:rgba(5,8,7,.62)}
#workday .wd{width:min(620px,92vw);border-radius:18px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.55);font:15px/1.35 system-ui,-apple-system,Segoe UI,sans-serif;color:#1b1b1b;background:#fff}
#workday .top{padding:14px 18px;display:flex;align-items:center;gap:12px;color:#fff;background:#1d3b33}
#workday .top b{font-size:16px}#workday .top small{display:block;opacity:.8}
#workday .scene{padding:16px 18px 18px}
#workday .q{font-weight:700;font-size:18px;margin:2px 0 4px}
#workday .sub{color:#444;margin-bottom:12px}
#workday .opt{display:block;width:100%;text-align:left;margin:8px 0;padding:12px 14px;border-radius:12px;border:1px solid #d4d8db;background:#fff;color:#1b1b1b;font:inherit;font-weight:600;cursor:pointer;box-shadow:none}
#workday .opt:hover{background:#f2f6f4;border-color:#1d3b33}
#workday .opt.ok{background:#d9f2e1;border-color:#2e8b57}#workday .opt.bad{background:#fbe0dc;border-color:#c0392b}
#workday .bar{height:6px;background:#e6e9eb;border-radius:3px;overflow:hidden;margin:8px 0 2px}#workday .bar i{display:block;height:100%;background:#2e8b57;transition:width .2s}
#workday .meta{display:flex;justify-content:space-between;color:#666;font-size:13px}
body.at-work #labels,body.at-work #interaction,body.at-work .hud,body.at-work .top-center,body.at-work #touch{display:none!important}
#workday.docked .scene{background:rgba(255,255,255,.97)!important}
#workday.docked{background:transparent;justify-content:flex-end;align-items:center;padding:0 22px;pointer-events:none}
#workday.docked .wd{width:min(420px,40vw);pointer-events:auto;background:rgba(255,255,255,.94);backdrop-filter:blur(8px)}
@media(max-width:760px){#workday.docked{align-items:flex-end;justify-content:center;padding:0 0 12px}#workday.docked .wd{width:94vw;max-height:58vh;overflow:auto}}
#workday .chat{margin-top:10px;font-size:13px;color:#555;font-style:italic;min-height:18px}
#workday .end{text-align:center;padding:26px 18px}
#workday .end .big{font-size:40px}
#workday button.main{margin-top:14px;padding:12px 22px;border:0;border-radius:24px;background:#1d3b33;color:#fff;font:inherit;font-weight:700;cursor:pointer}
`;

export function startShift({ company, role, rounds = 6, onDone, onQuit, docked = false }) {
  if (!document.getElementById('workdayCss')) { const s = document.createElement('style'); s.id = 'workdayCss'; s.textContent = CSS; document.head.appendChild(s); }
  const gen = TASKS[company] || TASKS.lotus, sc = SCENE[company] || SCENE.lotus;
  const el = document.createElement('div'); el.id = 'workday'; if (docked) { el.className = 'docked'; document.body.classList.add('at-work'); } document.body.appendChild(el);
  let k = 0, score = 0, timer = null, left = 0, task = null, locked = false;
  const stop = () => { clearInterval(timer); timer = null; };
  function frame(inner) { el.innerHTML = `<div class="wd"><div class="top" style="background:#1d3b33"><span style="font-size:28px">${sc.emoji}</span><div><b>${sc.title}</b><small>${role} · task ${Math.min(k + 1, rounds)}/${rounds} · sahi ${score}</small></div></div><div class="scene" style="background:${sc.bg}">${inner}</div></div>`; }
  function next() {
    if (k >= rounds) return finish();
    task = gen(); left = 15; locked = false;
    frame(`<div class="q">${task.q}</div><div class="sub">${task.sub}</div>${task.options.map((o, i) => `<button class="opt" data-i="${i}">${o}</button>`).join('')}<div class="bar"><i style="width:100%"></i></div><div class="meta"><span>⏱ <b class="t">${left}</b>s</span><span>Esc = shift chhodo</span></div><div class="chat">${pick(sc.chatter)}</div>`);
    el.querySelectorAll('.opt').forEach(b => b.onclick = () => answer(+b.dataset.i));
    stop(); timer = setInterval(() => { left -= .1; const t = el.querySelector('.t'), bar = el.querySelector('.bar i'); if (t) t.textContent = Math.max(0, Math.ceil(left)); if (bar) bar.style.width = Math.max(0, left / 15 * 100) + '%'; if (left <= 0) answer(-1); }, 100);
  }
  function answer(i) {
    if (locked) return; locked = true; stop();
    const ok = i === task.answer; if (ok) score++;
    el.querySelectorAll('.opt').forEach((b, j) => { if (j === task.answer) b.classList.add('ok'); else if (j === i) b.classList.add('bad'); });
    const c = el.querySelector('.chat'); if (c) c.textContent = ok ? 'Sahi! 👍' : (i < 0 ? 'Time khatam. ' : 'Galat. ') + task.hint;
    k++; setTimeout(next, ok ? 650 : 1500);
  }
  function finish() {
    stop(); const grade = score >= rounds - 1 ? 'great' : score >= Math.ceil(rounds / 2) ? 'ok' : 'poor';
    el.innerHTML = `<div class="wd"><div class="end"><div class="big">${grade === 'great' ? '🌟' : grade === 'ok' ? '👍' : '😕'}</div><h2 style="margin:8px 0">${score}/${rounds} kaam sahi</h2><div>${grade === 'great' ? 'Boss khush! Aaj bonus milega (+10%).' : grade === 'ok' ? 'Achha kaam. Normal salary.' : 'Kaafi galtiyan hui. Aaj 10% kam milega.'}</div><div style="color:#666;margin-top:6px">Baaki shift chal rahi hai…</div><button class="main">Shift poori karo</button></div></div>`;
    el.querySelector('.main').onclick = () => { close(); onDone(score, rounds, grade); };
  }
  function onKey(e) { if (e.code === 'Escape') { e.stopPropagation(); e.preventDefault(); close(); onQuit?.(); } }
  function close() { stop(); el.remove(); document.body.classList.remove('at-work'); document.removeEventListener('keydown', onKey, true); }
  document.addEventListener('keydown', onKey, true);
  next();
  return { close };
}
