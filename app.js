// ===== LOGICA DELL'APP =====
// Usa CONFIG (config.js) e FOODS (foods.js).

const ETICHETTE = [
  { cls: "verde",  testo: "🟢 Va bene, anche spesso" },
  { cls: "giallo", testo: "🟡 Ogni tanto, porzioni piccole" },
  { cls: "rosso",  testo: "🔴 Meglio raramente" }
];

// ---------- Valutazione a regole ----------
function valuta({ saturi, trans, fibre, ingredienti }) {
  let livello = null;
  const motivi = [];
  const fmt = (n) => String(Math.round(n * 10) / 10).replace(".", ",");

  if (saturi != null && !isNaN(saturi)) {
    if (saturi <= CONFIG.saturi.verde) { livello = 0; motivi.push(`Grassi saturi bassi: ${fmt(saturi)} g per 100 g`); }
    else if (saturi <= CONFIG.saturi.rosso) { livello = 1; motivi.push(`Grassi saturi medi: ${fmt(saturi)} g per 100 g`); }
    else { livello = 2; motivi.push(`Grassi saturi alti: ${fmt(saturi)} g per 100 g`); }
  }

  if (trans != null && !isNaN(trans) && trans > CONFIG.transMax) {
    livello = 2; motivi.push(`Contiene grassi trans: ${fmt(trans)} g per 100 g`);
  }

  // Tolgo le negazioni ("non idrogenati", "ungehärtet", "nicht gehärtet")
  const ing = (ingredienti || "").toLowerCase()
    .replace(/non\s+idrogenat\w*/g, " ")
    .replace(/(un|nicht\s+)geh(ä|ae)rtet\w*/g, " ");
  if (ing.trim()) {
    const rossi = CONFIG.ingredientiRossi.filter((p) => ing.includes(p));
    const gialli = CONFIG.ingredientiGialli.filter((p) => ing.includes(p));
    if (rossi.length) { livello = 2; motivi.push(`Negli ingredienti: grassi idrogenati (gehärtet)`); }
    if (gialli.length) {
      livello = Math.max(livello ?? 0, 1);
      motivi.push(`Negli ingredienti: ${gialli.join(", ")}`);
    }
    if (livello == null) livello = 0; // solo ingredienti, nessun segnale
  }

  if (fibre != null && !isNaN(fibre) && fibre >= CONFIG.fibreAlte) {
    motivi.push(`👍 Ricco di fibre: ${fmt(fibre)} g per 100 g`);
  }

  return { livello, motivi };
}

// ---------- Mostrare il risultato ----------
function mostraRisultato(titolo, { livello, motivi }, extra) {
  const box = document.getElementById("risultato");
  box.innerHTML = "";
  box.className = "risultato";
  const h = document.createElement("h2");
  h.textContent = titolo || "Risultato";
  box.appendChild(h);

  const badge = document.createElement("div");
  if (livello == null) {
    badge.className = "badge grigio";
    badge.textContent = "⚪ Dati insufficienti: prova con la foto della tabella";
  } else {
    badge.className = "badge " + ETICHETTE[livello].cls;
    badge.textContent = ETICHETTE[livello].testo;
  }
  box.appendChild(badge);

  const ul = document.createElement("ul");
  [...motivi, ...(extra ? [extra] : [])].forEach((m) => {
    const li = document.createElement("li"); li.textContent = m; ul.appendChild(li);
  });
  box.appendChild(ul);
  box.scrollIntoView({ behavior: "smooth" });
}

function messaggio(testo) {
  const box = document.getElementById("risultato");
  box.className = "risultato";
  box.innerHTML = "";
  const p = document.createElement("p"); p.textContent = testo; box.appendChild(p);
}

// ---------- Schede (tab) ----------
document.querySelectorAll(".tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((b) => b.classList.remove("attiva"));
    document.querySelectorAll(".pannello").forEach((p) => p.classList.remove("attivo"));
    btn.classList.add("attiva");
    document.getElementById(btn.dataset.pannello).classList.add("attivo");
    fermaScanner();
  });
});

// ---------- 1) Codice a barre ----------
let scanner = null;

async function avviaScanner() {
  if (scanner) return;
  scanner = new Html5Qrcode("reader", {
    formatsToSupport: [
      Html5QrcodeSupportedFormats.EAN_13, Html5QrcodeSupportedFormats.EAN_8,
      Html5QrcodeSupportedFormats.UPC_A, Html5QrcodeSupportedFormats.UPC_E
    ],
    experimentalFeatures: { useBarCodeDetectorIfSupported: true },
    verbose: false
  });
  try {
    await scanner.start(
      { facingMode: "environment" },
      { fps: 10, qrbox: { width: 260, height: 140 } },
      async (codice) => { await fermaScanner(); cercaEAN(codice); },
      () => {}
    );
  } catch (e) {
    scanner = null;
    messaggio("Non riesco ad aprire la fotocamera. Controlla i permessi, oppure scrivi il codice a mano.");
  }
}

async function fermaScanner() {
  if (scanner) {
    try { await scanner.stop(); } catch (e) {}
    scanner = null;
  }
}

async function cercaEAN(ean) {
  ean = String(ean).replace(/\D/g, "");
  if (ean.length < 8) { messaggio("Codice non valido."); return; }
  messaggio("Cerco il prodotto " + ean + "…");
  const campi = "product_name,product_name_it,product_name_de,brands,nutriments,ingredients_text_it,ingredients_text_de,ingredients_text";
  try {
    const r = await fetch(`https://world.openfoodfacts.org/api/v2/product/${ean}.json?fields=${campi}`);
    const d = await r.json();
    if (d.status !== 1 || !d.product) {
      messaggio("Prodotto non trovato nel database. Usa la scheda 📷 Foto con la tabella nutrizionale.");
      return;
    }
    const p = d.product, n = p.nutriments || {};
    const num = (v) => (v === undefined || v === "" ? null : parseFloat(v));
    const ris = valuta({
      saturi: num(n["saturated-fat_100g"]),
      trans: num(n["trans-fat_100g"]),
      fibre: num(n["fiber_100g"]),
      // tutte le lingue disponibili insieme: le parole chiave sono IT + DE
      ingredienti: [p.ingredients_text_it, p.ingredients_text_de, p.ingredients_text].filter(Boolean).join(" | ")
    });
    const nome = [p.product_name_it || p.product_name_de || p.product_name, p.brands].filter(Boolean).join(" – ");
    mostraRisultato(nome || "Prodotto " + ean, ris, "Dati da Open Food Facts: se sembrano strani, controlla l'etichetta.");
  } catch (e) {
    messaggio("Errore di connessione. Riprova o usa la scheda 📷 Foto.");
  }
}

document.getElementById("btnScan").addEventListener("click", avviaScanner);
document.getElementById("btnEAN").addEventListener("click", () => {
  fermaScanner(); cercaEAN(document.getElementById("eanManuale").value);
});

// ---------- 2) Foto della tabella (OCR) ----------
function numeroDopo(testo, regex) {
  const m = testo.match(regex);
  return m ? parseFloat(m[1].replace(",", ".")) : null;
}

function leggiTabella(testoGrezzo) {
  // Tolgo i grassi INsaturi / UNgesättigte, che altrimenti verrebbero scambiati per saturi
  const t = testoGrezzo.toLowerCase().replace(/\s+/g, " ")
    .replace(/\w*insatur\w*/g, " ")
    .replace(/\w*unges(ä|a|ae)ttig\w*/g, " ");
  const N = "[^0-9]{0,30}(\\d+(?:[.,]\\d+)?)";
  return {
    saturi: numeroDopo(t, new RegExp("(?:satur|ges(?:ä|a|ae)ttig)\\w*" + N)),
    trans:  numeroDopo(t, new RegExp("trans\\w*" + N)),
    fibre:  numeroDopo(t, new RegExp("(?:fibr|ballast)\\w*" + N))
  };
}

document.getElementById("foto").addEventListener("change", async (ev) => {
  const file = ev.target.files[0];
  if (!file) return;
  const stato = document.getElementById("statoOCR");
  stato.textContent = "Leggo la foto… (la prima volta ci mette un po')";
  try {
    const { data } = await Tesseract.recognize(file, "deu+ita", {
      logger: (m) => { if (m.status === "recognizing text") stato.textContent = `Leggo la foto… ${Math.round(m.progress * 100)}%`; }
    });
    const v = leggiTabella(data.text);
    document.getElementById("vSaturi").value = v.saturi ?? "";
    document.getElementById("vTrans").value = v.trans ?? "";
    document.getElementById("vFibre").value = v.fibre ?? "";
    stato.textContent = "Controlla i numeri letti (per 100 g) e correggi se serve, poi premi Valuta.";
    document.getElementById("conferma").hidden = false;
  } catch (e) {
    stato.textContent = "Non sono riuscita a leggere la foto. Inserisci i valori a mano qui sotto.";
    document.getElementById("conferma").hidden = false;
  }
});

document.getElementById("btnValutaFoto").addEventListener("click", () => {
  const val = (id) => { const s = document.getElementById(id).value.replace(",", "."); return s === "" ? null : parseFloat(s); };
  const ris = valuta({
    saturi: val("vSaturi"), trans: val("vTrans"), fibre: val("vFibre"),
    ingredienti: document.getElementById("vIngredienti").value
  });
  mostraRisultato("Dalla tabella", ris);
});

// ---------- 3) Testo libero ----------
const fuse = new Fuse(FOODS, { keys: ["nome", "alias"], threshold: 0.35, ignoreLocation: true });

document.getElementById("btnTesto").addEventListener("click", () => {
  const q = document.getElementById("testoCibo").value.trim();
  if (!q) return;
  const trovati = fuse.search(q).slice(0, 3);
  if (!trovati.length) {
    messaggio("Non conosco questo cibo. Prova con un nome più semplice, o usa il codice a barre.");
    return;
  }
  const box = document.getElementById("risultato");
  box.className = "risultato"; box.innerHTML = "";
  trovati.forEach(({ item }) => {
    const card = document.createElement("div"); card.className = "carta";
    const h = document.createElement("h3"); h.textContent = item.nome;
    const b = document.createElement("div");
    b.className = "badge " + ETICHETTE[item.livello].cls; b.textContent = ETICHETTE[item.livello].testo;
    const p = document.createElement("p"); p.textContent = item.nota;
    card.append(h, b, p); box.appendChild(card);
  });
  box.scrollIntoView({ behavior: "smooth" });
});
document.getElementById("testoCibo").addEventListener("keydown", (e) => {
  if (e.key === "Enter") document.getElementById("btnTesto").click();
});

// ---------- Service worker (funzionamento offline) ----------
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js");
}
