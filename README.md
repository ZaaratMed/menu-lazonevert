# Menu digital · La Zone Verte

Menu à ouvrir par QR code à table : français, arabe, anglais, mode clair et sombre. Site statique, sans installation ni compilation.

| Fichier | Rôle |
| --- | --- |
| `menu.js` | Articles, prix et traductions. C’est le fichier à modifier au quotidien. |
| `photos/` | Une photo par article, nommée d’après son `id` dans `menu.js`. |
| `qr.html` | Crée et imprime les cartes QR des tables. |
| `index.html` | Page du menu. |
| `credits.html` | Crédits des photos, exigés par leurs licences : à conserver. |

**Changer un prix :** modifier le nombre après `prix:` dans `menu.js`, puis envoyer la modification sur `main`.

**Numéro de table :** ajouter `?table=7` à l’adresse. Les cartes de `qr.html` le font seules.
