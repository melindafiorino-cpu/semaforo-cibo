// ===== DIZIONARIO CIBI (per la ricerca a testo) =====
// livello: 0 = verde, 1 = giallo, 2 = rosso. Valutazioni indicative.
// Per aggiungere un cibo: copia una riga e cambia i valori.

const FOODS = [
  // --- VERDE ---
  { nome: "frutta fresca", alias: ["mela", "pera", "banana", "arancia", "kiwi", "fragole", "frutta"], livello: 0, nota: "Ottima, anche tutti i giorni." },
  { nome: "verdura", alias: ["insalata", "zucchine", "spinaci", "broccoli", "carote", "pomodori", "verdure"], livello: 0, nota: "Ottima, più se ne mangia meglio." },
  { nome: "legumi", alias: ["fagioli", "ceci", "lenticchie", "piselli", "fave"], livello: 0, nota: "Ottimi: fibre e proteine senza grassi saturi." },
  { nome: "minestrone", alias: ["zuppa di verdure", "passato di verdure"], livello: 0, nota: "Ottimo, attenzione solo al formaggio grattugiato sopra." },
  { nome: "pasta al pomodoro", alias: ["pasta al sugo", "spaghetti al pomodoro"], livello: 0, nota: "Va bene; meglio se integrale." },
  { nome: "pasta integrale", alias: ["spaghetti integrali"], livello: 0, nota: "Ottima, ricca di fibre." },
  { nome: "riso", alias: ["riso bianco", "riso integrale"], livello: 0, nota: "Va bene; l'integrale è ancora meglio." },
  { nome: "pane integrale", alias: ["pane ai cereali", "pane di segale"], livello: 0, nota: "Va bene, ricco di fibre." },
  { nome: "fiocchi d'avena", alias: ["avena", "porridge"], livello: 0, nota: "Ottimi: le fibre dell'avena aiutano con il colesterolo." },
  { nome: "pesce", alias: ["salmone", "sgombro", "merluzzo", "orata", "branzino", "tonno", "sardine", "alici"], livello: 0, nota: "Ottimo, meglio non fritto." },
  { nome: "pollo senza pelle", alias: ["pollo", "petto di pollo", "tacchino", "fesa di tacchino"], livello: 0, nota: "Va bene, togliendo la pelle." },
  { nome: "frutta secca", alias: ["noci", "mandorle", "nocciole", "pistacchi"], livello: 0, nota: "Fa bene, ma una manciata al giorno (circa 30 g)." },
  { nome: "olio extravergine d'oliva", alias: ["olio d'oliva", "olio evo"], livello: 0, nota: "È il condimento migliore, ma con moderazione." },
  { nome: "yogurt magro", alias: ["yogurt greco 0%", "yogurt bianco magro"], livello: 0, nota: "Va bene." },
  { nome: "latte scremato", alias: ["latte parzialmente scremato"], livello: 0, nota: "Va bene." },
  { nome: "tofu", alias: ["tempeh", "bevanda di soia", "latte di soia"], livello: 0, nota: "Va bene." },
  { nome: "sorbetto", alias: ["granita", "gelato alla frutta"], livello: 0, nota: "Va bene ogni tanto (è zuccherato)." },

  // --- GIALLO ---
  { nome: "pizza margherita", alias: ["pizza", "pizza al pomodoro"], livello: 1, nota: "Ogni tanto: la mozzarella porta grassi saturi." },
  { nome: "mozzarella", alias: ["fiordilatte", "burrata", "stracciatella"], livello: 1, nota: "Ogni tanto, porzioni piccole (burrata e stracciatella: più rara)." },
  { nome: "ricotta", alias: [], livello: 1, nota: "Ogni tanto, porzioni piccole." },
  { nome: "prosciutto crudo", alias: ["crudo", "bresaola"], livello: 1, nota: "Ogni tanto, togliendo il grasso visibile. La bresaola è più magra." },
  { nome: "prosciutto cotto", alias: ["cotto"], livello: 1, nota: "Ogni tanto, meglio quello sgrassato." },
  { nome: "uova", alias: ["uovo", "frittata", "uovo sodo"], livello: 1, nota: "Con moderazione: chiedere al medico quante a settimana." },
  { nome: "carne rossa magra", alias: ["manzo", "bistecca", "vitello", "maiale magro", "lonza"], livello: 1, nota: "Ogni tanto, tagli magri." },
  { nome: "pesto", alias: ["pesto alla genovese"], livello: 1, nota: "Ogni tanto: contiene formaggio." },
  { nome: "cioccolato fondente", alias: ["fondente"], livello: 1, nota: "Un quadratino ogni tanto." },
  { nome: "latte intero", alias: ["yogurt intero"], livello: 1, nota: "Meglio le versioni scremate o magre." },
  { nome: "pane bianco", alias: ["pane", "focaccia", "grissini", "cracker"], livello: 1, nota: "Va bene in quantità normali; la focaccia ha più grassi." },

  // --- ROSSO ---
  { nome: "burro", alias: ["margarina"], livello: 2, nota: "Meglio raramente: molto ricco di grassi saturi." },
  { nome: "strutto", alias: ["lardo"], livello: 2, nota: "Da evitare." },
  { nome: "panna", alias: ["panna da cucina", "panna montata"], livello: 2, nota: "Meglio raramente." },
  { nome: "mascarpone", alias: [], livello: 2, nota: "Meglio raramente." },
  { nome: "formaggi stagionati", alias: ["parmigiano", "grana", "pecorino", "gorgonzola", "brie", "fontina", "emmental", "formaggio"], livello: 2, nota: "Raramente e poco (una spolverata va bene)." },
  { nome: "salumi grassi", alias: ["salame", "mortadella", "pancetta", "guanciale", "coppa", "speck", "salsiccia", "wurstel", "würstel"], livello: 2, nota: "Meglio raramente." },
  { nome: "pasta alla carbonara", alias: ["carbonara"], livello: 2, nota: "Meglio raramente: guanciale, uova e pecorino." },
  { nome: "lasagne", alias: ["lasagna", "pasta al forno"], livello: 2, nota: "Meglio raramente: besciamella, formaggio e carne." },
  { nome: "pizza ai quattro formaggi", alias: ["pizza 4 formaggi", "pizza con salame", "pizza diavola"], livello: 2, nota: "Meglio raramente." },
  { nome: "fritti", alias: ["patatine fritte", "cotoletta", "frittura", "fritto misto", "crocchette", "supplì", "arancini"], livello: 2, nota: "Meglio raramente." },
  { nome: "hamburger", alias: ["cheeseburger", "panino fast food"], livello: 2, nota: "Meglio raramente." },
  { nome: "cornetto", alias: ["croissant", "brioche", "merendine", "merendina"], livello: 2, nota: "Meglio raramente: burro o grassi vegetali saturi." },
  { nome: "biscotti", alias: ["biscotti al burro", "frollini", "wafer"], livello: 2, nota: "Dipende dal pacco: meglio scansionare il codice a barre." },
  { nome: "gelato alla crema", alias: ["gelato", "gelato al cioccolato"], livello: 2, nota: "Meglio raramente (il sorbetto va meglio)." },
  { nome: "dolci con crema", alias: ["tiramisù", "torta", "cheesecake", "pasticcini", "panettone", "pandoro"], livello: 2, nota: "Meglio raramente, porzione piccola." },
  { nome: "cioccolato al latte", alias: ["cioccolato bianco", "crema di nocciole", "nutella", "snack al cioccolato"], livello: 2, nota: "Meglio raramente." },
  { nome: "olio di cocco", alias: ["olio di palma", "burro di cacao"], livello: 2, nota: "Molto ricco di grassi saturi." }
];
