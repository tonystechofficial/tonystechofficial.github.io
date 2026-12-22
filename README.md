# tonystechofficial.github.io

Portfolio de **Tony Duong** — Ingénieur Fullstack & IA.
En ligne : https://tonystechofficial.github.io

Site statique, **zéro build**, déployé sur GitHub Pages. Thème clair et chaleureux,
bilingue **FR / EN**, deux lectures : **Vue simple** (par défaut, pour RH et non-tech :
phrases `plain`, section « En bref », lexique) et **Vue technique** (stack, détails).
Animations au scroll, projets filtrables.

## Structure

| Fichier      | Rôle |
|--------------|------|
| `index.html` | structure des sections + import map Three.js |
| `style.css`  | thème clair (crème, corail, soleil, menthe, violet), responsive |
| `script.js`  | rendu du contenu depuis `data.json`, i18n, filtres, curseur, scroll-spy |
| `data.json`  | **tout le contenu** (profil, compétences, expérience, projets, formation) |

## Mettre à jour le contenu

Tout vit dans `data.json`. Les textes traduisibles sont des objets `{ "fr": "...", "en": "..." }`.

### Ajouter un projet
Ajoute un objet dans `projects` :

```jsonc
{
  "name": "Mon projet",
  "featured": true,                    // optionnel : badge "Phare"
  "category": "ai",                    // web3 | ai | saas | mobile | client | oss | infra
  "tagline": { "fr": "...", "en": "..." },
  "plain": { "fr": "Une phrase sans jargon : à quoi ça sert, pour qui.", "en": "..." },
  "description": { "fr": "...", "en": "..." },
  "tags": ["TypeScript", "AI"],
  "links": [
    { "label": "Live", "url": "https://..." },   // "Live" -> pastille verte animée
    { "label": "Code", "url": "https://github.com/..." }
  ]
}
```

### Choisir les projets affichés
Seuls les projets les plus pertinents ont une carte, et un lien « Live » n'est mis que si l'application
marche vraiment (service derrière compris, pas seulement la page d'accueil). Les autres sont résumés
dans la dernière carte, `moreProjects`, qui renvoie vers GitHub.

La catégorie doit exister dans `projectFilters` (sinon ajoute-la). Pas d'autre changement.

## Local

```bash
# n'importe quel serveur statique (le fetch de data.json ne marche pas en file://)
python -m http.server 8000
# ou
npx serve .
```

Puis ouvre http://localhost:8000.

## Déploiement

GitHub Pages sert la branche `main` à la racine. Push = redéploiement automatique.
Aucun workflow nécessaire.

## Accessibilité / perf

- `prefers-reduced-motion` respecté (animations désactivées).
- Plus de Three.js ni de curseur custom : page plus légère et curseur natif.
