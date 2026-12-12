# Portfolio — Nour Amara

Portfolio personnel statique (HTML5 / CSS3 / JavaScript vanilla), sans dépendance à installer.
Thème féminin (rose poudré, prune, lilas) avec une touche tech (typographie monospace, circuits animés, halos).

## 1. Lancer le site en local

Option simple : double-cliquez sur `index.html`.

Option recommandée (serveur local) :
```bash
cd portfolio-nour
python -m http.server 8000     # ou : npx serve .
```
Puis ouvrez http://localhost:8000

## 2. Personnaliser vos informations

| Quoi | Où |
|------|----|
| Email, LinkedIn, GitHub, chemin du CV | `js/config.js` |
| Clés EmailJS (formulaire de contact) | `js/config.js` → `emailjs` |
| Textes (accueil, à propos, compétences, parcours) | `index.html` |
| Descriptions détaillées des projets (fenêtre « Voir le détail ») | `js/main.js` → objet `PROJECTS` |
| Couleurs et polices | `css/style.css` → variables `:root` et `[data-theme="dark"]` |
| Liens GitHub et démo des projets | `js/main.js` → `repo` / `demo` dans `PROJECTS` |

## 3. Remplacer les images

- **Photo d'accueil** : `assets/img/nour-hero.jpg` (remplacez le fichier en gardant le même nom, ou modifiez le `src` dans `index.html`).
- **Photo « À propos »** : `assets/img/nour-about.jpg`.
- **Captures des projets** : déposez vos captures dans `assets/projects/` sous les noms
  `emergency.jpg`, `waldisafe.jpg` et `servelio.jpg` (format conseillé : 1600×1000 px).
  Tant qu'une capture est absente, un emplacement élégant « capture à ajouter » s'affiche.

## 4. Certificats et badges

Le badge AWS est affiché dans la section « Parcours » (image dans `assets/certs/`). Pour en ajouter
d'autres, dupliquez la carte `cert-card` dans `index.html`. N'indiquez une certification que si vous la détenez.

## 5. Galeries des projets

Les captures des galeries sont dans `assets/projects/` (`waldisafe-1.jpg` … `servelio-5.jpg`).
Pour les modifier, éditez la liste `gallery` de chaque projet dans `js/main.js`.

## 6. Publier sur GitHub Pages

1. Créez un dépôt public, par exemple `portfolio` (ou `votre-pseudo.github.io` pour une URL racine).
2. Poussez le contenu du dossier à la racine du dépôt :
   ```bash
   git init
   git add .
   git commit -m "Portfolio initial"
   git branch -M main
   git remote add origin https://github.com/votre-pseudo/portfolio.git
   git push -u origin main
   ```
3. Dans GitHub : **Settings → Pages → Build and deployment → Source : Deploy from a branch**,
   branche `main`, dossier `/ (root)`, puis **Save**.
4. Votre site est disponible sur `https://votre-pseudo.github.io/portfolio/` après quelques minutes.

Tous les chemins du site sont relatifs, il fonctionne donc aussi dans un sous-dossier.

## 7. Configurer EmailJS (facultatif)

1. Créez un compte sur https://www.emailjs.com et ajoutez un service e-mail (Gmail, Outlook…).
2. Créez un modèle avec les variables `{{from_name}}`, `{{reply_to}}` et `{{message}}`.
3. Renseignez `publicKey`, `serviceId` et `templateId` dans `js/config.js`.

Sans ces clés, le formulaire ouvre simplement la messagerie de la visiteuse avec le message déjà rédigé.

## Structure

```
portfolio-nour/
├── index.html
├── css/style.css
├── js/config.js
├── js/main.js
├── assets/
│   ├── img/          (photos)
│   ├── projects/     (captures des projets et galeries)
└── README.md
```

## Fonctionnalités visuelles

- Écran d'introduction animé et titre à apparition lettre par lettre
- Texte qui alterne les rôles (machine à écrire)
- Apparitions au défilement avec flou et déplacement
- Barre de progression et menu actif selon la section
- Cartes projets avec effet 3D au survol et fenêtre de détail
- Halo qui suit le curseur (ordinateur uniquement)
- Mode clair / sombre mémorisé
- Respect du réglage « réduire les animations » du système
