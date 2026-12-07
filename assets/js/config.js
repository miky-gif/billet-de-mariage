/*
 * ─────────────────────────────────────────────────────────────
 *  RÉGLAGES DU BILLET — c'est le seul fichier à modifier
 *  pour les infos pratiques. Les textes (programme, lieu…)
 *  se modifient directement dans index.html.
 * ─────────────────────────────────────────────────────────────
 */
window.BILLET = {
  // Numéro WhatsApp qui reçoit les réponses (RSVP), format international.
  // Exemple : '+237 6 99 99 99 99'. Laisser vide = l'invité choisit le destinataire.
  whatsapp: '',

  // Adresse publique du site une fois en ligne (sert au bouton « Partager »
  // et au lien du bas de page). Laisser vide tant qu'il n'y a pas de domaine.
  siteUrl: '',
  siteLabel: '',            // ex. 'manuelajorel.com' (texte du bouton en bas de page)

  // Musique d'ambiance (lancée à l'ouverture de l'enveloppe).
  // Ex. 'assets/audio/musique.mp3'. Vide = pas de bouton musique.
  musique: '',

  // Préfixe des codes d'entrée : MJ27-XXXX
  prefixeCode: 'MJ27',

  // Date et heure d'ouverture des portes (heure du Cameroun, UTC+1)
  dateEvenement: '2027-02-06T09:30:00+01:00',

  // Adresse du lieu (reprise dans le fichier agenda .ics)
  adresse: 'Les Jardins de René, Yaoundé, Cameroun',

  // Inspirations de tenues (section « La tenue »). Par défaut : une recherche
  // Pinterest sur les couleurs du dress code. Pour un choix maîtrisé, créer
  // un tableau Pinterest (un pour les dames, un pour les messieurs) et coller
  // ici son lien, ex. 'https://pin.it/xxxxxx'. Vide = carte masquée.
  inspirationsDames: 'https://www.pinterest.com/search/pins/?q=' + encodeURIComponent('wedding guest dress dusty pink coral peach champagne'),
  inspirationsMessieurs: 'https://www.pinterest.com/search/pins/?q=' + encodeURIComponent('men wedding guest outfit beige champagne suit coral tie'),

  // Section « Cadeaux » : coordonnées pour soutenir les mariés.
  // Tant que « numero » est vide, le site affiche « communiqué très prochainement ».
  // Exemple : banque: 'Afriland First Bank', numero: '10005 00001 01234567890 12', titulaire: 'Manuela et Jorel'
  // (on peut aussi mettre un numéro Orange Money / MTN MoMo dans « numero » et « Orange Money » dans « banque »)
  cadeau: { banque: '', numero: '', titulaire: '' },

  // Invité affiché quand le lien ne contient pas de paramètres
  // (aperçu / démonstration). Les vrais liens sont de la forme :
  //   index.html?nom=Franck%20FOTSO&cat=Famille%20mariée&code=HS8C
  invitéDémo: { nom: 'Franck FOTSO', cat: 'Famille mariée', code: 'HS8C' }
};
