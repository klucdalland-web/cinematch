# CinéMatch

Catalogue de films avec l'API TMDB.

## Lancer le projet

1. Mettre le token TMDB dans `js/config.js` (`TMDB_ACCESS_TOKEN`)
2. Lancer un serveur local :

```bash
python3 -m http.server 5500
```

3. Ouvrir http://localhost:5500

## Fonctionnalités

- Films populaires
- Grille de cartes (affiche, titre, date, note)
- Loader et gestion des erreurs
- Recherche
- Notes colorées selon la note
- Modale de détails (synopsis + genres)
- Favoris (localStorage)
- Mise en page responsive (mobile, tablette, desktop)
