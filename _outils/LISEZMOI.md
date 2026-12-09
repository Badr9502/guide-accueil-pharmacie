# Publier le guide (protégé par mot de passe)

- Le vrai guide est dans `_source/guide.html`. On modifie **seulement** ce fichier.
  Les dossiers qui commencent par `_` ne sont pas publiés sur le site (GitHub Pages / Jekyll).
- `index.html` (à la racine) est la page publiée : l'écran « Mot de passe » + le guide **chiffré**.
  Ne pas le modifier à la main : le régénérer.
- Le mot de passe n'est **jamais** enregistré dans ce dépôt. Le demander à la personne responsable.

Après chaque modification de `_source/guide.html` :

```bash
MOTDEPASSE="(le mot de passe)" node _outils/chiffrer.js _source/guide.html index.html
```

Puis commit et push des deux fichiers. Changer le mot de passe déconnecte tous les appareils
(ils devront le retaper).

## Dictée par téléphone (fichiers publics, non chiffrés)

- `dictee.js` : correcteur de noms de médicaments, relais chiffré, page de dictée. Chargé par le guide
  (après déverrouillage) et par `telephone.html`.
- `telephone.html` : page ouverte par le code QR, **sans mot de passe**. Elle ne contient aucune
  information du guide et ne fonctionne qu'avec un lien de code QR valide.
- On modifie ces deux fichiers directement (pas besoin de rechiffrer pour eux).
