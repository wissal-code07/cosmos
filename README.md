# 🪐 COSMOS — Système Solaire avec vraies textures

## Démarrage rapide

```bash
npm install
npm run dev        # → http://localhost:5173
```

## Déploiement

```bash
npm run build      # génère dist/
```
Le dossier `dist/` est prêt pour Netlify, Vercel ou GitHub Pages.

## Images planètes
Les textures dans `public/planets/` sont générées par algorithme (surface, bandes atmosphériques, cratères, calottes polaires) pour chaque planète :
`sun.jpg`, `mercury.jpg`, `venus.jpg`, `earth.jpg`, `mars.jpg`, `jupiter.jpg`, `saturn.jpg`, `uranus.jpg`, `neptune.jpg`

## Stack
- React 18 + Vite 5
- CSS pur (animations, variables, gradients)
- Canvas API (étoiles filantes)
- Google Fonts : Orbitron + Inter
