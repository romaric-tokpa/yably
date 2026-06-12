# BEMITIAN SA — Site vitrine

Page d'accueil (`Accueil.html`) du site vitrine BEMITIAN SA, issue d'un
handoff Claude Design. Identité « orange terrassement + anthracite », ton
institutionnel et sobre.

## Aperçu

Ouvrir `Accueil.html` dans un navigateur, ou servir le dossier :

```bash
cd bemitian
python3 -m http.server 8000
# puis http://localhost:8000/Accueil.html
```

## Fichiers

| Fichier        | Rôle                                                            |
|----------------|-----------------------------------------------------------------|
| `Accueil.html` | Page d'accueil (héro, chiffres, services, à propos, réalisations, CTA) |
| `Services.html` | Les 6 métiers détaillés + méthode en 4 étapes                  |
| `Realisations.html` | Galerie de chantiers filtrable par domaine                 |
| `A-propos.html` | Histoire, parcours, valeurs et zone d'intervention             |
| `Moyens.html`  | Capacités, sécurité et parc matériel                            |
| `Contact.html` | Coordonnées, formulaire validé et localisation                  |
| `brand.css`    | Tokens de marque (couleurs, typographies)                       |
| `site.css`     | Styles du site vitrine                                          |
| `charte.js`    | Générateur du symbole logo « Niveaux serré » (SVG)             |
| `partials.js`  | En-tête, pied de page, favicon et bouton WhatsApp partagés      |
| `site.js`      | Interactions : header au scroll, menu mobile, apparitions, compteurs animés |

## À compléter

Le contenu est en placeholder crédible. Avant mise en ligne, remplacer :

- Chiffres clés (`data-count` dans `Accueil.html`).
- Coordonnées Abidjan et e-mail (`partials.js`, pied de page).
- Numéro WhatsApp : variable `WA_NUMBER` dans `partials.js`.
- Photos de chantiers (placeholders `.ph-img`).

> Périmètre : les 6 pages du site vitrine (Accueil, Services, Réalisations,
> À propos, Moyens, Contact) sont implémentées et entièrement navigables
> entre elles via l'en-tête, le pied de page et les boutons CTA partagés.
