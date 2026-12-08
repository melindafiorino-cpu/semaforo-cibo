// ===== CONFIGURAZIONE =====
// Qui si cambiano le soglie SENZA toccare il resto del codice.
// Le soglie vanno confermate dal medico o dal dietologo.

const CONFIG = {
  // Grassi saturi in grammi per 100 g (soglie a semaforo FSA UK)
  saturi: { verde: 1.5, rosso: 5 },   // <= 1,5 verde · 1,5–5 giallo · > 5 rosso

  // Grassi trans per 100 g: sopra questo valore -> rosso
  transMax: 0.1,

  // Fibre per 100 g: da questo valore in su = "ricco di fibre" (definizione UE)
  fibreAlte: 6,

  // Parole nella lista ingredienti (minuscolo, basta una parte della parola)
  // Italiano + tedesco. "non idrogenati" / "ungehärtet" vengono ignorati.
  ingredientiRossi: ["idrogenat", "gehärtet", "gehaertet"],
  ingredientiGialli: [
    // italiano
    "palma", "palmisti", "cocco", "strutto", "lardo", "sego",
    "burro", "panna", "grasso animale", "grassi vegetali",
    // tedesco
    "palm", "kokos", "schmalz", "speck", "talg", "butter", "sahne", "rahm",
    "tierisches fett", "pflanzliches fett", "pflanzliche fette", "pflanzenfett"
  ]
};
