BOS — SIMULATEUR DE MENU V5.10

Application pédagogique Bruno OnSet pour l’entraînement aux menus Sony.

Caméras intégrées :
- Sony FX3 — firmware de référence 7.02
- Sony FX30 — firmware de référence 6.01
- Sony FX6 — firmware de référence 6.02
- Sony BURANO — firmware de référence 3.00
- Sony VENICE 2 — firmware de référence 5.00

Principes :
- Chaque caméra possède sa propre base de menus.
- FX3 / FX30 conservent leur logique visuelle Alpha/Cinema Line à onglets.
- FX6 conserve son Full Menu professionnel.
- BURANO et VENICE 2 utilisent une présentation CineAlta dédiée, sombre et à sélection orange.
- Menus et chemins en anglais ; explications en français.
- Recherche recalculée pour la caméra sélectionnée.
- Notes personnelles persistantes séparées par caméra + chemin complet.
- Interface extérieure basée sur BOS LIGHT.

Sources principales :
- Sony Help Guide FX3
- Sony Help Guide FX30
- Sony FX6 Operating Instructions / Software Version 6.x
- Sony BURANO Operating Instructions / Software Version 3.0
- Sony VENICE 2 Operating Instructions / Firmware Version 5.0

La structure BURANO et VENICE 2 reprend les rubriques et paramètres du Full Menu officiel.
Toutes les valeurs sélectionnables possibles ne sont pas encore simulées pour chaque paramètre ; elles pourront être enrichies progressivement.

Projet indépendant, non affilié à Sony.

- Correction FX6/BURANO : Edit User n’est plus affiché comme catégorie principale permanente ; l’accès se fait depuis User > Edit User Menu, puis l’écran Edit User s’ouvre au niveau supérieur.

- FX6 : ajout des pictogrammes du Full Menu recréés en SVG à partir de captures réelles de l’interface Sony.
- Les 11 catégories principales disposent désormais de leur symbole propre : User, Shooting, Project, Paint/Look, TC/Media, Monitoring, Audio, Thumbnail, Technical, Network et Maintenance.

- BURANO : ajout des pictogrammes du Full Menu recréés en SVG à partir du Full Menu visible dans le manuel Sony BURANO 3.0.
- Les catégories User, Shooting, Project, Paint/Look, TC/Media, Monitoring, Audio, Clip Operations, Technical, Network et Maintenance disposent désormais de leur symbole dans la colonne principale.
- Les catégories communes réutilisent la même famille de symboles Sony que la FX6 lorsqu’elle est identique ; Clip Operations possède son pictogramme dédié.

- BURANO V5.5 : reconstruction visuelle du Full Menu d’après le simulateur Sony officiel et le manuel MPC-2610 Firmware 3.0.
- Interface beaucoup plus compacte : bandeau gris, lignes de 27–28 px, fond noir/gris, sélection jaune/orange Sony et densité proche de l’écran caméra.
- Le footer générique BOS est masqué à l’intérieur de l’écran BURANO afin de mieux reproduire le Full Menu réel.

- VENICE 2 V5.6 : reconstruction visuelle du Full Menu d’après les simulateurs Sony officiels VENICE 2 8K et 6K.
- Le Full Menu VENICE 2 conserve les catégories texte de l’écran assistant ; aucun pictogramme BURANO/FX6 n’est ajouté artificiellement.
- Interface resserrée : bandeau gris, fond noir/gris, lignes fines, sélection ambre Sony, menu + sous-menu dans le bandeau, valeurs et sous-écrans compacts.

- VENICE 2 V5.7 : correction du Full Menu après comparaison avec une vraie VENICE 2 et le simulateur Sony.
- La navigation principale passe désormais sur une barre verticale de pictogrammes uniquement, comme sur l’écran assistant réel.
- 8 catégories : Shooting, Project, TC/Media, Monitoring, Audio, Paint, Technical, Maintenance.
- Le nom de la catégorie reste affiché dans le bandeau ; les pictogrammes ne sont plus remplacés par des libellés texte dans la barre gauche.

- VENICE 2 V5.8 : reconstruction du Full Menu à partir du simulateur Sony VENICE 2 6K exact fourni comme référence.
- Le Full Menu passe à 7 rubriques : Shooting, Project, TC/Media, Monitoring, Audio, Technical, Maintenance. Paint n’est plus une rubrique principale.
- Structure réelle à deux colonnes : icône + nom de rubrique à gauche, sous-menus directs à droite.
- Bandeau gris avec nom de rubrique et numéro de page, sélection orange, pictogrammes redessinés depuis la capture officielle.
- Un clic sur FPS/Shutter/etc. ouvre le détail dans la colonne droite ; BACK revient à la liste des sous-menus.

- BURANO V5.9 : reconstruction du Full Menu d’après le simulateur Sony officiel et la capture fournie.
- Structure réelle à deux colonnes : icône + rubrique à gauche, sous-menus directs à droite.
- User affiche directement Focus, Auto Exposure, Noise Suppression, Image Stabilization, Rec Format, Assignable Button, Multi Function Dial, All File, etc., sans niveau User Menu visible.
- Ajout du bandeau noir supérieur Stby vert, du bandeau gris de rubrique avec numéro de page, et densité/typographie rapprochées du vrai LCD.

- V5.10 : ajout d’un bouton BACK physique visible sous le simulateur BURANO et VENICE 2.
- BACK revient d’un niveau : options → sous-menu → Full Menu. Il est automatiquement désactivé au niveau racine.
