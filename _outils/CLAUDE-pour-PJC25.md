# CLAUDE.md — Porter les nouveautés du guide « modèle » vers Guide-accueil-PJC25

Ce document est destiné à une session Claude Code qui travaille sur le dépôt
**Badr9502/Guide-accueil-PJC25** (guide d'accueil PL 67 d'une 2e pharmacie).
Il décrit les nouveautés ajoutées au guide d'origine **depuis la copie du 4 décembre 2026**,
pour les reproduire dans PJC25.

La personne qui demande les changements n'est pas développeuse : répondre en **français simple**,
expliquer ce qui change à l'écran, ne pas inventer de critères cliniques, et **demander** quand une
règle propre à la pharmacie manque (couleur de panier, délais, formulaires, etc.).

---

## 1. Où se trouve le guide d'origine (la référence)

- Dépôt **public** : https://github.com/Badr9502/guide-accueil-pharmacie (lecture seulement : l'attacher
  avec `add_repo` en accès « read », ou `git clone --depth 1`).
- Fichiers à lire :
  - `_source/guide.html` : le vrai guide (HTML + CSS + JS, un seul fichier).
  - `dictee.js` : dictée par téléphone, correcteur de noms de médicaments, réorganisateur de notes.
  - `telephone.html` : page ouverte par le code QR (sans mot de passe).
  - `_outils/chiffrer.js` + `_outils/LISEZMOI.md` : protection par mot de passe.
  - `sw.js` : fonctionnement hors ligne.
- **Ne pas copier tel quel** `_source/guide.html` dans PJC25 : la structure est la même, mais
  **les données de PJC25 (CATEGORIES, PROLONGATION, notes de catégories, paniers, formulaires,
  nouveautés) peuvent être différentes**. Porter les **fonctionnalités** et garder les **données** de PJC25.
  Avant de modifier une donnée clinique, demander à la personne.

## 2. Différences propres à PJC25 à conserver

- Les clés `localStorage` sont préfixées **`pjc25_`** (ex. `pjc25_compteurs`, `pjc25_hotdogCache`,
  `pjc25_versionVue`) et le cache hors ligne est préfixé **`pjc25-`**, car les deux guides sont sur le
  même domaine `badr9502.github.io`. **Toute nouvelle clé** (`recherches`, `motsAppris`, `guideCle`, …)
  doit aussi être préfixée `pjc25_` dans PJC25.
- `sw.js` de PJC25 : ne supprimer que les caches commençant par `pjc25-` ; ne jamais intercepter
  d'autres domaines (voir §3.9).
- `FORMULAIRE` / `CHAMP_ECRAN` (suggestions Google Forms) : propres à chaque pharmacie. Vides = bouton caché.
  Ne **pas** réutiliser le formulaire du guide d'origine.
- Site publié : https://badr9502.github.io/Guide-accueil-PJC25/ (majuscules importantes).

## 3. Nouveautés à porter (dans l'ordre conseillé)

Pour chacune : chercher le code correspondant dans le guide d'origine, l'adapter, tester (§5).

### 3.1 Écran d'accueil en tuiles
- Recherche agrandie (`.recherche`), **recherches récentes** (4 max, `localStorage` → `pjc25_recherches`),
  **⭐ Fréquentes** en pastilles avec **P1/P2/P3** (`.chip`, nom court sans parenthèses),
  **catégories en tuiles** avec icône + couleur (`STYLE_CAT`, `.grille`, `.tuile`),
  tuiles spéciales **« Conditions non listées »** (gris) et **« Non prises en charge »** (rouge → écran
  `listeNonPec()` ; la liste rouge n'est plus sur l'accueil).
- Grille : 4 tuiles par rangée sur ordinateur, 2 sur téléphone.

### 3.2 Écran de résultat en bannière
- Chemin « Catégorie › Condition », **bannière colorée** (✅ vert ok, 🕒 orange warn, ⛔ rouge stop,
  ℹ️ bleu info ; 🚨 si « alarme », 🚑 si « urgence »), verdict = `titre` sinon `badge` sinon
  « Le pharmacien / L'infirmière fera un retour ».
- Priorité **P1/P2/P3** (garder ces libellés, la personne y tient).
- **Étapes numérotées** (`ol.etapes`) ; encadrés « sur place / au téléphone » devenus **deux onglets**
  (`.sits` / `.sit-panneau`).
- « Résumé des réponses » replié (`<details>`), **barre d'actions** collante en bas (Retour / Copier / Terminé).
- Classe `.card.result.v2` (fond blanc).

### 3.3 Onglets « Conditions PL 67 / Prolongation / Pharmacien »
- **Prolongation** (questionnaire, données `PROLONGATION`) — vérifier avec la personne que les règles de
  PJC25 sont les mêmes :
  maladie chronique ? → médicament **contrôlé, narcotique ou benzodiazépine** (aide : « ex. Vyvanse, Concerta ») ?
  → Oui : RDV ? → **1 mois seulement** ; Non : RDV ? → prise de sang ? → **3 mois**.
  Les réponses Oui au RDV / prise de sang demandent une **date** (ou « Date inconnue »).
  Case **📝 Notes** à la fin, incluse dans « Copier » ; texte copié court pour le champ **34** du dossier.
- **Pharmacien** = **📱 Prise de notes par téléphone** seulement (pas de liste de conditions).

### 3.4 Dictée par téléphone (code QR)
- L'ordinateur affiche un **code QR** ; le téléphone ouvre `telephone.html?tel=<sujet>#<clé>` **sans mot de passe**.
- Le texte passe par **deux relais en même temps**, **chiffré de bout en bout** (AES-GCM, clé seulement après le `#`) :
  **ntfy.sh** (`?cache=no&firebase=no`, flux SSE) **et ppng.io** (Piping Server : le PC attend en GET sur
  `<sujet>-pc`, le téléphone sur `<sujet>-tel` ; envois en POST, un à la fois, délai max 25 s). Chaque message a un
  numéro `n` : reçu deux fois, traité une fois. **Pourquoi** : ntfy.sh a un quota quotidien par adresse IP
  (erreur 429 « daily message quota reached ») → le téléphone restait bloqué sur « Connexion à l'ordinateur… ».
  `ouvrirCanal(sujet, cle, surMessage, surEtat, moi)` avec `moi` = "pc" ou "tel". Rien n'est stocké.
  Un seul téléphone par code (les autres reçoivent « refus »).
- « Envoyer à l'ordinateur » arrête aussi l'enregistrement. Chaque phrase dictée arrive **sur sa propre ligne**.
- Bibliothèque `lib/qrcode-generator-2.0.4.js` (MIT) à copier. **Ne pas** utiliser PeerJS (connexion directe
  bloquée sur les réseaux de pharmacie).

### 3.5 Correcteur de noms de médicaments (dans `dictee.js`)
- `ENTENDUS` (corrections exactes, ex. « aux 12 pies » → Ozempic), `MOLECULES` (~1 460 noms),
  `MOTS_COURANTS` (anti-faux-positifs), comparaison phonétique (`cleSon`, `distanceMax`), élisions l'/d'/qu'.
- **Apprentissage** sur le téléphone : toucher un mot → suggestions → choix ; mémorisé
  (`pjc25_motsAppris`) ; « 📤 Envoyer mes mots appris à l'équipe » (si FORMULAIRE configuré).
- Après chaque modification du correcteur : relancer les tests de faux positifs (phrases ordinaires
  inchangées) et de rappel (exemples corrigés).

### 3.6 Réorganiseur de notes (sans IA, local)
- Bouton **🧩 Réorganiser** / **↩ Texte original** ; sections : Motif, Symptômes, Antécédents et allergies,
  Médicaments, Évaluation, Conseils donnés, Plan et suivi, Autres.
- Commandes vocales « **section conseils** », « section plan »… (valent jusqu'à la commande suivante).
- Découpe des longues phrases sans ponctuation en idées (`decouperIdees`, `DEBUTS_IDEE`, `PAS_DE_COUPE_APRES`) ;
  une idée sans mot-clé complète la précédente. Relancer sur un texte réorganisé donne le même résultat.

- **Mise à jour 19 déc.** : `classerPhrase` donne des **points** à chaque section (mot-clé `!` = 2, `~` = 0,5,
  nom de médicament reconnu = +2) et prend la plus forte (égalité : motif, antécédents, conseils, plan, évaluation,
  médicaments, symptômes). Nouveaux mots : motif (« téléphone pour », « appelle »), antécédents (MPOC, asthme, HTA,
  « souffre de »), symptômes (expectorations, essoufflée, « que d'habitude »), plan (« j'ai fait », « je sers »).
  `decouperIdees` coupe avant « et elle/il/je/on », jamais après « car/parce/quand » ; l'apostrophe est bien gérée
  (« d'insomnie » → insomnie). Une suite « mais…/et… » de la même section reste dans la même puce.

### 3.6b Rangement par IA (onglet Pharmacien)
- **Option gratuite (par défaut)** : bouton-lien « ✨ Ranger avec Claude (mon compte) » (`RANGEUR_CLAUDE`) : copie le texte
  dicté puis ouvre une page claude.ai (artifact « Rangeur de notes du pharmacien », capacité `sample`) qui range la note avec
  le compte Claude de la personne connectée. Pour PJC25 : la page appartient au compte du propriétaire ; elle doit être
  partagée aux collègues (ou recréée sur leur compte) — sinon le lien ne s'ouvre pas pour eux.
- **Par le téléphone** (quand le réseau de la pharmacie bloque claude.ai) : le PC envoie son texte complet au téléphone
  (`texteVersTelephone`, message `t:"texte"`, 2 s après chaque modification et à la connexion). Sur la page du téléphone,
  « ✨ Copier la note et ouvrir Claude » copie ce texte et ouvre `RANGEUR_CLAUDE` (constante dans `dictee.js`) ; on recolle
  les notes rangées puis « Envoyer les notes rangées à l'ordinateur » (message `t:"ranges"`) → `window.recevoirRanges` sur
  le PC relit le format « TITRE :\n- phrase » avec `organiserNotes`.
- **Option payante (cachée tant qu'aucune clé)** : « 🔑 Option clé API (payante) », détaillée ci-dessous.
- Appel **direct du navigateur** à `https://api.anthropic.com/v1/messages` (en-têtes `x-api-key`, `anthropic-version: 2026-10-21`,
  `anthropic-beta: server-side-fallback-2026-07-01`, `anthropic-dangerous-direct-browser-access: true`), modèle `claude-opus-5-5`,
  `output_config: {effort: "low", format: {type: "json_schema", schema}}` (8 tableaux : motif … autres), `fallbacks: "default"`.
- **La clé n'est jamais dans le site** : collée une fois via « 🔑 Clé IA », gardée dans `localStorage["cleIA"]` de ce poste.
  Chaque pharmacie utilise **sa propre clé** (compte console.anthropic.com, crédits prépayés, limite de dépense).
- Masquage avant envoi (`masquer`) : RAMQ, courriels, téléphones. Consigne : ne jamais dicter le nom du patient.
- Résultat gardé tant que le texte ne change pas (`ia = {texte, groupes}`) ; si le texte change, retour au rangement local.
- Fonction `rangerAvecIA(texte, cle)` + `IA_CONSIGNES` dans `_source/guide.html`, juste avant `priseDeNotes()`.

### 3.7 Protection par mot de passe (seulement si la personne le demande pour PJC25)
- Le vrai guide va dans `_source/guide.html` (dossier non publié par GitHub Pages/Jekyll car il commence par `_`).
- `index.html` publié = écran « Mot de passe » + guide **chiffré** (PBKDF2-SHA256 600 000 + AES-256-GCM),
  généré par `MOTDEPASSE="…" node _outils/chiffrer.js _source/guide.html index.html`.
- Le mot de passe **n'est jamais** écrit dans le dépôt ni dans un commit : le **demander** à la personne
  (il est **différent** de celui du guide d'origine).
- Points importants (bugs déjà corrigés dans l'original — reprendre la version actuelle de `chiffrer.js`) :
  attendre `load` avant `document.open/write` ; intégrer `dictee.js` **dans** la page chiffrée
  (remplacement par fonction, pas par chaîne, à cause de `$&`) ; « Se souvenir sur cet appareil »
  stocke la clé dérivée (`pjc25_guideCle`).
- Vérifier que `…/_source/guide.html` donne **404** sur le site publié.

### 3.8 Autres petites nouveautés
- Condition **Psoriasis** (Peau) : diagnostic d'un médecin ? Oui → prise en charge ; Non → référer
  médecin / Clic Santé. **Confirmer** avec la personne si PJC25 la veut et avec quelle priorité.
- Hot-dog et Bobby : **toujours cachés à l'ouverture**, visibles seulement après un clic (pas mémorisé).
  Bobby = chameau dessiné (SVG) en sarrau, sans pouce levé. Demander si PJC25 veut les mascottes.
- Page **« Quoi de neuf ? »** : ajouter une ligne pour chaque nouveauté portée + mettre à jour `VERSION`.

### 3.8b Nouveautés du 16 décembre 2026 (ergonomie)
- **Retour du pharmacien = deux onglets partout** : dans `construireArbre`, `rdvPharm` affiche les
  fenêtres « 🧍 Patient sur place / 📞 Patient au téléphone » par défaut (`o.deuxFen !== false`).
  Avant, seules certaines conditions les avaient (ex. l'ITSS ne les montrait pas).
- **Questions** : boutons Oui / Non côte à côte (`.options.duo`, classes `.opt.oui` / `.opt.non`,
  `<kbd>O</kbd>`/`<kbd>N</kbd>`) quand il y a 2 réponses courtes ; indicateur d'étape (points +
  « Question X sur Y » ou « encore N au plus », calculé par `restantes()` min/max du reste de l'arbre).
- **Raccourcis clavier** (écouteur `keydown` global, ignoré si `#modalQR` ouvert ou touche Ctrl/Alt/Meta) :
  `/` = focus recherche, Entrée dans `#q` = 1er résultat, O/N et 1–9 = réponses, Échap = accueil.
  Recherche en autofocus seulement si `matchMedia("(pointer:fine)")`.
- **Page catégorie** : `.cat-page` avec bordure haute à la couleur de la tuile (`--c`), en-tête icône + titre,
  fil « Accueil › Catégorie » ; chaque condition a une bande gauche `prio-P1/P2/P3/NA`.
- **Fil d'Ariane cliquable** : `.lien-cat` (dans questions et résultats) → `categorie()`.
- **Onglet Pharmacien en 2 colonnes** (`main.large`, max 1240px) : à gauche le texte dicté `#docTexte`
  + pastille `#telPastille` (attente/on/off, point qui pulse) ; à droite les sections en cartes, recalculées
  à chaque `input` (`organiserNotes` / `texteDesSections` dans `dictee.js`), glisser-déposer ou toucher
  la phrase puis la section, ✕ pour retirer ; boutons « Copier les notes organisées » et « Copier le texte dicté ».
  `recevoirTexte` déclenche un événement `input` sur la zone.
- **Code QR dans une fenêtre** (`fenetreQR(html)` dans `dictee.js`, `#modalQR`) : se ferme toute seule
  au « hello » du téléphone (pastille verte), ✕ ou clic sur le fond = `fermerTelephone()`.

- **Conditions en cartes** (page catégorie + résultats de recherche, classe `.options.cartes`) :
  2–3 colonnes sur ordinateur (`main:has(.cat-page){max-width:1120px}`), carte blanche avec bande gauche
  couleur de la priorité, ou couleur de la catégorie (`--c` via `styleCat`) s'il n'y en a pas ; plus de « — » gris.
  Résumé sous le nom par `resumeCond(c)` : « P1 · Sur place » / « P2 · Retour 1 à 2 jours », « 💉 RDV infirmière »,
  « ⏳ délai ». **Pas** de nombre de questions (refusé par l'utilisateur). Les pastilles « Fréquentes » sans priorité n'ont plus de « — ».
- **Animations douces** : `#app>.card` glisse (entree .28s), `.banniere` pop, cartes qui montent en cascade ;
  désactivées si `prefers-reduced-motion`.
- **Tous les résultats** (sauf refus/urgence, niveau "stop") ont 2 onglets sur place / téléphone : la fonction `fin()` de `construireArbre` convertit `actions` en `fenetres` (mêmes étapes) sauf si `deuxFen: false`. Couvre RDV infirmière, Ajout Rx (MDF / GAP), Ajustement Rx.
- « Conditions non listées » retiré des pages de catégorie (reste en tuile d'accueil et si la recherche ne trouve rien).

### 3.9 Service worker (important)
- Ne **jamais** intercepter d'autres domaines (sinon le flux du relais ntfy est mis en cache) :
  `if (new URL(e.request.url).origin !== location.origin) return;`
- Requêtes avec `{ cache: "no-cache" }` et `register("sw.js", { updateViaCache: "none" })`.
- Changer le nom du cache (`pjc25-vN`) quand la structure change.

## 4. Publier
1. Modifier, tester (§5), mettre à jour `VERSION` + `NOUVEAUTES`.
2. (Si mot de passe) rechiffrer `index.html`.
3. Commit + push sur `main`, puis vérifier que **GitHub Pages a bien publié le dernier commit** :
   `gh api repos/Badr9502/Guide-accueil-PJC25/deployments --jq '.[0].sha'`.
   Il est arrivé que GitHub republie l'ancien commit : dans ce cas, un commit vide (`--allow-empty`) relance la publication.

## 5. Tester (Playwright, Chromium déjà installé)
- Servir le dossier en local (`python3 -m http.server`) et parcourir : accueil, chaque catégorie,
  **tous les arbres de `CATEGORIES` mènent à un résultat**, copie du résumé, Prolongation (+ notes),
  dictée (simuler `EventSource`/`fetch` du relais et `SpeechRecognition` dans un `addInitScript`).
- Si mot de passe : mauvais / bon mot de passe, **plusieurs réouvertures** (aussi avec ressources
  ralenties), lien du code QR sans mot de passe, contenu illisible sans mot de passe.
- Prendre des captures d'écran ordinateur **et** téléphone avant de publier.
