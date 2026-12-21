// =========================================================
//  SITO CAMPIONATO PES 6
//  Qui non c'è niente da modificare: i dati stanno in dati.js
// =========================================================

// Colori delle linee nel grafico "Andamento"
const COLORI_SQUADRE = {
  bari: "#e53935", cagliari: "#8e244d", fiorentina: "#6a2c91", genoa: "#455a64",
  inter: "#0d47a1", juventus: "#111111", lazio: "#4fc3f7", napoli: "#0288d1",
  parma: "#f9a825", reggina: "#a1887f", roma: "#ef6c00", sampdoria: "#2e7d32",
  atalanta: "#1e40af", bologna: "#b71c1c", cesena: "#111111", empoli: "#29b6f6",
  hellasverona: "#f9a825", milan: "#e53935", monza: "#c2185b", palermo: "#f06292",
  perugia: "#6d4c41", sassuolo: "#2e7d32", torino: "#7b1f2b", udinese: "#9e9e9e",
  venezia: "#ef6c00", wedevis: "#00897b",
};
const COLORI_RISERVA = ["#00897b", "#c2185b", "#5d4037", "#7cb342", "#3949ab", "#f4511e", "#6d4c41", "#00acc1"];

const R = STAGIONE.risorse || "../img/";
const percorso = {
  logo: (s) => R + SQUADRE[s].logo,
  maglia: (s, tipo) => `${R}kits/${STAGIONE.cartella}/${SQUADRE[s].maglie}-${tipo}.png`,
  pallone: (p) => `${R}balls/${STAGIONE.cartella}/${p}.png`,
  stadio: (p) => `${R}stadiums/${fotoStadio(p.stadio || p.casa)}-${p.meteo || "giorno-sereno"}.png`,
};

// Le foto dello stadio si chiamano come la squadra, salvo "fotoStadio" in SQUADRE (es. il Milan usa quelle dell'Inter)
const fotoStadio = (s) => (SQUADRE[s] && SQUADRE[s].fotoStadio) || s;
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const nome = (s) => (SQUADRE[s] ? SQUADRE[s].nome : s);
const giocata = (p) => Array.isArray(p.gol);
const colore = (s, i) => (SQUADRE[s] && SQUADRE[s].colore) || COLORI_SQUADRE[s] || COLORI_RISERVA[i % COLORI_RISERVA.length];
const meteoTesto = (m) => ({ "giorno-sereno": "Giorno · sereno", "giorno-pioggia": "Giorno · pioggia", "notte-sereno": "Notte · sereno", "notte-pioggia": "Notte · pioggia" }[m] || "");

// ---------- Calcoli ----------
const SIGLE = Object.keys(SQUADRE);
const giornateGiocate = GIORNATE.filter((g) => g.partite.some(giocata)).map((g) => g.numero);
const ultimaGiornata = giornateGiocate.length ? Math.max(...giornateGiocate) : 0;
const prossimaGiornata = GIORNATE.find((g) => g.partite.some((p) => !giocata(p)));

function classificaFinoA(numero) {
  const t = {};
  SIGLE.forEach((s) => (t[s] = { sigla: s, pti: 0, g: 0, v: 0, n: 0, p: 0, gf: 0, gs: 0, esiti: [] }));
  GIORNATE.filter((g) => g.numero <= numero).forEach((g) =>
    g.partite.filter(giocata).forEach((p) => {
      [[p.casa, p.gol[0], p.gol[1]], [p.ospite, p.gol[1], p.gol[0]]].forEach(([s, f, a]) => {
        const x = t[s];
        if (!x) return;
        x.g++; x.gf += f; x.gs += a;
        if (f > a) { x.v++; x.pti += 3; x.esiti.push("V"); }
        else if (f === a) { x.n++; x.pti += 1; x.esiti.push("N"); }
        else { x.p++; x.esiti.push("P"); }
      });
    })
  );
  return Object.values(t)
    .map((x) => ({ ...x, dr: x.gf - x.gs }))
    .sort((a, b) => b.pti - a.pti || b.dr - a.dr || b.gf - a.gf || nome(a.sigla).localeCompare(nome(b.sigla)));
}

// Posizione di ogni squadra dopo ogni giornata giocata
const storicoPosizioni = {};
SIGLE.forEach((s) => (storicoPosizioni[s] = []));
giornateGiocate.forEach((n) => classificaFinoA(n).forEach((x, i) => storicoPosizioni[x.sigla].push(i + 1)));

function leggiMarcatore(testo) {
  const m = String(testo).trim().match(/^(.*?)\s*(\d+(?:\+\d+)?)'?$/);
  return m ? { nome: m[1].trim(), minuto: m[2] } : { nome: String(testo).trim(), minuto: "" };
}
const eAutorete = (n) => /^autorete$|^aut\.?$|^autogol$/i.test(n);

function classificaMarcatori() {
  const m = {};
  GIORNATE.forEach((g) => g.partite.filter(giocata).forEach((p) => {
    [[p.marcatoriCasa, p.casa], [p.marcatoriOspite, p.ospite]].forEach(([lista, s]) => (lista || []).forEach((txt) => {
      const { nome: n, minuto } = leggiMarcatore(txt);
      if (!n || eAutorete(n)) return;
      const k = n + "|" + s;
      if (!m[k]) m[k] = { nome: n, sigla: s, gol: 0, minuti: [] };
      m[k].gol++; m[k].minuti.push(minuto + "'");
    }));
  }));
  return Object.values(m).sort((a, b) => b.gol - a.gol || a.nome.localeCompare(b.nome));
}

function partiteDi(s) {
  const out = [];
  GIORNATE.forEach((g) => g.partite.forEach((p) => { if (p.casa === s || p.ospite === s) out.push({ numero: g.numero, p }); }));
  return out;
}

// ---------- Pezzi di interfaccia ----------
function htmlForma(esiti) {
  const ultimi = esiti.slice(-5);
  const vuoti = Array(5 - ultimi.length).fill('<span class="vuoto"></span>');
  return `<span class="forma" title="Ultime 5, la più recente a destra">${vuoti.join("")}${ultimi.map((e) => `<span class="${e}">${e}</span>`).join("")}</span>`;
}

function htmlSquadra(s) {
  return `<a class="cella-squadra" href="#squadra/${s}"><img src="${percorso.logo(s)}" alt=""><span>${esc(nome(s))}</span></a>`;
}

function htmlTabellaClassifica(numero) {
  const c = classificaFinoA(numero);
  const precedente = giornateGiocate.filter((n) => n < numero).pop();
  const posPrima = {};
  if (precedente) classificaFinoA(precedente).forEach((x, i) => (posPrima[x.sigla] = i + 1));
  const righe = c.map((x, i) => {
    let freccia = '<td class="var ugu">–</td>';
    if (posPrima[x.sigla]) {
      const d = posPrima[x.sigla] - (i + 1);
      if (d > 0) freccia = `<td class="var su" title="Guadagnate ${d} posizioni">▲${d}</td>`;
      if (d < 0) freccia = `<td class="var giu" title="Perse ${-d} posizioni">▼${-d}</td>`;
    }
    return `<tr>
      <td class="pos">${i + 1}</td>${freccia}
      <td class="sx">${htmlSquadra(x.sigla)}</td>
      <td class="pti">${x.pti}</td><td>${x.g}</td><td>${x.v}</td><td>${x.n}</td><td>${x.p}</td>
      <td class="nasc-mobile">${x.gf}</td><td class="nasc-mobile">${x.gs}</td><td>${x.dr > 0 ? "+" + x.dr : x.dr}</td>
      <td>${htmlForma(x.esiti)}</td>
    </tr>`;
  }).join("");
  return `<div class="scheda-card scorri"><table class="tabella">
    <thead><tr><th>Pos</th><th></th><th class="sx">Squadra</th><th>Pti</th><th>G</th><th>V</th><th>N</th><th>P</th>
    <th class="nasc-mobile">GF</th><th class="nasc-mobile">GS</th><th>DR</th><th>Forma</th></tr></thead>
    <tbody>${righe}</tbody></table></div>`;
}

function htmlProssima() {
  if (!prossimaGiornata) return "";
  const card = prossimaGiornata.partite.map((p) => {
    const g = giocata(p);
    return `<a class="prossima-partita ${g ? "prossima-giocata" : ""}" href="#risultati/${prossimaGiornata.numero}" style="background-image:url('${percorso.stadio(p)}')">
      <div class="prossima-dentro">
        <div class="prossima-stadio">${esc(p.note || SQUADRE[p.stadio || p.casa].stadio)}${p.meteo ? `<br><span class="prossima-meteo">${meteoTesto(p.meteo)}</span>` : ""}</div>
        <div class="prossima-squadre">
          <div class="prossima-squadra"><img src="${percorso.logo(p.casa)}" alt="">${esc(nome(p.casa))}</div>
          <div class="prossima-vs">${g ? p.gol[0] + " - " + p.gol[1] : "VS"}</div>
          <div class="prossima-squadra"><img src="${percorso.logo(p.ospite)}" alt="">${esc(nome(p.ospite))}</div>
        </div>
      </div></a>`;
  }).join("");
  const inCorso = prossimaGiornata.partite.some(giocata);
  return `<h2 class="sezione">${inCorso ? "Giornata in corso" : "Prossima giornata"} · ${prossimaGiornata.numero}ª</h2><div class="prossima">${card}</div>`;
}

function htmlPartita(p) {
  const g = giocata(p);
  const marcatori = (lista, lato) => (lista || []).map((t) => {
    const { nome: n, minuto } = leggiMarcatore(t);
    const testo = eAutorete(n) ? "Autorete" : esc(n);
    return lato === "casa" ? `${testo} ${minuto}'` : `${minuto}' ${testo}`;
  }).join("<br>");
  const dettagli = g ? `
      <div class="marcatori">
        <div class="marcatore casa">${marcatori(p.marcatoriCasa, "casa")}</div>
        <div class="marcatore ospite">${marcatori(p.marcatoriOspite, "ospite")}</div>
      </div>
      <div class="divise">
        ${p.maglie ? `<img class="divisa" loading="lazy" src="${percorso.maglia(p.casa, p.maglie[0])}" alt="">` : ""}
        ${p.pallone ? `<img class="pallone" loading="lazy" src="${percorso.pallone(p.pallone)}" alt="">` : ""}
        ${p.maglie ? `<img class="divisa" loading="lazy" src="${percorso.maglia(p.ospite, p.maglie[1])}" alt="">` : ""}
      </div>` : "";
  return `<div class="partita ${g ? "" : "da-giocare"}">
    <div class="titolo-partita">
      <div class="logo-blocco"><img class="logo-squadra" src="${percorso.logo(p.casa)}" alt="${esc(nome(p.casa))}"></div>
      <div class="nome-squadra">${esc(nome(p.casa))}</div>
      <div class="punteggio">${g ? p.gol[0] + " - " + p.gol[1] : "da giocare"}</div>
      <div class="nome-squadra">${esc(nome(p.ospite))}</div>
      <div class="logo-blocco"><img class="logo-squadra" src="${percorso.logo(p.ospite)}" alt="${esc(nome(p.ospite))}"></div>
    </div>
    <div class="dettagli" style="background-image:url('${percorso.stadio(p)}')">
      <div class="overlay">${dettagli}<div class="note">${esc(p.note || SQUADRE[p.stadio || p.casa].stadio)}</div></div>
    </div>
  </div>`;
}

// ---------- Pagine ----------
const pagine = {
  classifica() {
    if (!giornateGiocate.length) {
      return `${htmlProssima()}<h2 class="sezione">Classifica</h2>${htmlTabellaClassifica(0)}
        <div class="legenda">Nessuna partita giocata finora.</div>`;
    }
    const opzioni = giornateGiocate.slice().reverse().map((n) => `<option value="${n}">dopo la ${n}ª giornata</option>`).join("");
    return `${htmlProssima()}
      <h2 class="sezione">Classifica
        <span class="extra"><label for="sel-giornata">Mostra</label><select id="sel-giornata">${opzioni}</select></span>
      </h2>
      <div id="box-classifica">${htmlTabellaClassifica(ultimaGiornata)}</div>
      <div class="legenda">▲▼ posizioni guadagnate o perse rispetto alla giornata precedente · Forma: ultime 5 partite, la più recente a destra</div>`;
  },

  risultati(numero) {
    if (!GIORNATE.length) return `<h2 class="sezione">Risultati</h2><div class="scheda-card vuoto-msg">Il calendario non è ancora stato inserito.</div>`;
    const n = Number(numero) || (prossimaGiornata && prossimaGiornata.partite.some(giocata) ? prossimaGiornata.numero : ultimaGiornata || 1);
    const g = GIORNATE.find((x) => x.numero === n) || GIORNATE[0];
    const bottoni = GIORNATE.map((x) => {
      const fatta = x.partite.some(giocata);
      return `<button data-g="${x.numero}" class="${x.numero === g.numero ? "attivo" : ""} ${fatta ? "" : "dagiocare"}">${x.numero}</button>`;
    }).join("");
    return `<h2 class="sezione">Risultati</h2>
      <div class="selettore-giornate" aria-label="Scegli la giornata">${bottoni}</div>
      <p class="giornata-titolo">${g.numero}ª giornata</p>
      <div id="lista-partite">${g.partite.map(htmlPartita).join("")}</div>
      <div class="legenda">Tocca una partita per vedere marcatori, divise e stadio.</div>`;
  },

  marcatori() {
    const lista = classificaMarcatori();
    if (!lista.length) return `<h2 class="sezione">Marcatori</h2><div class="scheda-card vuoto-msg">Nessun marcatore inserito.</div>`;
    const max = lista[0].gol;
    const top = lista.filter((x) => x.gol === max);
    const podio = top.slice(0, 4).map((x) => `<a class="podio-card" href="#squadra/${x.sigla}">
        <img src="${percorso.logo(x.sigla)}" alt=""><div><div class="podio-nome">${esc(x.nome)}</div><div class="podio-squadra">${esc(nome(x.sigla))}</div></div>
        <div class="podio-gol">${x.gol}</div></a>`).join("");
    let pos = 0, prec = null;
    const righe = lista.map((x, i) => {
      if (x.gol !== prec) { pos = i + 1; prec = x.gol; }
      return `<tr><td class="pos">${pos}</td><td class="sx"><b>${esc(x.nome)}</b></td><td class="sx">${htmlSquadra(x.sigla)}</td>
        <td class="pti">${x.gol}</td><td class="nasc-mobile"><div class="barra"><div style="width:${(x.gol / max) * 100}%"></div></div></td>
        <td class="sx nasc-mobile minuti">${x.minuti.join(", ")}</td></tr>`;
    }).join("");
    const autoreti = GIORNATE.reduce((t, g) => t + g.partite.filter(giocata).reduce((a, p) =>
      a + [...(p.marcatoriCasa || []), ...(p.marcatoriOspite || [])].filter((m) => eAutorete(leggiMarcatore(m).nome)).length, 0), 0);
    return `<h2 class="sezione">Capocannonier${top.length > 1 ? "i" : "e"}</h2><div class="podio">${podio}</div>
      <h2 class="sezione">Classifica marcatori</h2>
      <div class="scheda-card scorri"><table class="tabella"><thead><tr><th>Pos</th><th class="sx">Giocatore</th><th class="sx">Squadra</th><th>Gol</th><th class="nasc-mobile"></th><th class="sx nasc-mobile">Minuti</th></tr></thead>
      <tbody>${righe}</tbody></table></div>
      ${autoreti ? `<div class="legenda">Autoreti (non conteggiate): ${autoreti}</div>` : ""}`;
  },

  andamento() {
    const chip = SIGLE.slice().sort((a, b) => nome(a).localeCompare(nome(b))).map((s) =>
      `<button data-s="${s}"><img src="${percorso.logo(s)}" alt=""><i style="background:${colore(s, SIGLE.indexOf(s))}"></i>${esc(nome(s))}</button>`).join("");
    const intest = giornateGiocate.map((n) => `<th>${n}ª</th>`).join("");
    const ordine = classificaFinoA(ultimaGiornata).map((x) => x.sigla);
    const righe = ordine.map((s) => `<tr><td class="sx">${htmlSquadra(s)}</td>${storicoPosizioni[s].map((p) => `<td class="${p === 1 ? "p1" : ""}">${p}</td>`).join("")}</tr>`).join("");
    return `<h2 class="sezione">Andamento della classifica</h2>
      <div class="grafico-box"><div class="grafico" id="grafico">${svgAndamento(SIGLE)}</div></div>
      <div class="chip-squadre" id="chip">${chip}</div>
      <div class="legenda">Tocca una o più squadre per evidenziarle. Tocca di nuovo per toglierle.</div>
      <h2 class="sezione">Posizione giornata per giornata</h2>
      <div class="scheda-card scorri"><table class="tabella griglia-pos"><thead><tr><th class="sx">Squadra</th>${intest}</tr></thead><tbody>${righe}</tbody></table></div>`;
  },

  squadre() {
    const elenco = SIGLE.slice().sort((a, b) => nome(a).localeCompare(nome(b)))
      .map((s) => `<a href="#squadra/${s}"><img src="${percorso.logo(s)}" alt="">${esc(nome(s))}</a>`).join("");
    return `<h2 class="sezione">Squadre</h2><div class="elenco-squadre">${elenco}</div>`;
  },

  squadra(s) {
    if (!SQUADRE[s]) return pagine.squadre();
    const c = classificaFinoA(ultimaGiornata);
    const pos = c.findIndex((x) => x.sigla === s) + 1;
    const x = c[pos - 1];
    const partite = partiteDi(s);
    const giocate = partite.filter(({ p }) => giocata(p));
    const casa = giocate.filter(({ p }) => p.casa === s);
    const pti = (lista) => lista.reduce((t, { p }) => {
      const [f, a] = p.casa === s ? p.gol : [p.gol[1], p.gol[0]];
      return t + (f > a ? 3 : f === a ? 1 : 0);
    }, 0);
    const inviolate = giocate.filter(({ p }) => (p.casa === s ? p.gol[1] : p.gol[0]) === 0).length;
    const meteoStadio = (casa[0] && casa[0].p.meteo) || "giorno-sereno";

    const righe = partite.map(({ numero, p }) => {
      const g = giocata(p);
      let esito = "";
      if (g) {
        const [f, a] = p.casa === s ? p.gol : [p.gol[1], p.gol[0]];
        const e = f > a ? "V" : f === a ? "N" : "P";
        esito = `<span class="esito ${e}">${e}</span>`;
      }
      return `<a class="riga-partita" href="#risultati/${numero}">
        <span class="g">${numero}ª</span>
        <span class="casa ${p.casa === s ? "io" : ""}">${esc(nome(p.casa))}</span>
        <span class="ris ${g ? "" : "dg"}">${g ? p.gol[0] + " - " + p.gol[1] : "–"}</span>
        <span class="${p.ospite === s ? "io" : ""}">${esc(nome(p.ospite))}</span>${esito}</a>`;
    }).join("");

    const marcatori = classificaMarcatori().filter((m) => m.sigla === s);
    const righeMarc = marcatori.length
      ? marcatori.map((m) => `<tr><td class="sx"><b>${esc(m.nome)}</b></td><td class="pti">${m.gol}</td><td class="sx minuti">${m.minuti.join(", ")}</td></tr>`).join("")
      : `<tr><td class="vuoto-msg" colspan="3">Nessun gol ancora</td></tr>`;

    const maglie = [];
    giocate.forEach(({ p }) => {
      if (!p.maglie) return;
      const tipo = p.casa === s ? p.maglie[0] : p.maglie[1];
      const m = maglie.find((y) => y.tipo === tipo);
      if (m) m.volte++; else maglie.push({ tipo, volte: 1 });
    });
    const htmlMaglie = maglie.length ? maglie.map((m) =>
      `<figure><img loading="lazy" src="${percorso.maglia(s, m.tipo)}" alt="">${esc(m.tipo)} · ${m.volte}×</figure>`).join("") : `<div class="vuoto-msg">Nessuna partita giocata</div>`;

    return `<a class="indietro" href="#squadre">← Tutte le squadre</a>
      <div class="squadra-hero" style="background-image:url('${R}stadiums/${fotoStadio(s)}-${meteoStadio}.png')">
        <div class="squadra-hero-dentro">
          <img class="logo" src="${percorso.logo(s)}" alt="">
          <div><h2>${esc(nome(s))}</h2><div class="stadio">${esc(SQUADRE[s].stadio)}</div><div style="margin-top:8px">${htmlForma(x.esiti)}</div></div>
          <div class="posizione"><b>${pos}ª</b>in classifica</div>
        </div>
      </div>
      <div class="numeri">
        <div class="numero"><small>Punti</small><b>${x.pti}</b></div>
        <div class="numero"><small>V · N · P</small><b>${x.v} · ${x.n} · ${x.p}</b></div>
        <div class="numero"><small>Gol fatti / subiti</small><b>${x.gf} / ${x.gs}</b></div>
        <div class="numero"><small>Punti casa / trasferta</small><b>${pti(casa)} / ${pti(giocate) - pti(casa)}</b></div>
        <div class="numero"><small>Porta inviolata</small><b>${inviolate}</b></div>
      </div>
      <h2 class="sezione">Andamento</h2>
      <div class="grafico-box"><div class="grafico filtro">${svgAndamento([s], true)}</div></div>
      <div class="due-colonne">
        <div><h2 class="sezione">Partite</h2><div class="scheda-card lista-partite">${righe}</div></div>
        <div>
          <h2 class="sezione">Marcatori</h2>
          <div class="scheda-card"><table class="tabella"><tbody>${righeMarc}</tbody></table></div>
          <h2 class="sezione">Divise usate</h2>
          <div class="scheda-card maglie-usate">${htmlMaglie}</div>
        </div>
      </div>`;
  },
};

// Grafico a linee delle posizioni (1 in alto)
function svgAndamento(sigle, singola) {
  const n = giornateGiocate.length;
  const tot = SIGLE.length;
  if (!n) return `<div class="vuoto-msg">Nessuna giornata giocata</div>`;
  const stretto = window.innerWidth < 600;
  const W = stretto ? 400 : 900, H = singola ? (stretto ? 200 : 220) : (stretto ? 460 : 420);
  const sx = stretto ? 28 : 40, dx = stretto ? 36 : 50, su = 16, giu = 30;
  const X = (i) => (n === 1 ? (sx + W - dx) / 2 : sx + (i * (W - sx - dx)) / (n - 1));
  const Y = (p) => su + ((p - 1) * (H - su - giu)) / (tot - 1);
  let assi = "";
  for (let p = 1; p <= tot; p++) {
    if (singola && p !== 1 && p !== tot && (p % 3 !== 0 || tot - p < 2)) continue;
    assi += `<line x1="${sx}" x2="${W - dx}" y1="${Y(p)}" y2="${Y(p)}" stroke="#eee"/><text x="${sx - 10}" y="${Y(p) + 4}" text-anchor="end">${p}</text>`;
  }
  giornateGiocate.forEach((g, i) => (assi += `<text x="${X(i)}" y="${H - 8}" text-anchor="middle">${g}ª</text>`));
  const serie = sigle.map((s) => {
    const c = colore(s, SIGLE.indexOf(s));
    const pts = storicoPosizioni[s].map((p, i) => `${X(i)},${Y(p)}`).join(" ");
    const ultimo = storicoPosizioni[s][n - 1];
    const punti = storicoPosizioni[s].map((p, i) => `<circle class="punto" cx="${X(i)}" cy="${Y(p)}" r="${singola ? 5 : 4}" fill="#fff" stroke="${c}" stroke-width="2.5"><title>${esc(nome(s))}: ${p}ª dopo la ${giornateGiocate[i]}ª giornata</title></circle>`).join("");
    const etich = singola ? `<text x="${X(n - 1) + 10}" y="${Y(ultimo) + 4}" style="fill:${c};font-family:DINNextBold">${ultimo}ª</text>`
      : `<image href="${percorso.logo(s)}" x="${X(n - 1) + 10}" y="${Y(ultimo) - 11}" width="22" height="22"/>`;
    return `<g class="serie ${singola ? "evidenziata" : ""}" data-s="${s}"><polyline class="linea" points="${pts}" stroke="${c}"/>${punti}${etich}</g>`;
  }).join("");
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Posizione in classifica giornata per giornata">${assi}${serie}</svg>`;
}

// ---------- Navigazione ----------
function mostra() {
  const [scheda, arg] = (location.hash.replace("#", "") || "classifica").split("/");
  const fn = pagine[scheda] || pagine.classifica;
  document.getElementById("contenuto").innerHTML = fn(arg);
  const attiva = scheda === "squadra" ? "squadre" : pagine[scheda] ? scheda : "classifica";
  document.querySelectorAll(".schede a").forEach((a) => a.classList.toggle("attiva", a.dataset.scheda === attiva));
  collega(scheda);
}

function collega(scheda) {
  const sel = document.getElementById("sel-giornata");
  if (sel) sel.addEventListener("change", () => (document.getElementById("box-classifica").innerHTML = htmlTabellaClassifica(Number(sel.value))));

  document.querySelectorAll(".selettore-giornate button").forEach((b) =>
    b.addEventListener("click", () => (location.hash = "risultati/" + b.dataset.g)));

  document.querySelectorAll(".partita").forEach((el) =>
    el.addEventListener("click", () => el.classList.toggle("aperta")));

  const chip = document.getElementById("chip");
  if (chip) {
    const graf = document.getElementById("grafico");
    const scelte = new Set();
    chip.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => {
      const s = b.dataset.s;
      scelte.has(s) ? scelte.delete(s) : scelte.add(s);
      b.classList.toggle("attivo", scelte.has(s));
      b.setAttribute("aria-pressed", scelte.has(s));
      graf.classList.toggle("filtro", scelte.size > 0);
      graf.querySelectorAll(".serie").forEach((g) => {
        g.classList.toggle("evidenziata", scelte.has(g.dataset.s));
        if (scelte.has(g.dataset.s)) g.parentNode.appendChild(g);
      });
    }));
  }
  window.scrollTo(0, 0);
}

// ---------- Avvio ----------
document.getElementById("titolo").textContent = STAGIONE.titolo;
document.getElementById("sottotitolo").textContent = STAGIONE.sottotitolo;
document.title = `${STAGIONE.titolo} - ${STAGIONE.sottotitolo}`;
const logoComp = document.getElementById("logo-competizione");
if (STAGIONE.logo) { logoComp.onerror = () => logoComp.remove(); logoComp.src = R + STAGIONE.logo; } else logoComp.remove();
const totale = STAGIONE.giornateTotali || GIORNATE.length;
document.getElementById("stato-giornata").innerHTML = `Giornata ${ultimaGiornata}<br><small>di ${totale}</small>`;
document.getElementById("piede-giornata").textContent = `${STAGIONE.titolo} ${STAGIONE.sottotitolo} · ` +
  (ultimaGiornata ? `aggiornato alla ${ultimaGiornata}ª giornata` : "in attesa della prima giornata");

// Menu per passare da un campionato all'altro (elenco in competizioni.js)
const navCamp = document.getElementById("campionati");
if (navCamp && typeof COMPETIZIONI !== "undefined" && COMPETIZIONI.length > 1) {
  const qui = decodeURIComponent(location.pathname.split("/").pop());
  navCamp.innerHTML = COMPETIZIONI.map((c) =>
    `<a href="${c.pagina}" class="${c.pagina === qui ? "attivo" : ""}">${esc(c.nome)}<small>${esc(c.stagione)}</small></a>`).join("");
} else if (navCamp) navCamp.remove();
window.addEventListener("hashchange", mostra);
let eraStretto = window.innerWidth < 600;
window.addEventListener("resize", () => {
  const ora = window.innerWidth < 600;
  if (ora !== eraStretto && document.querySelector(".grafico")) { eraStretto = ora; mostra(); }
  eraStretto = ora;
});
mostra();
