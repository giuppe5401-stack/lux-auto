# Landing Page • Autosalone

Landing page elegante, accattivante e **SEO-ready** per un autosalone italiano.  
Contiene HTML/CSS/JS accessibili e responsivi, meta tag, Open Graph, JSON-LD (`AutoDealer`), e sezioni pronte per essere compilate.

## Struttura
```
autosalone-landing/
├── index.html
├── assets/
│   ├── css/styles.css
│   ├── js/main.js
│   └── img/ (placeholder)
├── site.webmanifest
├── robots.txt
├── sitemap.xml
├── 404.html
├── .nojekyll
└── README.md
```

## Istruzioni • GitHub Pages
1. Crea un nuovo repository su GitHub (es. `autosalone-landing`).
2. Carica tutti i file di questa cartella (mantieni la struttura).
3. Vai su **Settings → Pages**:
   - Source: `Deploy from a branch`
   - Branch: `main` (o `master`), cartella `/root`
4. Attendi l’URL pubblicato (es. `https://tuoutente.github.io/autosalone-landing/`).

> **Nota**: il file `.nojekyll` evita che GitHub Pages ignori cartelle che iniziano con `_` (non usate qui, ma utile).

## Personalizzazione rapida
- In `index.html`: sostituisci
  - `[Nome Autosalone]`, `[Indirizzo]`, `[Città]`, contatti e P.IVA
  - `og:image` con un’immagine reale (1200×630)
- Nel blocco `ld+json`: aggiorna `name`, `url`, `telephone`, `address`, `openingHours`.
- In `assets/img/`: sostituisci i placeholder con immagini ottimizzate **WebP**.
- In `sitemap.xml`: aggiorna gli URL reali.
- In `robots.txt`: consenti/block sezioni a piacere.

## Ottimizzazione SEO inclusa
- Title e Description mirati
- Headings gerarchici (H1/H2)
- Dati strutturati `AutoDealer`
- Metadati social (Open Graph/Twitter)
- HTML semantico, ARIA
- Performance: immagini lazy, CSS unico, JS defer
- Mobile-first e responsive

## Sviluppi futuri
- Integrazione inventario da CSV/JSON
- Filtri (marca, prezzo, alimentazione)
- Tracciamento eventi (GA4) rispettando la privacy
- Form con endpoint (Netlify Forms o backend dedicato)
