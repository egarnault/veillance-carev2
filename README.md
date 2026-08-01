# Veillance

Site vitrine de Veillance : détection de chute non intrusive (radar) pour EHPAD, résidences
seniors et particuliers.

Stack : HTML/CSS/JS statique, sans framework ni étape de build. Voir [CLAUDE.md](CLAUDE.md)
pour le contexte produit et les règles de contenu.

## Développement

Aucune installation nécessaire, ouvrez simplement `index.html` dans un navigateur, ou servez le
dossier avec un petit serveur statique, par exemple :

```sh
python3 -m http.server 8080
```

## Structure

```text
index.html      # page unique
styles.css      # styles
script.js       # scripts
public/         # favicon, image de partage, robots.txt
```
