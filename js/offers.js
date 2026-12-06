/* Offers page: card rendering, native dialogs and accommodation galleries. */
(function () {
  "use strict";

  var pleasureGrid = document.getElementById("pleasure-grid");
  var accommodationGrid = document.getElementById("accommodation-grid");
  var dialogsRoot = document.getElementById("dialogs-root");

  if (!pleasureGrid || !accommodationGrid || !dialogsRoot) return;

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var imageRoot = "../site-assets/images/";

  var escapeHtml = function (value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  };

  var icons = {
    ruler:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.4 2.4 0 0 1 0-3.4l2.6-2.6a2.4 2.4 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/></svg>',
    wifi:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h.01"/><path d="M2 8.82a15 15 0 0 1 20 0"/><path d="M5 12.859a10 10 0 0 1 14 0"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/></svg>',
    users:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    eye:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
    sparkles:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3-1.9 5.8L4 10.7l6.1 1.9L12 18.5l1.9-5.9 6.1-1.9-6.1-1.9Z"/><path d="M5 3v4"/><path d="M3 5h4"/><path d="M19 17v4"/><path d="M17 19h4"/></svg>',
    bed:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"/><path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"/><path d="M2 17h20"/></svg>',
    bath:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 4 8 6"/><path d="M17 19v2"/><path d="M2 12h20"/><path d="M7 19v2"/><path d="M9 5 7.621 3.621A2.121 2.121 0 0 0 4 5v7"/><path d="M2 12v3a5 5 0 0 0 5 5h10a5 5 0 0 0 5-5v-3"/></svg>',
    armchair:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"/><path d="M3 11v5a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v2H7v-2a2 2 0 0 0-4 0Z"/><path d="M5 18v2"/><path d="M19 18v2"/></svg>',
    leaf:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>',
    sun:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
  };

  var pleasures = [
    {
      id: "restaurant",
      title: "Restaurant",
      category: "SAVEURS LOCALES",
      image: imageRoot + "littoral-restaurant.svg",
      alt: "Illustration d’un repas sur une terrasse tropicale",
      description:
        "Une cuisine inspirée des produits et des saveurs de la région, pour savourer une pause gourmande et partager un repas dans une atmosphère accueillante.",
      detailTitle: "Côté cuisine",
      detailItems: [
        { image: imageRoot + "details-food-0.svg", title: "Poissons & grillades", text: "Poisson grillé, brochettes et accompagnements de saison." },
        { image: imageRoot + "details-food-1.svg", title: "Saveurs béninoises", text: "Plats inspirés de la cuisine locale, riz et légumes." },
        { image: imageRoot + "details-food-2.svg", title: "Choix végétariens", text: "Assiettes de légumes et alternatives sans viande sur demande." },
        { image: imageRoot + "details-food-3.svg", title: "Desserts", text: "Fruits frais et douceurs pour terminer le repas." },
        { image: imageRoot + "details-services-5.svg", title: "Repas en groupe", text: "Menus à convenir pour les familles et les groupes." },
      ],
      practical: "Signalez vos allergies et préférences alimentaires lors de votre demande.",
    },
    {
      id: "bar",
      title: "Bar",
      category: "INSTANTS PARTAGÉS",
      image: imageRoot + "littoral-bar.svg",
      alt: "Illustration de boissons fruitées sur une terrasse",
      description:
        "Un espace convivial pour se retrouver autour d’une boisson, discuter après une journée de découverte et profiter tranquillement de l’ambiance du littoral.",
      detailTitle: "La carte des boissons",
      detailItems: [
        { image: imageRoot + "details-drinks-0.svg", title: "Cocktails", text: "Créations fruitées et cocktails classiques." },
        { image: imageRoot + "details-drinks-1.svg", title: "Sans alcool", text: "Mocktails, jus de fruits et boissons fraîches." },
        { image: imageRoot + "details-drinks-2.svg", title: "Boissons chaudes", text: "Café, thé et infusions pour une pause tranquille." },
        { image: imageRoot + "details-drinks-3.svg", title: "Bières & vins", text: "Une sélection pour accompagner vos moments de partage." },
        { image: imageRoot + "details-drinks-4.svg", title: "À grignoter", text: "Petites bouchées pour prolonger l’apéritif." },
      ],
      practical: "Les boissons alcoolisées sont réservées aux adultes ; consommez avec modération.",
    },
    {
      id: "detente",
      title: "Espace détente",
      category: "LE TEMPS DE RALENTIR",
      image: imageRoot + "littoral-piscine.svg",
      alt: "Illustration d’une piscine entourée de palmiers",
      description:
        "Une piscine et des espaces extérieurs pour faire une pause, lire ou simplement se ressourcer. Une invitation à ralentir et à profiter du calme, à votre rythme.",
      detailTitle: "Vos moments de détente",
      detailItems: [
        { image: imageRoot + "details-services-0.svg", title: "Piscine", text: "Une pause rafraîchissante et des moments de baignade." },
        { image: imageRoot + "details-services-1.svg", title: "Transats", text: "Repos au soleil ou lecture au bord de l’eau." },
        { image: imageRoot + "details-services-1.svg", title: "Coins ombragés", text: "Espaces de pause entourés de végétation." },
        { image: imageRoot + "details-services-2.svg", title: "Jardin", text: "Une promenade tranquille dans un cadre tropical." },
        { image: imageRoot + "details-services-0.svg", title: "Détente en famille", text: "Des moments partagés dans les espaces extérieurs." },
      ],
      practical: "Les enfants restent sous la surveillance d’un adulte. Renseignez-vous sur les règles de baignade.",
    },
    {
      id: "jeux",
      title: "Salle de jeux",
      category: "LOISIRS & CONVIVIALITÉ",
      image: imageRoot + "littoral-jeux.svg",
      alt: "Illustration d’une salle de loisirs avec billard et jeux",
      description:
        "Un lieu de loisirs et de convivialité pour petits et grands, idéal pour partager des moments ludiques en famille ou entre amis. Les jeux et conditions d’accès sont à préciser auprès de la réception.",
      detailTitle: "Les jeux à découvrir",
      detailItems: [
        { image: imageRoot + "details-games-0.svg", title: "Billard", text: "Parties amicales et défis entre amis." },
        { image: imageRoot + "details-games-1.svg", title: "Baby-foot", text: "Matchs à deux ou à quatre pour jouer en équipe." },
        { image: imageRoot + "details-games-2.svg", title: "Ping-pong", text: "Échanges rapides et petits tournois conviviaux." },
        { image: imageRoot + "details-games-3.svg", title: "Échecs & dames", text: "Des jeux de stratégie pour prendre le temps de réfléchir." },
        { image: imageRoot + "details-games-4.svg", title: "Cartes, dominos & jeux de société", text: "Plusieurs façons de jouer en famille ou entre amis." },
      ],
      practical: "Demandez à la réception les jeux accessibles, le matériel et les conditions d’utilisation.",
    },
    {
      id: "petit-dejeuner",
      title: "Petit-déjeuner",
      category: "DOUCEUR DU MATIN",
      image: imageRoot + "littoral-restaurant.svg",
      alt: "Illustration d’une table de restaurant en plein air",
      description:
        "Commencez la journée en douceur autour de boissons chaudes, de fruits et de douceurs, avant une promenade ou une matinée de détente. Contactez la réception pour connaître le menu, les horaires et les conditions.",
      detailTitle: "Pour bien commencer la journée",
      detailItems: [
        { image: imageRoot + "details-drinks-2.svg", title: "Boissons chaudes", text: "Café, thé et chocolat chaud." },
        { image: imageRoot + "details-drinks-1.svg", title: "Fruits & jus", text: "Fruits de saison et jus pour une touche de fraîcheur." },
        { image: imageRoot + "details-food-4.svg", title: "Pains & viennoiseries", text: "Tartines, confitures et douceurs du matin." },
        { image: imageRoot + "details-food-5.svg", title: "Option salée", text: "Œufs et accompagnements selon la formule." },
        { image: imageRoot + "details-drinks-5.svg", title: "Envies particulières", text: "Préférences alimentaires à signaler à l’avance." },
      ],
      practical: "Les horaires, la formule et l’inclusion dans votre séjour sont à préciser auprès de la réception.",
    },
    {
      id: "evenements",
      title: "Événements privés",
      category: "VOS MOMENTS IMPORTANTS",
      image: imageRoot + "littoral-bar.svg",
      alt: "Illustration d’un espace convivial en terrasse",
      description:
        "Réunissez vos proches ou vos collaborateurs dans un cadre chaleureux pour un repas de groupe, un anniversaire ou une rencontre professionnelle. La réception vous accompagne pour préciser vos envies, les espaces et les prestations adaptés.",
      detailTitle: "Un événement à votre image",
      detailItems: [
        { image: imageRoot + "details-services-3.svg", title: "Anniversaires & célébrations", text: "Un cadre convivial pour vos moments importants." },
        { image: imageRoot + "details-services-5.svg", title: "Repas de groupe", text: "Des menus et une organisation à adapter à vos invités." },
        { image: imageRoot + "details-services-4.svg", title: "Rencontres professionnelles", text: "Réunions et temps d’échange dans une atmosphère chaleureuse." },
        { image: imageRoot + "details-services-3.svg", title: "Décoration & installation", text: "Une ambiance et une disposition à définir ensemble." },
        { image: imageRoot + "details-services-4.svg", title: "Accompagnement", text: "Préparation du programme et coordination des prestations." },
      ],
      practical: "Précisez la date, le nombre d’invités et vos besoins pour obtenir une proposition personnalisée.",
    },
  ];

  var accommodations = [
    {
      id: "standard",
      title: "Chambre simple",
      category: "L’ÉLÉGANCE ESSENTIELLE",
      image: imageRoot + "stay-standard.svg",
      views: [imageRoot + "stay-simple-view-0.svg", imageRoot + "stay-simple-view-1.svg"],
      mood: "Une escale douce, un confort qui fait du bien.",
      teaser:
        "Des matières naturelles, une lumière douce et une atmosphère accueillante pour déposer vos valises et ralentir.",
      description:
        "Après une journée sur le littoral, retrouvez le plaisir d’un espace intime et apaisant. Une chambre pensée comme une parenthèse simple et élégante, où les tons naturels et les détails chaleureux invitent au repos.",
      features: [
        { icon: "bed", title: "Des nuits paisibles", text: "Une ambiance de chambre douillette, idéale pour se détendre et retrouver son rythme." },
        { icon: "bath", title: "Votre confort au quotidien", text: "Salle d’eau privative et équipements de confort : configuration à préciser avec la réception." },
        { icon: "sparkles", title: "Une escale à votre mesure", text: "Pour une escapade à deux ou un séjour en solo, selon la capacité disponible." },
      ],
      view: "Selon l’hébergement attribué",
    },
    {
      id: "suite",
      title: "Suite",
      category: "LE PRIVILÈGE DE L’ESPACE",
      image: imageRoot + "stay-suite.svg",
      views: [imageRoot + "stay-suite-view-0.svg", imageRoot + "stay-suite-view-1.svg"],
      mood: "Plus d’espace pour savourer chaque instant.",
      teaser: "Une atmosphère raffinée et généreuse, pour transformer votre séjour en un moment à part.",
      description:
        "Prenez le temps de vous installer, de lire et de partager un moment au calme. La suite cultive un art de vivre plus généreux, avec une décoration chaleureuse et une ambiance propice aux séjours privilégiés.",
      features: [
        { icon: "armchair", title: "L’espace de prendre son temps", text: "Une proposition d’espace nuit et de coin détente pour profiter du séjour autrement." },
        { icon: "bed", title: "Une parenthèse raffinée", text: "Une ambiance feutrée et des matières douces pour prolonger le plaisir du repos." },
        { icon: "sparkles", title: "Vos occasions spéciales", text: "Une idée pour une escapade romantique ou un séjour prolongé, à organiser avec la réception." },
      ],
      view: "Selon l’hébergement attribué",
    },
    {
      id: "bungalow",
      title: "Bungalow",
      category: "VOTRE REFUGE CÔTÉ NATURE",
      image: imageRoot + "stay-bungalow.svg",
      views: [imageRoot + "stay-bungalow-view-0.svg", imageRoot + "stay-bungalow-view-1.svg"],
      mood: "L’intimité d’un refuge, la douceur du jardin.",
      teaser:
        "Une parenthèse indépendante dans un décor végétal, pour renouer avec les plaisirs d’un séjour au grand air.",
      description:
        "Entouré d’une atmosphère tropicale, le bungalow invite à vivre au rythme des journées lumineuses et des soirées tranquilles. Une façon plus intime de séjourner, entre esprit nature et confort accueillant.",
      features: [
        { icon: "leaf", title: "Un esprit nature", text: "Une ambiance végétale et des matières chaleureuses pour une véritable sensation d’évasion." },
        { icon: "sun", title: "La vie au grand air", text: "Une proposition de terrasse et de coin extérieur, dont la disponibilité est à confirmer." },
        { icon: "bed", title: "Votre bulle de tranquillité", text: "Un hébergement indépendant pour une escapade paisible, selon la configuration disponible." },
      ],
      view: "Ambiance jardin · vue à confirmer",
    },
  ];

  /* ------------------------------------------------------------ Card markup */

  pleasures.forEach(function (offer, index) {
    var article = document.createElement("article");
    article.className = "pleasure-card";
    article.setAttribute("aria-labelledby", "title-" + offer.id);
    article.innerHTML =
      '<div class="pleasure-photo"><img src="' +
      offer.image +
      '" alt="' +
      escapeHtml(offer.alt) +
      '" width="1536" height="1024" loading="lazy"></div>' +
      '<div class="pleasure-body">' +
      '<p class="pleasure-category"><span>' +
      String(index + 1).padStart(2, "0") +
      "</span> " +
      offer.category +
      "</p>" +
      '<h3 id="title-' +
      offer.id +
      '">' +
      offer.title +
      "</h3>" +
      '<button class="pleasure-detail-trigger" type="button" data-dialog-open="dialog-' +
      offer.id +
      '" aria-label="Voir les détails : ' +
      escapeHtml(offer.title) +
      '">Voir les détails <span aria-hidden="true">↗</span></button>' +
      "</div>";
    pleasureGrid.appendChild(article);
  });

  accommodations.forEach(function (stay, index) {
    var article = document.createElement("article");
    article.className = "accommodation-card offer-card";
    article.setAttribute("aria-labelledby", "stay-" + stay.id);
    article.innerHTML =
      '<div class="accommodation-photo"><img src="' +
      stay.image +
      '" alt="Illustration : ' +
      escapeHtml(stay.title) +
      '" width="1536" height="1024" loading="lazy"><span class="accommodation-number">0' +
      (index + 1) +
      "</span></div>" +
      '<div class="offer-body accommodation-body">' +
      '<p class="eyebrow">' +
      stay.category +
      "</p>" +
      '<h3 id="stay-' +
      stay.id +
      '">' +
      stay.title +
      "</h3>" +
      '<p class="accommodation-teaser">' +
      stay.teaser +
      "</p>" +
      '<button class="accommodation-details" type="button" data-dialog-open="dialog-stay-' +
      stay.id +
      '" aria-label="Découvrir cet hébergement : ' +
      escapeHtml(stay.title) +
      '">Découvrir cet hébergement <span aria-hidden="true">↗</span></button>' +
      '<a class="accommodation-enquire" href="contacts.html">Demander les disponibilités</a>' +
      "</div>";
    accommodationGrid.appendChild(article);
  });

  /* --------------------------------------------------------- Dialog markup */

  var buildPleasureDialog = function (offer) {
    var details = offer.detailItems
      .map(function (item) {
        return (
          "<li><img src=\"" +
          item.image +
          '" alt="Illustration : ' +
          escapeHtml(item.title) +
          '" width="506" height="335" loading="lazy"><div><strong>' +
          item.title +
          "</strong><p>" +
          item.text +
          "</p></div></li>"
        );
      })
      .join("");

    return (
      '<dialog class="offer-dialog" id="dialog-' +
      offer.id +
      '" aria-labelledby="dialog-title-' +
      offer.id +
      '">' +
      '<button class="offer-dialog-close" type="button" data-dialog-close aria-label="Fermer les détails">×</button>' +
      '<div class="offer-dialog-photo"><img src="' +
      offer.image +
      '" alt="' +
      escapeHtml(offer.alt) +
      '" width="1536" height="1024"><span>Image d’illustration</span></div>' +
      '<div class="offer-dialog-copy">' +
      '<p class="offer-dialog-category">' +
      offer.category +
      "</p>" +
      '<h2 class="offer-dialog-title" id="dialog-title-' +
      offer.id +
      '">' +
      offer.title +
      "</h2>" +
      '<p class="offer-dialog-label">L’EXPÉRIENCE</p>' +
      '<p class="offer-dialog-description">' +
      offer.description +
      "</p>" +
      '<section class="offer-detail-section" aria-label="' +
      escapeHtml(offer.detailTitle) +
      '"><h3>' +
      offer.detailTitle +
      '</h3><ul class="offer-detail-list">' +
      details +
      "</ul></section>" +
      '<section class="offer-detail-practical" aria-label="Informations pratiques"><h3>Informations pratiques</h3><p>' +
      offer.practical +
      "</p></section>" +
      '<p class="offer-dialog-note">Sélection proposée pour ce site fictif : prestations, disponibilité et tarifs à confirmer auprès de la réception.</p>' +
      '<a class="offer-dialog-contact" href="contacts.html">Contacter la réception <span aria-hidden="true">↗</span></a>' +
      '<button class="offer-dialog-back" type="button" data-dialog-close>Revenir aux offres</button>' +
      "</div></dialog>"
    );
  };

  var buildAccommodationDialog = function (stay) {
    var images = [stay.image].concat(stay.views);
    var slides = images
      .map(function (image, index) {
        return (
          '<img src="' +
          image +
          '" alt="Illustration : ' +
          escapeHtml(stay.title) +
          ", vue " +
          (index + 1) +
          '" width="1080" height="720"' +
          (index === 0 ? "" : " hidden") +
          ">"
        );
      })
      .join("");

    var dots = images
      .map(function (image, index) {
        return (
          '<button type="button" data-gallery-to="' +
          index +
          '" aria-label="Afficher l’image ' +
          (index + 1) +
          '" aria-pressed="' +
          (index === 0 ? "true" : "false") +
          '"><span></span></button>'
        );
      })
      .join("");

    var features = stay.features
      .map(function (feature) {
        return "<li><strong>" + feature.title + "</strong><span>" + feature.text + "</span></li>";
      })
      .join("");

    return (
      '<dialog class="offer-dialog accommodation-dialog" id="dialog-stay-' +
      stay.id +
      '" aria-labelledby="dialog-stay-title-' +
      stay.id +
      '">' +
      '<button class="offer-dialog-close" type="button" data-dialog-close aria-label="Fermer les détails">×</button>' +
      '<section class="accommodation-gallery" aria-label="Images : ' +
      escapeHtml(stay.title) +
      '" aria-roledescription="diaporama">' +
      "<h3>En images</h3>" +
      '<div class="accommodation-gallery-frame" data-gallery>' +
      slides +
      '<span class="accommodation-gallery-counter" data-gallery-count aria-live="polite">Image 1 sur ' +
      images.length +
      "</span></div>" +
      '<div class="accommodation-gallery-controls">' +
      '<button type="button" data-gallery-prev aria-label="Image précédente">←</button>' +
      '<button type="button" data-gallery-play>Lancer le diaporama</button>' +
      '<button type="button" data-gallery-next aria-label="Image suivante">→</button>' +
      "</div>" +
      '<div class="accommodation-gallery-dots">' +
      dots +
      "</div>" +
      "<p>Images d’illustration générées</p></section>" +
      '<div class="offer-dialog-copy">' +
      '<p class="offer-dialog-category">' +
      stay.category +
      "</p>" +
      '<h2 class="offer-dialog-title" id="dialog-stay-title-' +
      stay.id +
      '">' +
      stay.title +
      "</h2>" +
      '<p class="accommodation-mood">' +
      stay.mood +
      "</p>" +
      '<p class="offer-dialog-description">' +
      stay.description +
      "</p>" +
      '<dl class="accommodation-specifications" aria-label="Caractéristiques de l’hébergement">' +
      '<div class="accommodation-specification">' +
      icons.ruler +
      "<div><dt>Dimensions</dt><dd>Superficie à confirmer</dd></div></div>" +
      '<div class="accommodation-specification">' +
      icons.wifi +
      "<div><dt>Internet</dt><dd>Connexion Wi-Fi : à confirmer</dd></div></div>" +
      '<div class="accommodation-specification">' +
      icons.users +
      "<div><dt>Occupation maximale</dt><dd>Capacité à préciser avec la réception</dd></div></div>" +
      '<div class="accommodation-specification">' +
      icons.eye +
      "<div><dt>Vue</dt><dd>" +
      stay.view +
      "</dd></div></div>" +
      '<div class="accommodation-specification accommodation-specification-wide">' +
      icons.sparkles +
      "<div><dt>Caractéristiques</dt><dd><ul>" +
      features +
      "</ul></dd></div></div>" +
      "</dl>" +
      '<p class="offer-dialog-note">Présentation et images proposées pour ce site fictif. Équipements, capacité, tarifs et disponibilités à confirmer avec la réception.</p>' +
      '<a class="offer-dialog-contact" href="contacts.html">Demander les disponibilités <span aria-hidden="true">↗</span></a>' +
      '<button class="offer-dialog-back" type="button" data-dialog-close>Revenir aux hébergements</button>' +
      "</div></dialog>"
    );
  };

  dialogsRoot.innerHTML =
    pleasures.map(buildPleasureDialog).join("") + accommodations.map(buildAccommodationDialog).join("");

  /* ------------------------------------------------------ Dialog behaviour */

  var openDialog = function (dialog, opener) {
    if (!dialog) return;
    dialog.__opener = opener || document.activeElement;
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    var gallery = dialog.querySelector("[data-gallery]");
    if (gallery && gallery.__start) gallery.__start();
  };

  document.addEventListener(
    "close",
    function (event) {
      var dialog = event.target;
      if (dialog && dialog.classList && dialog.classList.contains("offer-dialog")) {
        if (dialog.__opener && typeof dialog.__opener.focus === "function") {
          dialog.__opener.focus();
        }
        dialog.__opener = null;
      }
    },
    true,
  );

  document.addEventListener("click", function (event) {
    var opener = event.target.closest("[data-dialog-open]");
    if (opener) {
      openDialog(document.getElementById(opener.getAttribute("data-dialog-open")), opener);
      return;
    }

    var closer = event.target.closest("[data-dialog-close]");
    if (closer) {
      var dialog = closer.closest("dialog");
      if (dialog) dialog.close();
      return;
    }

    if (event.target instanceof HTMLDialogElement && event.target.hasAttribute("open")) {
      var box = event.target.getBoundingClientRect();
      var outside =
        event.clientX < box.left ||
        event.clientX > box.right ||
        event.clientY < box.top ||
        event.clientY > box.bottom;
      if (outside) event.target.close();
    }
  });

  /* -------------------------------------------------- Accommodation galleries */

  document.querySelectorAll(".accommodation-dialog [data-gallery]").forEach(function (frame) {
    var dialog = frame.closest("dialog");
    var images = Array.prototype.slice.call(frame.querySelectorAll("img"));
    var counter = frame.querySelector("[data-gallery-count]");
    var dots = Array.prototype.slice.call(dialog.querySelectorAll("[data-gallery-to]"));
    var play = dialog.querySelector("[data-gallery-play]");
    var index = 0;
    var timer = null;
    var playing = false;

    var show = function (nextIndex) {
      index = ((nextIndex % images.length) + images.length) % images.length;
      images.forEach(function (image, imageIndex) {
        image.hidden = imageIndex !== index;
      });
      dots.forEach(function (dot, dotIndex) {
        dot.setAttribute("aria-pressed", String(dotIndex === index));
      });
      if (counter) counter.textContent = "Image " + (index + 1) + " sur " + images.length;
    };

    var updatePlay = function () {
      if (play) play.textContent = playing ? "Mettre en pause" : "Lancer le diaporama";
    };

    var stop = function () {
      playing = false;
      updatePlay();
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    };

    var start = function () {
      if (images.length < 2 || reduceMotion.matches) return;
      playing = true;
      updatePlay();
      if (timer) window.clearInterval(timer);
      timer = window.setInterval(function () {
        show(index + 1);
      }, 7000);
    };

    dialog.querySelectorAll("[data-gallery-prev]").forEach(function (button) {
      button.addEventListener("click", function () {
        stop();
        show(index - 1);
      });
    });
    dialog.querySelectorAll("[data-gallery-next]").forEach(function (button) {
      button.addEventListener("click", function () {
        stop();
        show(index + 1);
      });
    });
    dots.forEach(function (dot) {
      dot.addEventListener("click", function () {
        stop();
        show(Number(dot.getAttribute("data-gallery-to")));
      });
    });
    if (play) {
      play.addEventListener("click", function () {
        if (playing) stop();
        else start();
      });
    }

    dialog.addEventListener("close", stop);
    dialog.addEventListener("cancel", stop);

    frame.__start = start;
    show(0);
  });
})();
