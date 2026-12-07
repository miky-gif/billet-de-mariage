# Billet numérique : Manuela & Jorel

Site statique (HTML, CSS, JavaScript) : il ne dépend d'aucun service externe, hormis la carte Google Maps.

## Liens personnalisés

Chaque invité reçoit son propre lien :

```
https://VOTRE-SITE/?nom=Franck%20FOTSO&cat=Famille%20mariée&code=HS8C
```

| Paramètre | Rôle | Exemple |
|---|---|---|
| `nom` | Nom de l'invité. La casse est corrigée automatiquement : « jean-paul MBARGA » devient « Jean-Paul Mbarga » | `Jean-Paul%20MBARGA` |
| `cat` | Catégorie d'invité | `Amis%20du%20marié` |
| `code` | Code du billet, préfixé de `MJ27-` à l'affichage et dans le QR | `K7P2` |
| `ouvert=1` | Facultatif : arrive directement sur le site, sans l'enveloppe | |

Le QR code contient le code d'entrée (`MJ27-K7P2`).
Sans paramètres, la page affiche l'invité de démonstration défini dans `config.js`.

## Ce qu'on modifie, et où

- **Infos pratiques** (numéro WhatsApp du RSVP, musique, adresse du site, date, liens « Inspirations de tenues », numéro de compte de la section « Cadeaux ») : `assets/js/config.js`
- **Textes** (programme, lieu, code vestimentaire et couleurs du dress code, liste des hôtels, date limite de réponse) : `index.html`
- **Photos** : remplacer les fichiers dans `assets/img/` en gardant les mêmes noms :
  `photo-accueil.webp` (haut de page), `photo-couple.webp`, `photo-bande.webp` (derrière le compte à rebours),
  `photo-lieu.webp` (section « Détails » : les Jardins de René),
  `photo-galerie-1.webp` à `photo-galerie-3.webp`, `fond-bouquet.webp` (fond floral), `bouquet.webp` (petit bouquet sous la photo d'accueil et en bas de page)
- **Photos des hôtels** (slider « Hébergement ») : déposer dans `assets/img/hotels/` un fichier .webp par hôtel, avec ces noms exacts :
  `liebe.webp`, `appart-b4u.webp`, `prestige.webp`, `albatros.webp`, `hilton.webp`, `mont-febe.webp`, `djeuga.webp`.
  Format paysage conseillé (environ 800 × 600). Tant qu'un fichier manque, la carte garde son illustration en couleur.
- **Couleurs** : charte tirée du dress code (Dusty Pink, Coral, Peach, Salmon, Nude / Beige, Champagne), variables en haut de `assets/css/style.css`
- **Design** : basé sur la maquette « Invitation Manuela & Jorel v3 (12) », avec des finitions en plus (photo d'accueil plein écran, ornements dorés, frise du déroulé, photos agrandissables, apparition douce au défilement)

## Mise en ligne

Déposer le dossier `site/` tel quel sur n'importe quel hébergeur statique : Netlify (glisser-déposer sur app.netlify.com/drop), Vercel, GitHub Pages, ou un hébergement classique.

Une fois l'adresse connue :

1. Renseigner `siteUrl` dans `config.js`.
2. L'aperçu du lien (image de l'enveloppe scellée, `assets/img/apercu-enveloppe.jpg`) est réglé pour **https://billet-de-mariage.vercel.app/**. Si le site change de domaine, remplacer cette adresse dans les balises `og:url`, `og:image`, `og:image:secure_url` et `twitter:image` en haut de `index.html`.
3. WhatsApp garde les aperçus en mémoire : pour voir le nouvel aperçu, partager le lien avec un paramètre en plus (ex. `?v=2`) ou un lien d'invité.

## Tester en local

Ouvrir `index.html` dans le navigateur.
Pour voir un billet personnalisé, ajouter les paramètres à la fin de l'adresse : `index.html?nom=Jean%20Dupont&cat=Amis&code=AB12`
