# Le mie guide tecniche

Raccolta di guide HTML interattive con animazioni e simulatori, pubblicata su GitHub Pages:

**https://r-liciotti.github.io/guide/**

## Struttura

```text
.
├── index.html          # Hub navigabile con ricerca, filtri e tema chiaro/scuro
├── guides.json         # Indice delle guide visualizzato in home
├── assets/
│   ├── theme.css       # Variabili CSS condivise (light/dark) e barra di navigazione
│   └── guide-shell.js  # Barra superiore ("← Tutte le guide") e switch tema
└── guide/              # Singole guide HTML autonome
```

## Aggiungere una nuova guida

1. Metti il file HTML in `guide/<nome-guida>.html`.
2. Nel `<head>` della guida, collega il tema e la barra condivisa (e usa Tailwind pubblico al posto di eventuali URL interni di Antigravity):
   ```html
   <link rel="stylesheet" href="../assets/theme.css" />
   <script src="../assets/guide-shell.js"></script>
   <script src="https://cdn.tailwindcss.com"></script>
   ```
3. Aggiungi una voce in `guides.json`:
   ```json
   {
     "slug": "nome-guida",
     "file": "guide/nome-guida.html",
     "title": "Titolo della guida",
     "description": "Breve descrizione mostrata nella card.",
     "category": "AI & LLM",
     "color": "chart-1",
     "updated": "2026-12-23",
     "tags": ["Tag1", "Tag2"],
     "featured": false
   }
   ```
4. Fai commit e push su `main`: GitHub Pages aggiorna il sito automaticamente in pochi secondi.
