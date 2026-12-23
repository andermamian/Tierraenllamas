// Extrae todas las líneas habladas del juego → /tmp/vozgen/lines.json
import * as D from '/home/claude/tierraenllamas/web/src/data.js';
import { voiceKey, BARKS } from '/home/claude/tierraenllamas/web/src/voices.js';
const out = new Map();
const add = (spk, text, ctx) => { if (!text) return; let fx = null; let t = text.trim();
  const m = t.match(/^\((radio|radio privada|radio interceptada|megáfono|televisión|celular|llamada|herido|silencio de radio y avanzar)\)\s*/i);
  if (m) { const k = m[1].toLowerCase(); fx = /radio|celular|llamada/.test(k) ? 'radio' : k === 'megáfono' ? 'megafono' : k === 'televisión' ? 'tv' : null; t = t.slice(m[0].length); }
  if (!t || /^\(.*\)$/.test(t)) return;
  const key = voiceKey(spk, text); if (!out.has(key)) out.set(key, { key, spk, text: t, fx, ctx }); };
for (const [camp, levels] of [['g', D.levelsFor('guerrillero')], ['s', D.levelsFor('soldado')]]) {
  for (const L of levels) {
    (L.brief || []).forEach(([s, t]) => add(s, t, camp));
    (L.outro || []).forEach(([s, t]) => add(s, t, camp));
    if (L.choice) { add(L.choice.who, L.choice.text, camp); L.choice.opts.forEach(o => add(camp === 's' ? 'JUGADOR_S' : 'JUGADOR_G', o.t, camp)); }
  }
}
for (const E of [D.ENDINGS, D.ENDINGS_SOLDADO]) for (const e of Object.values(E)) e.text.forEach(t => add('Narrador', t, 'fin'));
for (const o of D.OPERATIONS) { add('Narrador', o.summary, 'op'); const G = o.game || {}; [...(G.brief || []), ...(G.intro || [])].forEach(x => Array.isArray(x) ? add(x[0], x[1], 'op') : null); }
for (const [grp, cats] of Object.entries(BARKS)) for (const [cat, list] of Object.entries(cats)) list.forEach((t, i) => add('BARK_' + grp, t, 'bark'));
const arr = [...out.values()];
const fs = await import('fs'); fs.writeFileSync('/tmp/vozgen/lines.json', JSON.stringify(arr, null, 1));
const bySpk = {}; arr.forEach(a => bySpk[a.spk] = (bySpk[a.spk] || 0) + 1);
console.log(arr.length, bySpk, arr.reduce((s, a) => s + a.text.length, 0), 'chars');
