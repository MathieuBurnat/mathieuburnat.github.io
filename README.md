# Portfolio de Mathieu Burnat ☕

Mon portfolio, et de quoi aider les stagiaires à créer le leur. Tout est en HTML, CSS et JavaScript, sans installation, et chaque ligne de code est commentée.

## Les pages du site

| Lien | À quoi ça sert |
| --- | --- |
| [mathieuburnat.github.io](https://mathieuburnat.github.io/) | Mon portfolio : projets, parcours, compétences et contact |
| [/prompt/](https://mathieuburnat.github.io/prompt/) | Le prompt à copier dans une IA pour créer son propre portfolio |
| [/prompt/link/](https://mathieuburnat.github.io/prompt/link/) | Le guide pour publier son site sur GitHub, étape par étape |
| [/modele/](https://mathieuburnat.github.io/modele/) | Le modèle de portfolio vide, pour le remplir à la main |

## Stagiaires : crée ton portfolio

Choisis ta méthode.

**Avec une IA**

1. Ouvre la [page du prompt](https://mathieuburnat.github.io/prompt/) et clique sur **Copier le prompt**.
2. Colle-le dans ton assistant IA, remplace `XXX` par ton orientation et remplis ton profil.
3. Réponds aux questions, puis récupère ton fichier `index.html`.

**À la main**

1. Sur ce dépôt, clique sur **Code**, puis **Download ZIP**, et décompresse le fichier.
2. Ouvre le dossier `modele` dans ton éditeur de code.
3. Cherche `MODIFIE` dans `index.html` et change les textes.

**Mets ton site en ligne** ([guide détaillé](https://mathieuburnat.github.io/prompt/link/))

1. Sur GitHub, crée un dépôt **public** nommé `ton-pseudo.github.io`.
2. Clique sur **Add file**, puis **Upload files**.
3. Glisse ton `index.html`, ou tout le contenu du dossier `modele`, puis clique sur **Commit changes**.
4. Attends une ou deux minutes et ouvre `https://ton-pseudo.github.io`.

Page 404 ? Vérifie que `index.html` est à la racine du dépôt, puis que la source est la branche `main` dans **Settings**, **Pages**.

⚠️ Ton site est public : n'y mets ni adresse postale, ni numéro de téléphone, ni date de naissance.

## Les projets présentés

| Projet | Description |
| --- | --- |
| [Calendrier de l'avent du LEIT](https://advent.leit.be/) | Un défi informatique par jour ouvrable, du 1er au 24 décembre |
| [Aptitude](https://aptitude.leit.be/) | Le test en ligne des futurs apprentis en informatique |
| [GitHub du laboratoire](https://github.com/laboratoire-it) | Les dépôts publics du Laboratoire-École-Informatique (LEIT) de l'EPFL |
| [Challengers](https://challengers.dadolab.ch/) | Un classement de défis, avec des étoiles et des badges |
| [Roue des prénoms](https://roue.dadolab.ch/) | Tirage au sort, groupes, minuteur et scores pour animer un cours |
| [Journal de Bord du Capitaine](https://news.leit.be/) | Le carnet de route d'un projet DevOps mené avec les apprentis |

## Les fichiers

| Fichier ou dossier | Rôle |
| --- | --- |
| `index.html` | Le contenu du portfolio |
| `style.css` | L'apparence : couleurs, tailles, positions |
| `script.js` | Les interactions, dont le mode **Inspecter** qui montre les balises HTML |
| `media/` | Les images : la tasse animée (`cafe.gif`), sa version immobile (`cafe.png`) et les aperçus des projets (`projet-*.jpg`) |
| `police.woff2` | La police Martian Mono (licence dans `police-licence.txt`) |
| `prompt/` | La page du prompt, et le guide de publication dans `link/` |
| `modele/` | Le modèle pour les stagiaires |

Chaque modification envoyée sur la branche `main` met le site à jour automatiquement.
