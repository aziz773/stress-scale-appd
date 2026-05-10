# Échelle du stress perçu (PSS) - Web App

Une application web simple et fluide (HTML, CSS, JS) permettant d'évaluer le niveau de stress via l'Échelle du stress perçu (Perceived Stress Scale). Ce projet est conçu pour être facilement déployé sur GitHub Pages.

## Hébergement facile sur GitHub Pages

Pour rendre cette application accessible à tous via une URL sur internet, suivez ces étapes simples pour la déployer sur **GitHub Pages** :

1. **Créer un dépôt (repository) sur GitHub** :
   - Allez sur [GitHub](https://github.com/) et connectez-vous.
   - Cliquez sur le bouton `+` en haut à droite, puis sur `New repository`.
   - Donnez-lui un nom (par exemple : `stress-scale-app`), laissez-le en mode **Public** et cliquez sur `Create repository`.

2. **Ajouter les fichiers** :
   - Sur la page de votre nouveau dépôt, cliquez sur la phrase `uploading an existing file` (importer des fichiers existants).
   - Glissez-déposez les 3 fichiers de ce projet (`index.html`, `style.css`, et `script.js`) dans le cadre prévu.
   - Ajoutez un petit message de description (commit) et cliquez sur `Commit changes`.

3. **Activer GitHub Pages** :
   - Dans votre dépôt GitHub, cliquez sur l'onglet **Settings** (Paramètres).
   - Dans le menu à gauche, descendez dans la section "Code and automation" et trouvez la partie **Pages**.
   - Sous la section **Build and deployment** / **Source**, assurez-vous que `Deploy from a branch` est sélectionné.
   - Juste en dessous, dans la section **Branch**, cliquez sur la liste déroulante (qui dit sûrement `None`) et choisissez `main` (ou `master`). Laissez le dossier sur `/ (root)`.
   - Cliquez sur **Save** (Enregistrer).

4. **Accéder à votre site** :
   - Attendez une minute ou deux. Rafraîchissez la page des paramètres `Pages`.
   - Vous verrez un encart vert apparaître avec l'URL de votre site : `Your site is live at https://[votre_nom_utilisateur].github.io/[nom_du_depot]/`.
   - Cliquez sur le lien : votre application est désormais en ligne et prête à être partagée !

### Fonctionnalités
- Design épuré, pensé pour mobile (Responsive Design).
- Inversion automatique des scores pour les questions ciblées (4, 5, 7, 8).
- Affichage clair et coloré du niveau de stress final.
- Aucun backend nécessaire, tout est traité dans le navigateur en JavaScript pur.