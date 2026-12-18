# site-statique
Site web publique : https://elliottdms.github.io/site-statique/
Site tailwind : https://elliottdms.github.io/site-statique/tailwind/index.html

# Partie 1 : Reproduction du Site en html et css

Avant de commencer le script, j'ai d'abord pensé a une architecture qui permetterais de plus facilement intégrer un backend. 
J'ai donc pensé à réaliser le html de sorte que toutes les informations venant d'une base de donnée et correspondant au CRUD ne soit pas directement intégré au HTML mais généré avec un script js appelé back.js. 

Back.js: son but est donc de fournir les différentes informations dynamiques. Les informations pour chaques éléments sont mis en tableau avant d'être récupéré et généré dans une div html. Seules les listes de formations et les avis sont traité dans ce script.

Cela permet donc de créer un back-end sans avoir a modifier une bonne partie du html. A la suite de ça, j'ai implémenté le css afin de former la mise en page de index.html.

# partie 2 : Reproduire avec tailwind 

Dans cette partie là, j'ai récupérer mes scripts de base (sauf le style.css) et j'ai pu implémenter tailwind grace à une commande sur WSL. J'ai ensuite préparé mon environement locale afin de pouvoir avoir accès a la vue. J'ai rencontré un problème de confusion entre windows et linux ce qui empêchais l'iuverture du serveur mais après des recherches, de l'ia et une réinstallation, j'ai pu régler ce problème en quelques heures. Après ça, j'ai commencer à implémenter tailwind dans mon html et dans mon js.

Pour le coté graphique du site, j'ai décidé de m'inspirer du design sobre de Apple, celà permet de rendre le site jolie et simple. 


Logiciels utilisé : 

En plus des logiciciels présent dans le PDF, j'ai utilisé :

IDE Vs code
chatGPT
Dev Tools
google chrome
edge
safari
