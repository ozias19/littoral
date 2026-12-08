# Hôtel Le Littoral — site statique

Site vitrine statique de l'Hôtel Le Littoral à Grand-Popo (Bénin), en HTML, CSS et JavaScript natifs. Aucun framework, aucun build et aucune dépendance ne sont nécessaires.

## Pages

- `index.html` — accueil
- `galerie.html` — galerie
- `offres.html` — offres et fiches détaillées
- `contacts.html` — contacts

## Lancer le site

Les liens et les ressources utilisent des chemins relatifs. Il est recommandé de servir le dossier avec un petit serveur HTTP plutôt que d'ouvrir les fichiers directement.

```sh
# Python
python -m http.server 8123

# ou Node.js
npx serve .
```

Puis ouvrir `http://127.0.0.1:8123/`.

## Structure

```text
.
├── index.html
├── galerie.html
├── offres.html
├── contacts.html
├── images/               # toutes les photos et le favicon
├── css/
│   ├── style.css         # styles communs : couleurs, polices, header, footer
│   ├── home.css          # page d'accueil
│   ├── galerie.css       # page galerie
│   ├── offres.css        # page offres et fenêtres de détail
│   ├── contacts.css      # page contacts
│   └── fonts/            # polices du site
└── js/
    ├── main.js           # menu mobile et carrousels manuels
    └── offers.js         # cartes d'offres, fenêtres de détail et galeries
```

## Modifier le site

### Les couleurs

Toutes les couleurs sont dans `css/style.css`, au début du fichier, dans le bloc `:root`. Il suffit de changer une valeur pour que tout le site suive.

| Variable | Couleur | Utilisation |
| --- | --- | --- |
| `--vert` | `#087d63` | en-tête, titres, boutons sombres |
| `--vert-fonce` | `#064b43` | pied de page, textes sur fond clair |
| `--bleu` | `#087c89` | accents et sections bleues |
| `--bleu-texte` | `#07707b` | petits titres |
| `--sable` | `#d9e9d9` | bordures et boutons clairs |
| `--sable-clair` | `#eef8ea` | textes clairs sur fond vert |
| `--lagon` | `#65b99a` | fond derrière les photos |
| `--anis` | `#afcb61` | bouton principal |
| `--ivoire` | `#f4f8ef` | fond général |
| `--papier` | `#e6f0e1` | fonds de section |

### Les textes et les images

- Les textes se modifient directement dans les fichiers `.html`.
- Les images sont dans `images/`. Pour remplacer une photo, gardez le même nom de fichier ou changez le chemin dans le HTML.
- `images/logo.jpeg` est le logo affiché en haut de chaque page. Pour le changer, gardez ce nom ou modifiez le chemin dans les quatre fichiers HTML.
- Les offres et leurs photos sont décrites dans `js/offers.js` (tableaux `pleasures` et `accommodations`).

### Les styles

- `css/style.css` contient l'en-tête, le menu, les boutons, les titres de section et le pied de page.
- Chaque page possède ensuite son propre fichier CSS, chargé après `style.css`.
- Les fichiers sont commentés en français et organisés par section.

## Notes

- Les photos du site sont intégrées dans `images/` (formats JPEG) et utilisées sur l'accueil, la galerie et les offres.
- La vidéo de présentation n'est plus disponible à sa source d'origine : le lecteur est conservé avec une photo de l'hôtel en affiche, mais la lecture peut échouer.
- Le formulaire de contact est une démonstration pédagogique fictive : il ouvre le client de messagerie de l'utilisateur et n'envoie rien à un serveur.
