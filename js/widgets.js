// Interaktive Diagramme und Rechner für die Lektionen
const de = (n, d = 2) => Number(n).toLocaleString('de-DE', { maximumFractionDigits: d });
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

const OSI = [
  { n: 7, name: 'Anwendung', en: 'Application', pdu: 'Daten', task: 'Schnittstelle zu den Programmen des Nutzers. Hier arbeiten die Dienste, die du direkt nutzt.', proto: 'HTTP, HTTPS, DNS, DHCP, SMTP, IMAP, POP3, FTP, SSH', dev: 'Gateway, Proxy, Firewall der Anwendungsebene' },
  { n: 6, name: 'Darstellung', en: 'Presentation', pdu: 'Daten', task: 'Bringt Daten in ein einheitliches Format: Zeichenkodierung, Kompression, Verschlüsselung.', proto: 'TLS (oft hier eingeordnet), JPEG, MPEG, UTF-8, ASCII', dev: 'Gateway' },
  { n: 5, name: 'Sitzung', en: 'Session', pdu: 'Daten', task: 'Baut Sitzungen zwischen zwei Anwendungen auf, hält sie und beendet sie.', proto: 'RPC, NetBIOS, Sitzungsverwaltung in Anwendungen', dev: 'Gateway' },
  { n: 4, name: 'Transport', en: 'Transport', pdu: 'Segment (TCP) / Datagramm (UDP)', task: 'Ende-zu-Ende-Verbindung zwischen Programmen über Ports. Zerlegt Daten in Segmente, sorgt bei TCP für Zuverlässigkeit.', proto: 'TCP, UDP', dev: 'Firewall mit Portfilter' },
  { n: 3, name: 'Vermittlung', en: 'Network', pdu: 'Paket', task: 'Logische Adressierung mit IP-Adressen und Wegwahl (Routing) zwischen Netzen.', proto: 'IPv4, IPv6, ICMP', dev: 'Router, Layer-3-Switch' },
  { n: 2, name: 'Sicherung', en: 'Data Link', pdu: 'Frame (Rahmen)', task: 'Übertragung im selben Netz mit MAC-Adressen, Fehlererkennung über Prüfsumme.', proto: 'Ethernet (IEEE 802.3), WLAN (IEEE 802.11), ARP (zwischen 2 und 3)', dev: 'Switch, Access Point, Bridge, Netzwerkkarte' },
  { n: 1, name: 'Bitübertragung', en: 'Physical', pdu: 'Bit', task: 'Überträgt Bits als elektrische Signale, Licht oder Funk. Legt Kabel, Stecker und Signale fest.', proto: 'Kupferkabel (Cat), Glasfaser, Funk, Stecker RJ45', dev: 'Hub, Repeater, Kabel, Medienkonverter' }
];

function osi(el) {
  el.innerHTML = `<div class="osi"><div class="osi-stack" role="list"></div><div class="osi-info" aria-live="polite"></div></div>
<div class="row"><button class="btn sec" data-a="send">Daten senden (Kapselung zeigen)</button></div>`;
  const stack = el.querySelector('.osi-stack'), info = el.querySelector('.osi-info');
  stack.innerHTML = OSI.map(l => `<button class="osi-l" role="listitem" data-n="${l.n}"><span class="osi-n">${l.n}</span><span>${l.name}</span><span class="osi-en">${l.en}</span></button>`).join('');
  const show = n => {
    const l = OSI.find(x => x.n === n);
    stack.querySelectorAll('.osi-l').forEach(b => b.classList.toggle('on', +b.dataset.n === n));
    info.innerHTML = `<h4>Schicht ${l.n}: ${l.name}</h4><p>${l.task}</p><dl><dt>Dateneinheit</dt><dd>${l.pdu}</dd><dt>Protokolle, Beispiele</dt><dd>${l.proto}</dd><dt>Geräte</dt><dd>${l.dev}</dd></dl>`;
  };
  stack.addEventListener('click', e => { const b = e.target.closest('.osi-l'); if (b) show(+b.dataset.n); });
  show(7);
  let busy = false;
  el.querySelector('[data-a=send]').addEventListener('click', async () => {
    if (busy) return; busy = true;
    const heads = { 4: 'TCP-Header', 3: 'IP-Header', 2: 'Ethernet-Header + Prüfsumme', 1: 'als Bits auf das Kabel' };
    for (const l of OSI) {
      show(l.n);
      const add = heads[l.n] ? `<p class="osi-cap">Beim Senden: ${l.n === 1 ? 'Der Frame geht ' : 'Es kommt hinzu: '}<b>${heads[l.n]}</b></p>` : '';
      info.insertAdjacentHTML('beforeend', add);
      await new Promise(r => setTimeout(r, reduced() ? 200 : 1100));
    }
    info.insertAdjacentHTML('beforeend', '<p class="osi-cap">Beim Empfänger läuft es umgekehrt von 1 nach 7: jede Schicht entfernt ihren Header wieder.</p>');
    busy = false;
  });
}

function transfer(el) {
  el.innerHTML = `<div class="calc"><h4>Rechner: Übertragungszeit</h4>
<div class="fields"><label>Datenmenge<input id="tf-v" type="number" min="0" step="any" value="2" inputmode="decimal"></label>
<label>Einheit<select id="tf-u"><option value="1e6">MB</option><option value="1e9" selected>GB</option><option value="1048576">MiB</option><option value="1073741824">GiB</option></select></label>
<label>Datenrate<input id="tf-r" type="number" min="0" step="any" value="100" inputmode="decimal"></label>
<label>Einheit<select id="tf-ru"><option value="1e6" selected>Mbit/s</option><option value="1e9">Gbit/s</option></select></label></div>
<ol class="steps"></ol></div>`;
  const $ = s => el.querySelector(s), out = $('.steps');
  const run = () => {
    const v = +$('#tf-v').value, u = +$('#tf-u').value, r = +$('#tf-r').value, ru = +$('#tf-ru').value;
    if (!(v > 0 && r > 0)) { out.innerHTML = '<li>Bitte positive Werte eingeben.</li>'; return; }
    const bytes = v * u, bits = bytes * 8, rate = r * ru, t = bits / rate;
    const un = $('#tf-u').selectedOptions[0].text, rn = $('#tf-ru').selectedOptions[0].text;
    const mm = Math.floor(t / 60), ss = t - mm * 60;
    out.innerHTML = `<li>${de(v)} ${un} = ${de(bytes, 0)} Byte × 8 = <b>${de(bits, 0)} Bit</b></li>
<li>${de(r)} ${rn} = <b>${de(rate, 0)} Bit/s</b></li>
<li>t = ${de(bits, 0)} ÷ ${de(rate, 0)} = <b>${de(t)} s</b>${t >= 60 ? ` = ${mm} min ${de(ss, 1)} s` : ''}</li>`;
  };
  el.addEventListener('input', run); run();
}

function power(el) {
  el.innerHTML = `<div class="calc"><h4>Rechner: Stromkosten pro Jahr</h4>
<div class="fields"><label>Leistung (W)<input id="pw-p" type="number" min="0" step="any" value="120" inputmode="decimal"></label>
<label>Stunden pro Tag<input id="pw-h" type="number" min="0" max="24" step="any" value="8" inputmode="decimal"></label>
<label>Tage pro Jahr<input id="pw-d" type="number" min="0" max="366" step="1" value="220" inputmode="numeric"></label>
<label>Preis (€/kWh)<input id="pw-c" type="number" min="0" step="any" value="0.30" inputmode="decimal"></label></div>
<ol class="steps"></ol></div>`;
  const $ = s => el.querySelector(s), out = $('.steps');
  const run = () => {
    const p = +$('#pw-p').value, h = +$('#pw-h').value, d = +$('#pw-d').value, c = +$('#pw-c').value;
    if (!(p >= 0 && h >= 0 && d >= 0 && c >= 0)) { out.innerHTML = '<li>Bitte gültige Werte eingeben.</li>'; return; }
    const hours = h * d, kwh = p / 1000 * hours, cost = kwh * c;
    out.innerHTML = `<li>Betriebsstunden: ${de(h)} h × ${de(d, 0)} = <b>${de(hours)} h</b></li>
<li>Energie: ${de(p / 1000, 4)} kW × ${de(hours)} h = <b>${de(kwh)} kWh</b></li>
<li>Kosten: ${de(kwh)} kWh × ${de(c, 4)} €/kWh = <b>${de(cost)} €</b></li>`;
  };
  el.addEventListener('input', run); run();
}

function breakeven(el) {
  el.innerHTML = `<div class="calc"><h4>Rechner: kritische Menge</h4>
<div class="fields"><label>A fix (€)<input id="be-fa" type="number" min="0" step="any" value="300" inputmode="decimal"></label>
<label>A pro Stück (€)<input id="be-va" type="number" min="0" step="any" value="0.02" inputmode="decimal"></label>
<label>B fix (€)<input id="be-fb" type="number" min="0" step="any" value="120" inputmode="decimal"></label>
<label>B pro Stück (€)<input id="be-vb" type="number" min="0" step="any" value="0.035" inputmode="decimal"></label></div>
<svg class="be-chart" role="img" aria-label="Kostenverlauf der Angebote A und B"></svg>
<ol class="steps"></ol></div>`;
  const $ = s => el.querySelector(s), out = $('.steps'), svg = $('.be-chart');
  const draw = () => {
    const fa = +$('#be-fa').value, va = +$('#be-va').value, fb = +$('#be-fb').value, vb = +$('#be-vb').value;
    const w = svg.clientWidth || 600, h = 220, pl = 56, pr = 16, pt = 16, pb = 36;
    if (![fa, va, fb, vb].every(x => x >= 0) || va === vb) {
      out.innerHTML = '<li>Die variablen Kosten müssen sich unterscheiden, sonst gibt es keinen Schnittpunkt.</li>';
      svg.innerHTML = ''; return;
    }
    const x0 = (fa - fb) / (vb - va), cost = fa + va * x0;
    const xmax = x0 > 0 ? x0 * 2 : 10000;
    const ymax = Math.max(fa + va * xmax, fb + vb * xmax) * 1.05;
    const X = x => pl + x / xmax * (w - pl - pr), Y = y => h - pb - y / ymax * (h - pt - pb);
    const css = getComputedStyle(el);
    const ink = css.getPropertyValue('--ink2').trim() || '#666', ca = css.getPropertyValue('--a').trim() || '#3b4bd8', cb = css.getPropertyValue('--b').trim() || '#d9480f';
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`); svg.setAttribute('height', h);
    let g = `<line x1="${pl}" y1="${h - pb}" x2="${w - pr}" y2="${h - pb}" stroke="${ink}" stroke-opacity=".4"/><line x1="${pl}" y1="${pt}" x2="${pl}" y2="${h - pb}" stroke="${ink}" stroke-opacity=".4"/>`;
    g += `<text x="${w - pr}" y="${h - 8}" text-anchor="end" font-size="12" fill="${ink}">Menge</text><text x="8" y="${pt + 4}" font-size="12" fill="${ink}">€</text>`;
    g += `<text x="${pl - 6}" y="${Y(ymax / 1.05) + 4}" text-anchor="end" font-size="12" fill="${ink}">${de(ymax / 1.05, 0)}</text>`;
    g += `<line x1="${X(0)}" y1="${Y(fa)}" x2="${X(xmax)}" y2="${Y(fa + va * xmax)}" stroke="${ca}" stroke-width="2.5"/>`;
    g += `<line x1="${X(0)}" y1="${Y(fb)}" x2="${X(xmax)}" y2="${Y(fb + vb * xmax)}" stroke="${cb}" stroke-width="2.5"/>`;
    g += `<text x="${X(xmax) - 4}" y="${Y(fa + va * xmax) - 8}" text-anchor="end" font-size="13" font-weight="600" fill="${ca}">A</text>`;
    g += `<text x="${X(xmax) - 4}" y="${Y(fb + vb * xmax) - 8}" text-anchor="end" font-size="13" font-weight="600" fill="${cb}">B</text>`;
    if (x0 > 0) {
      g += `<line x1="${X(x0)}" y1="${Y(cost)}" x2="${X(x0)}" y2="${h - pb}" stroke="${ink}" stroke-dasharray="4 4"/><circle cx="${X(x0)}" cy="${Y(cost)}" r="5" fill="${ink}"/>`;
      g += `<text x="${X(x0)}" y="${h - pb + 18}" text-anchor="middle" font-size="12" fill="${ink}">${de(x0, 0)}</text>`;
    }
    svg.innerHTML = g;
    const cheaperBelow = fa < fb ? 'A' : 'B', cheaperAbove = cheaperBelow === 'A' ? 'B' : 'A';
    out.innerHTML = x0 > 0
      ? `<li>(${de(fa)} − ${de(fb)}) ÷ (${de(vb, 4)} − ${de(va, 4)}) = <b>${de(x0)} Stück</b></li>
<li>Probe: A = ${de(fa)} + ${de(x0)} × ${de(va, 4)} = ${de(cost)} €, B = ${de(fb)} + ${de(x0)} × ${de(vb, 4)} = ${de(fb + vb * x0)} €</li>
<li>Unter ${de(x0, 0)} Stück ist <b>${cheaperBelow}</b> günstiger, darüber <b>${cheaperAbove}</b>.</li>`
      : `<li>Ein Angebot ist bei jeder Menge günstiger: <b>${fa + va <= fb + vb ? 'A' : 'B'}</b>.</li>`;
  };
  el.addEventListener('input', draw);
  const ro = new ResizeObserver(draw); ro.observe(svg);
  draw();
}

// Beispielprojekt für Gantt und Netzplan (FK01)
const NP = [
  { id: 'A', t: 'Anforderungen aufnehmen', d: 2, p: [] },
  { id: 'B', t: 'Hardware bestellen', d: 5, p: ['A'] },
  { id: 'C', t: 'Lizenzen beschaffen', d: 3, p: ['A'] },
  { id: 'D', t: 'Arbeitsplätze vorbereiten', d: 2, p: ['A'] },
  { id: 'E', t: 'Installation', d: 4, p: ['B', 'C'] },
  { id: 'F', t: 'Netzwerk einrichten', d: 3, p: ['D'] },
  { id: 'G', t: 'Test und Übergabe', d: 2, p: ['E', 'F'] }
];
function npCalc() {
  const r = {}; NP.forEach(v => r[v.id] = { ...v });
  NP.forEach(v => { const o = r[v.id]; o.faz = Math.max(0, ...v.p.map(p => r[p].fez)); o.fez = o.faz + v.d; });
  const end = Math.max(...NP.map(v => r[v.id].fez));
  const succ = id => NP.filter(v => v.p.includes(id)).map(v => r[v.id]);
  [...NP].reverse().forEach(v => { const o = r[v.id], s = succ(v.id); o.sez = s.length ? Math.min(...s.map(x => x.saz)) : end; o.saz = o.sez - v.d; });
  NP.forEach(v => { const o = r[v.id], s = succ(v.id); o.gp = o.saz - o.faz; o.fp = (s.length ? Math.min(...s.map(x => x.faz)) : end) - o.fez; });
  return { r, end };
}

function gantt(el) {
  const { r, end } = npCalc();
  const css = getComputedStyle(el), ink = css.getPropertyValue('--ink2').trim() || '#666', acc = css.getPropertyValue('--acc').trim() || '#3b4bd8', crit = css.getPropertyValue('--no').trim() || '#d9480f';
  el.innerHTML = `<div class="calc"><svg class="gantt" role="img" aria-label="Gantt-Diagramm des Beispielprojekts"></svg><p class="legend"><span class="lg crit"></span> kritischer Vorgang &nbsp; <span class="lg"></span> Vorgang mit Puffer &nbsp; ◆ Meilenstein</p></div>`;
  const svg = el.querySelector('svg');
  const draw = () => {
    const w = svg.clientWidth || 600, lw = Math.min(190, w * .38), rh = 30, top = 26, h = top + (NP.length + 1) * rh;
    const X = t => lw + t / (end + 1) * (w - lw - 10);
    let g = '';
    for (let t = 0; t <= end; t++) g += `<line x1="${X(t)}" y1="${top - 6}" x2="${X(t)}" y2="${h - 6}" stroke="${ink}" stroke-opacity="${t % 5 ? .12 : .3}"/>` + (w > 460 || t % 2 === 0 ? `<text x="${X(t)}" y="14" text-anchor="middle" font-size="11" fill="${ink}">${t}</text>` : '');
    NP.forEach((v, i) => {
      const o = r[v.id], y = top + i * rh, c = o.gp === 0 ? crit : acc;
      g += `<text x="4" y="${y + 18}" font-size="12.5" fill="${ink}"><tspan font-weight="700">${v.id}</tspan> ${w < 460 ? '' : v.t}</text>`;
      g += `<rect x="${X(o.faz)}" y="${y + 5}" width="${X(o.fez) - X(o.faz)}" height="${rh - 12}" rx="4" fill="${c}" opacity="${o.gp === 0 ? .9 : .55}"><title>${v.id}: Tag ${o.faz} bis ${o.fez}</title></rect>`;
      if (o.gp > 0) g += `<rect x="${X(o.fez)}" y="${y + 12}" width="${X(o.fez + o.gp) - X(o.fez)}" height="4" fill="${ink}" opacity=".35"><title>Gesamtpuffer ${o.gp}</title></rect>`;
    });
    const my = top + NP.length * rh + 14, mx = X(end);
    g += `<path d="M${mx} ${my - 8} L${mx + 8} ${my} L${mx} ${my + 8} L${mx - 8} ${my} Z" fill="${ink}"/><text x="${mx - 12}" y="${my + 4}" text-anchor="end" font-size="12" fill="${ink}">Übergabe (Tag ${end})</text>`;
    svg.setAttribute('viewBox', `0 0 ${w} ${h + 6}`); svg.setAttribute('height', h + 6); svg.innerHTML = g;
  };
  new ResizeObserver(draw).observe(svg); draw();
}

function netzplan(el) {
  const { r, end } = npCalc();
  const STEPS = [
    { t: 'Ausgangslage: Dauer und Vorgänger sind bekannt.', show: [] },
    { t: 'Schritt 1, Vorwärtsrechnung: FAZ = größter FEZ der Vorgänger, FEZ = FAZ + Dauer. Projektende: Tag ' + end + '.', show: ['faz', 'fez'] },
    { t: 'Schritt 2, Rückwärtsrechnung: SEZ = kleinster SAZ der Nachfolger, SAZ = SEZ − Dauer.', show: ['faz', 'fez', 'saz', 'sez'] },
    { t: 'Schritt 3, Puffer: GP = SAZ − FAZ, FP = kleinster FAZ der Nachfolger − FEZ.', show: ['faz', 'fez', 'saz', 'sez', 'gp', 'fp'] },
    { t: 'Schritt 4, kritischer Weg: alle Vorgänge mit GP = 0, hier A → B → E → G (' + end + ' Tage).', show: ['faz', 'fez', 'saz', 'sez', 'gp', 'fp', 'crit'] }
  ];
  let k = 0;
  el.innerHTML = `<div class="calc"><div class="np" role="img" aria-label="Netzplan des Beispielprojekts"></div><p class="np-t" aria-live="polite"></p>
<div class="row"><button class="btn sec" data-d="-1">Zurück</button><button class="btn" data-d="1">Nächster Schritt</button></div></div>`;
  const box = el.querySelector('.np'), txt = el.querySelector('.np-t');
  const cols = [['A'], ['B', 'C', 'D'], ['E', 'F'], ['G']];
  const node = (id, sh) => { const o = r[id], v = x => sh.includes(x) ? o[x] : ''; const c = sh.includes('crit') && o.gp === 0 ? ' crit' : '';
    return `<div class="nk${c}"><div class="nk3"><span>${v('faz')}</span><span></span><span>${v('fez')}</span></div><div class="nkm"><b>${id}</b> ${o.t}<br><small>D = ${o.d} · Vorg.: ${o.p.join(', ') || '–'}</small></div><div class="nk3"><span>${v('saz')}</span><span>${sh.includes('gp') ? 'GP ' + o.gp + ' | FP ' + o.fp : ''}</span><span>${v('sez')}</span></div></div>`; };
  const draw = () => {
    const sh = STEPS[k].show;
    box.innerHTML = `<p class="legend">Knoten: oben FAZ und FEZ, unten SAZ, Puffer und SEZ. Orange umrandet: kritischer Weg.</p><div class="np-cols">` + cols.map(c => `<div class="np-col">${c.map(id => node(id, sh)).join('')}</div>`).join('<div class="np-arr" aria-hidden="true">→</div>') + '</div>';
    txt.textContent = `${k + 1}/${STEPS.length}: ${STEPS[k].t}`;
    el.querySelector('[data-d="-1"]').disabled = k === 0; el.querySelector('[data-d="1"]').disabled = k === STEPS.length - 1;
  };
  el.querySelectorAll('[data-d]').forEach(b => b.addEventListener('click', () => { k = Math.max(0, Math.min(STEPS.length - 1, k + +b.dataset.d)); draw(); }));
  draw();
}

const ALL = { osi, transfer, power, breakeven, gantt, netzplan };
export function mountWidgets(root) {
  root.querySelectorAll('.widget[data-w]').forEach(el => { const f = ALL[el.dataset.w]; if (f && !el.dataset.on) { el.dataset.on = 1; f(el); } });
}
