# Site web FB

Site vitrine statique en HTML5, CSS3 et JavaScript vanilla, prévu pour GitHub Pages.

## Tester sur Android
1. Téléchargez et décompressez `fb-site.zip`.
2. Ouvrez le dossier dans Acode (ou un éditeur équivalent).
3. Ouvrez `index.html` dans l'aperçu du navigateur.
4. Pour une navigation locale plus fiable, ouvrez le dossier complet avec un serveur local si votre éditeur le propose.

## Modifier les informations
Ouvrez `js/config.js`. C'est le fichier central :
- les cinq services, descriptions et tarifs ;
- téléphone, WhatsApp, e-mail, adresse et réseaux sociaux ;
- nom et localisation de l'entreprise.

Remplacez `À définir` uniquement par des informations confirmées. Pour WhatsApp, saisissez l'indicatif pays et le numéro, chiffres uniquement, sans `+` ni espaces (exemple de format : `243XXXXXXXXX`). Pour les réseaux sociaux, utilisez une URL complète commençant par `https://`.

## Formulaire de devis
Le formulaire vérifie les champs dans le navigateur, mais ne transmet pas les données. Pour recevoir réellement les demandes, il faudra connecter ultérieurement un service de formulaire ou un backend sécurisé. Ne publiez pas de promesse d'envoi avant cette configuration.

## Publier gratuitement sur GitHub Pages
1. Connectez-vous à GitHub et créez un dépôt public, par exemple `fb-site`.
2. Téléversez le contenu du dossier (les fichiers et dossiers, pas le fichier ZIP lui-même).
3. Dans le dépôt, ouvrez **Settings > Pages**.
4. Dans **Build and deployment**, choisissez **Deploy from a branch**.
5. Sélectionnez `main` et `/ (root)`, puis enregistrez.
6. Attendez la publication. GitHub affichera l'adresse publique du site dans la section Pages.

Le fichier `index.html` doit rester à la racine du dépôt. Respectez les noms de fichiers et les minuscules.

## Botpress
Un commentaire indique l'emplacement où coller le script officiel fourni par Botpress. Ajoutez-le seulement après avoir créé et configuré votre bot. Le contenu des pages et la FAQ sont du texte HTML accessible. Les prix et coordonnées encore inconnus sont explicitement marqués « À définir ».
