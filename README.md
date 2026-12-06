# Hôtel Le Littoral — site statique

Site vitrine statique de l'Hôtel Le Littoral à Grand-Popo (Bénin), en HTML, CSS et JavaScript natifs. Aucun framework, aucun build et aucune dépendance ne sont nécessaires.

## Pages

- `index.html` — accueil
- `hotel-littoral/index.html` — alias de l'accueil
- `hotel-littoral/galerie.html` — galerie
- `hotel-littoral/offres.html` — offres et fiches détaillées
- `hotel-littoral/contacts.html` — contacts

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
├── hotel-littoral/       # pages secondaires
├── css/
│   ├── main.css          # navigation, mises en page partagées, animations
│   ├── offers.css        # cartes et fenêtres de détail des offres
│   └── pages/            # styles importés page par page
├── js/
│   ├── main.js           # menu mobile, carrousels, apparitions au défilement
│   └── offers.js         # offres, fenêtres modales et galeries
├── site-assets/          # polices, favicon, images et affiche vidéo
└── robots.txt
```

## Palette

Le thème reprend la palette demandée : Biscay Bay `#087C89`, Green Glow `#AFCB61`, Teal profond `#087D63`, Vert lagon `#65B99A` et Vert brume `#D9E9D9`. Les couleurs sont centralisées dans les variables CSS (`--forest`, `--terracotta`, `--sand`, `--lagoon`, `--lime`) de `css/pages/*.css` et `css/main.css`.

## Notes

- Les visuels d'origine n'étant pas disponibles, les images de `site-assets/images/` sont des illustrations SVG de remplacement aux mêmes proportions.
- La vidéo de présentation n'est plus disponible à sa source d'origine : le lecteur et son affiche de remplacement sont conservés, mais la lecture peut échouer.
- Le formulaire de contact est une démonstration pédagogique fictive : il ouvre le client de messagerie de l'utilisateur et n'envoie rien à un serveur.
