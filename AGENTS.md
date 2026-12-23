---
description: Regola del progetto guide: ogni nuova guida o modifica deve aggiornare il portale GitHub Pages r-liciotti/guide (guides.json, asset condivisi, commit e push).
---

# Regola del progetto `guide` — Aggiornamento del portale

Questa regola si applica a **ogni nuova guida** e a **ogni modifica di una guida esistente** in questo repository / progetto (`guide`, ID progetto `e1e65110-6bee-47df-9ab7-5c9c38c12705`).

- **Repository locale:** `/Users/riccardo/.gemini/antigravity/scratch/guide`
- **Repository GitHub:** `https://github.com/r-liciotti/guide` (branch `main`)
- **Portale live:** `https://r-liciotti.github.io/guide/`

## 1. Per ogni nuova guida
1. Salvare il file HTML in `guide/<slug>.html` (nome in `kebab-case`). Se la guida nasce come artefatto nella conversazione, copiarla e mantenerla sincronizzata in `guide/<slug>.html`.
2. Assicurarsi che nel `<head>` siano collegati il tema condiviso, la barra di navigazione e Tailwind pubblico (sostituendo eventuali URL interni come `https://www.gstatic.com/antigravity/web/dev/tailwindcss.min.js`):
   ```html
   <link rel="stylesheet" href="../assets/theme.css" />
   <script src="../assets/guide-shell.js"></script>
   <script src="https://cdn.tailwindcss.com"></script>
   ```
3. Impostare `<body class="bg-[var(--background)] text-[var(--foreground)] antialiased m-0 p-0">` e usare le variabili CSS definite in `assets/theme.css` (`--background`, `--card`, `--border`, `--foreground`, `--muted-foreground`, `--primary`, `--chart-1`…`--chart-6`, ecc.) così la guida supporta tema chiaro e scuro.
4. Aggiungere la voce corrispondente in `guides.json`:
   ```json
   {
     "slug": "<slug>",
     "file": "guide/<slug>.html",
     "title": "Titolo della guida",
     "description": "Descrizione sintetica per la card in home.",
     "category": "Categoria",
     "color": "chart-1",
     "updated": "YYYY-MM-DD",
     "tags": ["Tag1", "Tag2"],
     "featured": false
   }
   ```

## 2. Per ogni modifica a una guida esistente
1. Applicare la modifica anche in `guide/<slug>.html` (mantenendola sincronizzata con l'eventuale artefatto di conversazione).
2. Aggiornare in `guides.json` la data `updated` (`YYYY-MM-DD`) e, se cambiano i contenuti principali, aggiornare anche `title`, `description`, `category` o `tags`.
3. Se si introducono nuove variabili CSS o nuovi script/asset condivisi, aggiungerli in `assets/theme.css` (sia in `:root` che in `:root[data-theme="dark"]`).

## 3. Verifiche obbligatorie prima del push
- Nessun URL interno `gstatic.com/antigravity` rimasto nei file.
- `guides.json` è JSON valido, ogni `file` esiste su disco e ogni `color` corrisponde a una variabile di `assets/theme.css`.
- Tutti i link relativi (`../assets/theme.css`, `../assets/guide-shell.js`) puntano a file esistenti.
- Nessun dato privato o segreto incluso (il repository è pubblico).

## 4. Pubblicazione sul portale
1. Dopo ogni nuova guida o modifica completata e verificata, aggiornare il repository con `git add`, `git commit -m "..."` e `git push origin main` (chiedendo conferma prima del push solo se l'utente non ha già richiesto la pubblicazione/aggiornamento nel turno corrente).
2. Ricordare o verificare che GitHub Pages pubblica automaticamente su `https://r-liciotti.github.io/guide/`.
