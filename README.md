# 🖱️ Cursor Custom (Laissez une étoile non ?)

Un curseur personnalisé animé à intégrer dans n'importe quel projet web. Il remplace le curseur natif du navigateur par un **point qui suit instantanément** la souris et un **anneau avec un effet de lag** (rattrapage progressif), le tout avec un effet d'inversion de couleur (`mix-blend-mode: difference`).

---

## ✨ Aperçu (imagine tu laisses  une étoile)

| Élément | Comportement |
|---|---|
| **Point** (`.cursor`) | Suit la souris **instantanément** |
| **Anneau** (`.cursor-ring`) | Rattrape la souris avec un **léger retard** (effet fluide) |

---

## 📁 Structure du projet

```
Cursor_Custom/
├── index.html    # Les deux éléments HTML du curseur (point + anneau)
├── style.css     # Styles du curseur (position, taille, couleur, blend mode)
└── cursor.js     # Logique d'animation (suivi immédiat + interpolation de l'anneau)
```

---

## 🚀 Intégration

### 1. HTML — `index.html`

Ajoute ces deux `<div>` dans le `<body>` de ta page :

```html
<div class="cursor"     id="cursor"></div>      <!-- le point -->
<div class="cursor-ring" id="cursorRing"></div>  <!-- l'anneau -->
```

### 2. CSS — `style.css`

Assure-toi que la variable `--cream` est définie dans ton `:root`, ou remplace-la par la couleur de ton choix :

```css
:root {
  --cream: #f5f0e8; /* exemple */
}
```

Le curseur utilise `mix-blend-mode: difference` pour inverser la couleur par rapport au fond — l'effet marche mieux avec une couleur claire.

### 3. JavaScript — `cursor.js`

Le script a besoin que les variables `cur` et `ring` pointent vers tes éléments HTML. Assure-toi de les déclarer **avant** d'inclure `cursor.js` :

```html
<script>
  const cur  = document.getElementById('cursor');
  const ring = document.getElementById('cursorRing');
</script>
<script src="cursor.js"></script>
```

> ⚠️ Sans ces deux variables, le script échouera silencieusement.

---

## ⚙️ Personnalisation

### Vitesse de l'anneau

Dans `cursor.js`, ligne 14–15, le coefficient `0.1` contrôle la vitesse de rattrapage de l'anneau :

```js
rx += (mx - rx) * 0.1;  // ← change 0.1 pour ajuster la fluidité
ry += (my - ry) * 0.1;
```

| Valeur | Effet |
|--------|-------|
| `0.05` | Anneau très lent, très fluide |
| `0.1`  | Valeur par défaut (équilibrée) |
| `0.3`  | Anneau rapide, moins de lag |
| `1.0`  | Identique au point (pas de lag) |

### Taille & couleur

Dans `style.css` :

```css
.cursor {
  width: 10px;
  height: 10px;
  background: var(--cream); /* couleur du point */
}
```

Pour styler l'anneau, ajoute une règle `.cursor-ring` avec `border`, `width`, `height`, etc.

### Masquer le curseur natif

Pour cacher le curseur d'origine du navigateur sur toute la page :

```css
* {
  cursor: none;
}
```

---

## 🧠 Comment ça marche

```
mousemove  →  mx, my mis à jour
               ↓
           cur.style.left/top = mx/my  (instantané)

requestAnimationFrame (≈ 60fps)
               ↓
           rx += (mx - rx) * 0.1       (interpolation linéaire)
           ring.style.left/top = rx/ry (anneau avec lag)
```

L'interpolation linéaire (`lerp`) crée l'effet de "rattrapage" : plus l'anneau est loin de la cible, plus il se déplace vite ; il ralentit au fur et à mesure qu'il s'en approche.

---

## 📄 Licence

Libre d'utilisation — aucune dépendance externe requise. (tant que vous laissez une étoile)
