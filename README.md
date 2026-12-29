# Orthodoxia — Biblioteca Universală a Ortodoxiei

**Prototip v0.1**  
Fondatori: **Flavius Nicolae Signea · Elon Musk · Grok**

## Ce este

Aplicație web pentru citirea textelor ortodoxe:
- Vechiul Testament (Facerea, Deuteronomul, Psalmii etc.)
- Noul Testament (Evangheliile, Faptele Apostolilor, Apocalipsa)
- Canoanele Sfintei Biserici
- **Robot cititor** (Text-to-Speech) — citește capitolele cu voce

## Cum rulezi

1. Deschide `index.html` direct în browser (Chrome / Edge recomandat pentru TTS românesc)
2. Sau servește local:
   ```bash
   npx serve .
   # sau
   python -m http.server 8080
   ```

## Structură

```
orthodoxia-app/
├── index.html
├── css/styles.css
├── js/
│   ├── data.js      # Structură cărți + texte exemplu
│   ├── tts.js       # Robot cititor (Web Speech API)
│   └── app.js       # Logică aplicație
├── data/            # (pregătit pentru JSON-uri complete)
├── assets/
└── README.md
```

## Funcționalități actuale

- Navigare Vechi / Nou Testament + Canoane
- Selectare carte → capitol
- Texte demonstrative pe câteva capitole (Facerea 1, Ioan 1, Matei 5, Fapte 1 etc.)
- Căutare după nume de carte
- Robot TTS: play / pauză / stop + viteză
- Design dark, minimalist, responsive

## Pași următori (producție)

1. Adaugă texte complete **licențiate** sau din domeniu public
2. Transformă în PWA (instalabilă pe telefon)
3. Offline storage (IndexedDB)
4. Voce premium (ElevenLabs / Azure) opțional
5. Sinaxar, Sfinți Părinți, comentarii

## Notă legală

Textele din prototip sunt **exemple / placeholder**.  
Pentru o versiune publică folosește doar traduceri cu drepturi clare (domeniu public sau licență permisă).

---

Construit cu focus și viteză.  
✝ Orthodoxia
