const MENU = [
  {
    id: 'main', title: 'Main', subtitle: 'Réglages essentiels de tournage', children: [
      setting('rec-frame-rate', 'Rec Frame Rate', 'Cadence d’enregistrement du projet.', 'Main → Rec Frame Rate',
        'Détermine le nombre d’images enregistrées par seconde. Le choix doit rester cohérent avec la cadence de diffusion et le rendu de mouvement souhaité.',
        [['23.98p / 25p / 29.97p', 'Cadences courantes pour une lecture en temps réel.'], ['50p / 59.94p', 'Plus fluide et utile pour un ralenti léger en postproduction.'], ['100p / 119.88p', 'Haute cadence pour ralenti, avec contraintes accrues de débit, lumière et format.']],
        'En Europe, 25p reste une base très simple pour beaucoup de productions web/documentaires. Choisis la cadence avant de régler le shutter.'),
      setting('white-balance', 'White Balance', 'Balance des blancs et température de couleur.', 'Main → White Balance',
        'Corrige la dominante liée à la lumière ambiante ou permet au contraire de choisir volontairement une dominante.',
        [['Auto', 'La caméra adapte automatiquement la balance des blancs.'], ['C.Temp./Filter', 'Réglage manuel de la température de couleur et de la correction colorimétrique.'], ['Custom 1/2/3', 'Mémorisation d’une balance des blancs mesurée.']],
        'En tournage maîtrisé, préfère une valeur fixe ou une balance personnalisée : une dérive automatique pendant un plan est beaucoup plus difficile à corriger qu’une légère erreur constante.'),
      setting('picture-profile', 'Picture Profile', 'Profils gamma/couleur hors workflow Log dédié.', 'Main → Picture Profile',
        'Permet de charger des combinaisons de gamma, espace couleur et paramètres d’image. Selon ton workflow, certains profils peuvent être remplacés par les modes Log dédiés ou S-Cinetone.',
        [['Off', 'Aucun Picture Profile actif.'], ['PP1–PP11', 'Emplacements préconfigurés/modifiables selon la configuration caméra.']],
        'Pour une V1 BOS simple : distingue surtout S-Cinetone, Picture Profile classique et Log Shooting. Évite de cumuler des logiques de réglage différentes sans raison.'),
      setting('file-format', 'File Format', 'Codec / famille de format vidéo.', 'Main → File Format',
        'Choisit la famille de codec utilisée pour enregistrer les fichiers vidéo. Le format influence la qualité, le débit, la compatibilité et la charge en postproduction.',
        [['XAVC HS 4K', 'HEVC/H.265 : fichiers efficaces mais décodage plus exigeant.'], ['XAVC S 4K', 'H.264 long-GOP : bon compromis de compatibilité.'], ['XAVC S-I 4K', 'All-Intra : fichiers plus lourds, montage souvent plus confortable.']],
        'Le “meilleur” codec dépend autant de la postproduction que du tournage. Pour choisir la carte et la durée d’enregistrement, renvoie-toi à MEDIA.'),
      setting('steadyshot', 'SteadyShot', 'Stabilisation du boîtier.', 'Main → SteadyShot',
        'Active et configure la stabilisation. Le mode choisi dépend du type de plan, de l’optique et du besoin de conserver tout l’angle de champ.',
        [['Off', 'Aucune stabilisation interne.'], ['Standard', 'Stabilisation avec recadrage limité.'], ['Active', 'Stabilisation renforcée avec recadrage supplémentaire.']],
        'Sur trépied, slider ou certains rigs, teste le mode Off : une stabilisation active peut parfois créer des micro-corrections indésirables.'),
      setting('focus-mode', 'Focus Mode', 'Mode autofocus ou manuel.', 'Main → Focus Mode',
        'Détermine si la mise au point est automatique, continue ou manuelle.',
        [['AF-C', 'Autofocus continu, le plus utile en vidéo pour un sujet mobile.'], ['MF', 'Mise au point manuelle.']],
        'AF-C est puissant sur la FX3, mais la vitesse de transition et la sensibilité de changement de sujet comptent autant que le simple choix AF/MF.'),
      setting('focus-area', 'Focus Area', 'Zone utilisée par l’autofocus.', 'Main → Focus Area',
        'Détermine dans quelle partie de l’image la caméra cherche le sujet à mettre au point.',
        [['Wide', 'La caméra choisit dans une grande partie de l’image.'], ['Zone', 'Recherche dans une zone définie.'], ['Spot', 'Zone AF plus précise et positionnable.'], ['Tracking', 'Suit un sujet sélectionné.']],
        'Pour un tournage documentaire, Tracking + détection de visage/œil est souvent très efficace, mais garde un moyen rapide de reprendre la main.'),
    ]
  },
  {
    id: 'shooting', title: 'Shooting', subtitle: 'Qualité, enregistrement, média et modes', children: [
      {
        id: 'image-quality', title: 'Image Quality/Rec', subtitle: 'Codec, cadence, Log, proxy…', children: [
          setting('log-shooting', 'Log Shooting Setting', 'Choix du workflow S-Log : Flexible ISO / Cine EI.', 'Shooting → Image Quality/Rec → Log Shooting Setting',
            'Configure le fonctionnement de l’enregistrement Log. Les trois modes Log n’utilisent pas l’ISO de la même manière.',
            [['Off', 'Le mode Log dédié est désactivé.'], ['Flexible ISO', 'S-Log avec réglage de sensibilité ISO comme variable d’exposition.'], ['Cine EI Quick', 'Enregistrement sur un Base ISO avec sélection automatique de la base en fonction de l’EI.'], ['Cine EI', 'Workflow cinéma : enregistrement au Base ISO, l’EI sert principalement à piloter l’exposition/monitoring.']],
            'Si ton but est d’apprendre une méthode reproductible, Cine EI est le mode le plus pédagogique : base ISO fixe, exposition pensée séparément du “gain”.',
            'En Log, les valeurs affichées et certains comportements du boîtier changent selon le mode choisi.'),
          setting('proxy', 'Proxy Settings', 'Création de fichiers proxy en parallèle.', 'Shooting → Image Quality/Rec → Proxy Settings',
            'Permet d’enregistrer des fichiers légers en parallèle des originaux pour accélérer les transferts ou le montage.',
            [['Proxy Recording: On', 'Enregistre un proxy en plus du fichier principal.'], ['Proxy Recording: Off', 'Pas de proxy généré.']],
            'Très utile en documentaire ou workflow distant si les fichiers doivent circuler rapidement.'),
          setting('shooting-mode-setting', 'Shooting', 'Paramètres liés au mode de tournage et cadence.', 'Shooting → Image Quality/Rec → Shooting',
            'Regroupe les paramètres de tournage liés au format actif et aux modes vidéo disponibles.', [],
            'Dans cette V1, on se concentre volontairement sur le mode Movie. S&Q pourra être ajouté ensuite.'),
        ]
      },
      {
        id: 'media', title: 'Media', subtitle: 'Cartes et support d’enregistrement', children: [
          setting('format', 'Format', 'Formater une carte dans la caméra.', 'Shooting → Media → Format',
            'Initialise la carte mémoire pour la caméra. Le formatage supprime les fichiers présents sur la carte.', [],
            'Sur un tournage important : vérifie deux fois le slot sélectionné avant de formater.',
            'Action destructive : sauvegarde les rushes avant formatage.'),
          {
            id: 'rec-media-settings', title: 'Rec. Media Settings', subtitle: 'Support utilisé pour l’enregistrement', children: [
              setting('recording-media', 'Recording Media', 'Choix du slot d’enregistrement.', 'Shooting → Media → Rec. Media Settings → Recording Media',
                'Détermine le support utilisé pour les images enregistrées et la stratégie entre les deux slots.',
                [['Slot 1', 'Enregistrement sur la carte du slot 1.'], ['Slot 2', 'Enregistrement sur la carte du slot 2.'], ['Auto Switch Media', 'Peut basculer automatiquement vers l’autre carte selon la configuration.']],
                'Si tu utilises les deux slots, définis clairement avant le tournage si tu veux continuité, séparation ou sécurité.')
            ]
          },
          setting('display-media-info', 'Display Media Info.', 'Temps restant et capacité des cartes.', 'Shooting → Media → Display Media Info.',
            'Affiche les informations de support et le temps d’enregistrement restant estimé.', [],
            'Pour une estimation avant le tournage, MEDIA reste plus pratique ; ici tu contrôles la situation réelle dans la caméra.'),
        ]
      },
      {
        id: 'shooting-mode', title: 'Shooting Mode', subtitle: 'Type de contrôle d’exposition', children: [
          setting('exposure-control-type', 'Exposure Ctrl Type', 'P/A/S/M ou Flexible Exposure.', 'Shooting → Shooting Mode → Exposure Ctrl Type',
            'Détermine la logique utilisée pour contrôler l’exposition en vidéo. En Flexible Exposure, certaines composantes peuvent être passées indépendamment en Auto ou Manual.',
            [['P/A/S/M Mode', 'Logique classique avec modes programme, priorité ou manuel.'], ['Flexible Exp. Mode', 'Permet de basculer séparément iris, shutter et ISO entre Auto et Manual.']],
            'Pour un opérateur qui travaille vite, Flexible Exp. Mode peut être très pratique, mais il faut vérifier visuellement quelles valeurs sont réellement en Auto.'),
        ]
      },
      {
        id: 'marker-display', title: 'Marker Display', subtitle: 'Cadres et repères de composition', children: [
          setting('marker-display-setting', 'Marker Display', 'Activation des marqueurs à l’écran.', 'Shooting → Marker Display → Marker Display',
            'Active les repères de cadre et de sécurité dans le moniteur. Ils n’apparaissent pas dans l’image enregistrée.',
            [['On', 'Affiche les marqueurs configurés.'], ['Off', 'Masque les marqueurs.']],
            'Très utile pour livrer simultanément en 16:9 et vertical : utilise les marqueurs pour protéger la composition dès le tournage.'),
          setting('aspect-marker', 'Aspect Marker', 'Repère d’un ratio d’image.', 'Shooting → Marker Display → Aspect Marker',
            'Affiche un cadre de référence pour visualiser un ratio de livraison différent de celui du fichier enregistré.', [],
            'Si le projet prévoit plusieurs déclinaisons social media, cadre pour la version la plus contraignante plutôt que de “voir ça au montage”.'),
        ]
      }
    ]
  },
  {
    id: 'exposure-color', title: 'Exposure / Color', subtitle: 'Shutter, ISO, WB, LUT, Zebra', children: [
      {
        id: 'exposure', title: 'Exposure', subtitle: 'Shutter, ISO, EI et exposition', children: [
          setting('shutter-mode', 'Shutter Mode', 'Affichage en vitesse ou en angle.', 'Exposure / Color → Exposure → Shutter Mode',
            'Choisit la manière d’exprimer le temps d’exposition en vidéo. Depuis le firmware 6.00, la FX3 peut travailler directement en angle d’obturateur.',
            [['Speed', 'Le temps d’exposition est exprimé comme une vitesse : 1/50, 1/100…'], ['Angle', 'Le temps d’exposition est exprimé en degrés : 180°, 90°…']],
            'Pour une logique cinéma, Angle est plus confortable : à 180°, la relation entre cadence et shutter reste automatiquement cohérente quand tu changes de frame rate.',
            'Le passage Speed ↔ Angle conserve des mémoires séparées : vérifie toujours la valeur après avoir changé de mode.'),
          setting('iso', 'ISO', 'Sensibilité/gain selon le mode actif.', 'Exposure / Color → Exposure → ISO',
            'Règle la sensibilité lorsque le workflow actif utilise l’ISO comme variable d’exposition. En Cine EI, le raisonnement change : on travaille autour d’un Base ISO et d’un Exposure Index.', [],
            'Avant de modifier l’ISO, regarde si tu es en Flexible ISO, Cine EI Quick ou Cine EI. Le même geste n’a pas la même signification.'),
          setting('base-iso', 'Base ISO', 'Choix de la base faible ou haute en Cine EI.', 'Exposure / Color → Exposure → Base ISO',
            'En Cine EI, sélectionne la sensibilité de base sur laquelle l’enregistrement est réellement fondé. La FX3 dispose de deux bases afin de s’adapter à des niveaux de lumière différents tout en conservant une latitude optimisée.',
            [['Low', 'Base ISO faible : adaptée quand tu disposes de suffisamment de lumière.'], ['High', 'Base ISO haute : utile quand le niveau lumineux baisse.']],
            'Ne monte pas “l’ISO” par réflexe en Cine EI : demande-toi d’abord si tu dois changer de Base ISO ou simplement d’EI.'),
          setting('exposure-index', 'Exposure Index', 'Indice d’exposition utilisé en Cine EI.', 'Exposure / Color → Exposure → Exposure Index',
            'L’EI modifie la référence d’exposition/monitoring sans fonctionner comme un ISO classique. Il sert à choisir comment tu places ton exposition par rapport au Base ISO.', [],
            'C’est un excellent outil pour normaliser ta manière d’exposer le S-Log3. Une V2 pourra intégrer un petit schéma “Base ISO vs EI”.'),
        ]
      },
      {
        id: 'white-balance-group', title: 'White Balance', subtitle: 'Température et transitions', children: [
          setting('wb-detail', 'White Balance', 'Température de couleur / presets / custom.', 'Exposure / Color → White Balance → White Balance',
            'Règle la balance des blancs afin de neutraliser ou de contrôler volontairement la dominante colorée de la scène.',
            [['Auto', 'Correction automatique.'], ['Daylight / Shade / Cloudy…', 'Presets pour conditions courantes.'], ['C.Temp./Filter', 'Température et filtre couleur réglés manuellement.'], ['Custom 1/2/3', 'Mesure et mémorisation personnalisée.']],
            'Pour des plans raccords, évite Auto sauf nécessité documentaire claire.'),
          setting('shockless-wb', 'Shockless WB', 'Adoucit les changements de balance des blancs.', 'Exposure / Color → White Balance → Shockless WB',
            'Règle la vitesse à laquelle la caméra passe d’une balance des blancs à une autre afin d’éviter un saut colorimétrique brutal pendant l’enregistrement.', [],
            'Utile si tu assumes un changement de WB pendant un plan, mais ce n’est pas un substitut à une balance cohérente dès le départ.'),
        ]
      },
      {
        id: 'color-tone', title: 'Color / Tone', subtitle: 'Look, Picture Profile et LUT', children: [
          setting('select-lut', 'Select LUT', 'Choix de la LUT de monitoring.', 'Exposure / Color → Color/Tone → Select LUT',
            'Sélectionne la LUT utilisée par les fonctions de monitoring quand le workflow Log est actif.', [],
            'Une LUT de monitoring n’est pas l’exposition elle-même. Expose à partir de références mesurables — waveform, zebra, gris, peau — puis utilise la LUT pour juger le rendu.'),
          setting('manage-luts', 'Manage User LUTs', 'Importer et gérer des LUT utilisateur.', 'Exposure / Color → Color/Tone → Manage User LUTs',
            'Permet de gérer des LUTs personnalisées pour l’affichage et certains workflows associés.', [],
            'Nomme tes LUTs de façon explicite. Sur un plateau, “Client_v7_final2” n’aide personne.'),
        ]
      },
      {
        id: 'zebra', title: 'Zebra Display', subtitle: 'Repère d’exposition', children: [
          setting('zebra-display', 'Zebra Display', 'Active les zébras.', 'Exposure / Color → Zebra Display → Zebra Display',
            'Affiche un motif sur les zones de l’image atteignant la plage de luminance définie. C’est une aide de mesure, pas une correction de l’image.',
            [['On', 'Zebra actif.'], ['Off', 'Zebra masqué.']],
            'Le zébra devient vraiment utile quand tu sais ce que tu mesures : peau, blanc, gris ou seuil de clipping.'),
          setting('zebra-level', 'Zebra Level', 'Définit le niveau de luminance ciblé.', 'Exposure / Color → Zebra Display → Zebra Level',
            'Détermine le niveau ou la plage de signal sur laquelle le zebra apparaît.', [],
            'Une V2 pourra proposer des presets pédagogiques selon le workflow : S-Log3, S-Cinetone, peau claire/foncée, blanc de référence, etc.'),
        ]
      }
    ]
  },
  {
    id: 'focus', title: 'Focus', subtitle: 'AF, tracking, détection et peaking', children: [
      {
        id: 'af-mf', title: 'AF / MF', subtitle: 'Comportement de l’autofocus', children: [
          setting('af-transition-speed', 'AF Transition Speed', 'Vitesse des transitions autofocus.', 'Focus → AF/MF → AF Transition Speed',
            'Règle la rapidité avec laquelle la mise au point se déplace d’un sujet à un autre.', [],
            'Une transition plus lente donne souvent un mouvement plus cinématographique ; une transition rapide est utile pour le run-and-gun ou le sport.'),
          setting('af-subject-shift', 'AF Subj. Shift Sensitivity', 'Facilité avec laquelle l’AF abandonne un sujet.', 'Focus → AF/MF → AF Subj. Shift Sensitivity',
            'Contrôle la propension de l’autofocus à quitter le sujet actuel lorsqu’un autre élément entre dans la zone de mise au point.', [],
            'Si quelque chose passe brièvement devant ton personnage, baisse la sensibilité au changement pour éviter que l’AF saute immédiatement sur l’obstacle.'),
          setting('af-assist', 'AF Assist', 'Permet d’intervenir manuellement pendant l’AF.', 'Focus → AF/MF → AF Assist',
            'Permet d’utiliser la bague de mise au point pour modifier manuellement la cible de mise au point pendant l’autofocus, avec des optiques compatibles.', [],
            'Très utile pour garder la vitesse de l’AF tout en pouvant “indiquer” au système vers quel plan tu veux aller.'),
        ]
      },
      {
        id: 'face-eye', title: 'Face / Eye AF', subtitle: 'Détection et priorité sujet', children: [
          setting('face-eye-priority', 'Face/Eye Prior. in AF', 'Priorité visage/œil dans l’autofocus.', 'Focus → Face/Eye AF → Face/Eye Prior. in AF',
            'Autorise l’AF à privilégier un visage ou un œil détecté.', [['On', 'Détection prioritaire active.'], ['Off', 'Pas de priorité visage/œil.']],
            'En documentaire et interview mobile, c’est l’un des réglages qui peut réellement sécuriser un plan — à condition de surveiller ce que la caméra verrouille.'),
          setting('face-eye-subject', 'Face/Eye Subject', 'Type de sujet recherché.', 'Focus → Face/Eye AF → Face/Eye Subject',
            'Détermine le type de sujet utilisé pour la reconnaissance visage/œil selon les options disponibles dans le firmware.', [],
            'Sur un tournage humain classique, vérifie ce réglage si l’AF paraît soudain “moins intelligent” après qu’une autre personne a utilisé la caméra.'),
        ]
      },
      {
        id: 'peaking', title: 'Peaking Display', subtitle: 'Aide de mise au point manuelle', children: [
          setting('peaking-display', 'Peaking Display', 'Surligne les zones de contraste nettes.', 'Focus → Peaking Display → Peaking Display',
            'Ajoute un contour coloré autour des zones que la caméra estime nettes, afin d’aider la mise au point manuelle.', [['On', 'Peaking visible.'], ['Off', 'Peaking masqué.']],
            'Le peaking est une aide visuelle, pas une mesure absolue. Pour une MAP critique, utilise aussi le grossissement.'),
        ]
      }
    ]
  },
  {
    id: 'setup', title: 'Setup', subtitle: 'Affichage, monitoring et configuration', children: [
      {
        id: 'display-option', title: 'Display Option', subtitle: 'LUT, de-squeeze et affichage', children: [
          setting('display-lut', 'Display LUT', 'Affiche la LUT de monitoring.', 'Setup → Display Option → Display LUT',
            'Active l’affichage avec LUT sur les écrans/sorties compatibles sans nécessairement modifier le signal Log enregistré.', [['On', 'Monitoring avec LUT.'], ['Off', 'Affichage du signal sans LUT.']],
            'Vérifie toujours ce qui est seulement affiché et ce qui est réellement enregistré. C’est une source classique de confusion sur les plateaux.'),
          setting('desqueeze', 'De-Squeeze Display', 'Corrige l’affichage pour optiques anamorphiques.', 'Setup → Display Option → De-Squeeze Display',
            'Applique un désanamorphosage à l’affichage afin de prévisualiser correctement une image tournée avec une optique anamorphique compatible avec le ratio choisi.', [],
            'Fonction de monitoring : elle sert à cadrer correctement, pas à remplacer le traitement anamorphique final en postproduction.'),
        ]
      },
      {
        id: 'setup-option', title: 'Setup Option', subtitle: 'Version et maintenance', children: [
          setting('version', 'Version', 'Affiche la version du firmware.', 'Setup → Setup Option → Version',
            'Permet de vérifier la version du logiciel système installée sur la caméra.', [],
            'Cette V1 BOS est documentée sur la base du Help Guide FX3 Ver.2+ et du firmware 7.02 disponible en mars 2026.'),
        ]
      }
    ]
  }
];

function setting(id, title, subtitle, path, description, options = [], tip = '', warning = '') {
  return { id, title, subtitle, path, description, options, tip, warning, type: 'setting' };
}

const state = { stack: [MENU[0]], selected: null };
const menuList = document.querySelector('#menuList');
const searchResults = document.querySelector('#searchResults');
const menuHeader = document.querySelector('#menuHeader');
const backBtn = document.querySelector('#backBtn');
const breadcrumb = document.querySelector('#breadcrumb');
const infoPanel = document.querySelector('#infoPanel');
const searchInput = document.querySelector('#searchInput');
const clearSearch = document.querySelector('#clearSearch');
const themeToggle = document.querySelector('#themeToggle');
const familyRail = document.querySelector('#familyRail');

const FAMILY_ICONS = {
  main: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M7 4v6M4 17h16M17 14v6"/></svg>`,
  shooting: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="6" width="14" height="12" rx="2"/><path d="m17.5 10 3-2v8l-3-2z"/><circle cx="10.5" cy="12" r="2.7"/></svg>`,
  'exposure-color': `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1"/></svg>`,
  focus: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3H4a1 1 0 0 0-1 1v4M16 3h4a1 1 0 0 1 1 1v4M8 21H4a1 1 0 0 1-1-1v-4M16 21h4a1 1 0 0 0 1-1v-4"/><circle cx="12" cy="12" r="3.5"/></svg>`,
  setup: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 .6 1.7 1.7 0 0 0-.4 1.1V21h-4v-.1A1.7 1.7 0 0 0 8.6 19.4a1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.2 15a1.7 1.7 0 0 0-.6-1 1.7 1.7 0 0 0-1.1-.4H2.4v-4h.1A1.7 1.7 0 0 0 4.2 8.6a1.7 1.7 0 0 0-.34-1.88l-.06-.06 2.83-2.83.06.06A1.7 1.7 0 0 0 8.6 4.2a1.7 1.7 0 0 0 1-.6 1.7 1.7 0 0 0 .4-1.1V2.4h4v.1a1.7 1.7 0 0 0 1 1.7 1.7 1.7 0 0 0 1.88-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 19.4 8.6a1.7 1.7 0 0 0 .6 1 1.7 1.7 0 0 0 1.1.4h.1v4h-.1a1.7 1.7 0 0 0-1.7 1Z"/></svg>`
};

function renderFamilyRail() {
  const activeTop = state.stack[0]?.id || null;
  familyRail.innerHTML = '';
  MENU.forEach(item => {
    const btn = document.createElement('button');
    btn.className = 'family-btn' + (activeTop === item.id ? ' active' : '');
    btn.title = item.title;
    btn.setAttribute('aria-label', item.title);
    btn.innerHTML = `<span class="family-icon">${FAMILY_ICONS[item.id] || FAMILY_ICONS.main}</span><span class="family-label">${item.title}</span>`;
    btn.addEventListener('click', () => {
      state.stack = [item];
      state.selected = null;
      searchInput.value = '';
      exitSearch();
      renderMenu();
      resetInfo();
    });
    familyRail.appendChild(btn);
  });
}

function currentItems() {
  if (!state.stack.length) return MENU;
  return state.stack[state.stack.length - 1].children || [];
}

function renderMenu() {
  renderFamilyRail();
  const items = currentItems();
  menuList.innerHTML = '';
  items.forEach((item, i) => {
    const btn = document.createElement('button');
    btn.className = 'menu-item' + (state.selected?.id === item.id ? ' active' : '');
    btn.innerHTML = `
      <span class="item-index">${String(i + 1).padStart(2, '0')}</span>
      <span class="item-copy">
        <div class="item-title">${item.title}</div>
        <div class="item-sub">${item.subtitle || (item.type === 'setting' ? 'Réglage' : 'Sous-menu')}</div>
      </span>
      ${item.type === 'setting' ? '<span class="item-badge">INFO</span>' : '<span class="item-arrow">›</span>'}
    `;
    btn.addEventListener('click', () => selectItem(item));
    menuList.appendChild(btn);
  });

  const path = state.stack.map(x => x.title);
  breadcrumb.textContent = path.length ? path.join('  /  ') + (state.selected ? `  /  ${state.selected.title}` : '  /') : 'FX3 · MOVIE';
  backBtn.disabled = state.stack.length <= 1;
  const active = state.stack[state.stack.length - 1];
  if (active) {
    menuHeader.innerHTML = `<div class="eyebrow">${state.stack.length === 1 ? 'MENU TAB' : 'MENU GROUP'}</div><h1>${active.title}</h1><p>${active.subtitle || 'Sélectionne un élément pour continuer.'}</p>`;
  } else {
    menuHeader.innerHTML = `<div class="eyebrow">CAMERA MENU</div><h1>FX3 · MOVIE</h1><p>Choisis un onglet. Les intitulés du menu restent en anglais, les explications sont en français.</p>`;
  }
}

function selectItem(item) {
  if (item.type === 'setting') {
    state.selected = item;
    renderMenu();
    renderInfo(item);
    if (window.innerWidth <= 900) {
      setTimeout(() => infoPanel.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
    }
    return;
  }
  state.stack.push(item);
  state.selected = null;
  renderMenu();
  resetInfo();
}

function renderInfo(item) {
  const optionHtml = item.options?.length ? `
    <div class="section-title">OPTIONS / LOGIQUE</div>
    <div class="option-list">${item.options.map(([name, desc]) => `<div class="option-card"><div class="option-name">${name}</div><div class="option-desc">${desc}</div></div>`).join('')}</div>
  ` : '';

  const tipHtml = item.tip ? `<div class="bos-tip"><div class="tip-title">BOS TIP</div><p>${item.tip}</p></div>` : '';
  const warningHtml = item.warning ? `<div class="warning"><strong>À surveiller :</strong> ${item.warning}</div>` : '';

  infoPanel.innerHTML = `<div class="info-content">
    <div class="info-kicker">SETTING EXPLAINED</div>
    <h2>${item.title}</h2>
    <div class="info-description">${item.description}</div>
    <div class="info-path"><strong>MENU PATH</strong><br>${item.path}</div>
    ${optionHtml}
    ${tipHtml}
    ${warningHtml}
  </div>`;
}

function resetInfo() {
  infoPanel.innerHTML = `<div class="info-empty">
    <div class="info-kicker">BOS GUIDE</div>
    <h2>À quoi sert ce réglage ?</h2>
    <p>Sélectionne un élément du menu. L'explication apparaît ici avec son chemin, ses options et, quand c'est utile, un conseil de tournage.</p>
    <div class="info-note">V1.1 · Mode vidéo · contenu volontairement ciblé sur les réglages les plus utiles au plateau.</div>
  </div>`;
}

function goBack() {
  if (state.stack.length <= 1) return;
  state.stack.pop();
  state.selected = null;
  renderMenu();
  resetInfo();
}

function goHome() {
  state.stack = [MENU[0]];
  state.selected = null;
  searchInput.value = '';
  exitSearch();
  renderMenu();
  resetInfo();
}

function flatten(items, ancestors = []) {
  return items.flatMap(item => {
    const here = [...ancestors, item];
    if (item.type === 'setting') return [{ item, ancestors }];
    return flatten(item.children || [], here);
  });
}
const flatSettings = flatten(MENU);

function search(query) {
  const q = normalize(query);
  if (!q) return exitSearch();
  const terms = q.split(/\s+/).filter(Boolean);
  const results = flatSettings.map(entry => {
    const item = entry.item;
    const hay = normalize([item.title, item.subtitle, item.path, item.description, item.tip, ...(item.options || []).flat()].join(' '));
    const matches = terms.every(t => hay.includes(t));
    const score = terms.reduce((s, t) => s + (normalize(item.title).includes(t) ? 4 : 0) + (normalize(item.path).includes(t) ? 2 : 0) + (hay.includes(t) ? 1 : 0), 0);
    return { ...entry, matches, score };
  }).filter(x => x.matches).sort((a,b) => b.score - a.score).slice(0, 20);

  menuList.classList.add('hidden');
  menuHeader.classList.add('hidden');
  searchResults.classList.remove('hidden');
  searchResults.innerHTML = `<div class="search-title">${results.length} RESULT${results.length > 1 ? 'S' : ''} · “${escapeHtml(query)}”</div>`;
  if (!results.length) {
    searchResults.innerHTML += `<div class="search-empty">Aucun réglage trouvé.<br>Essaie par exemple “shutter”, “LUT”, “zebra”, “Cine EI” ou “AF”.</div>`;
    return;
  }
  results.forEach(({ item, ancestors }, i) => {
    const btn = document.createElement('button');
    btn.className = 'menu-item';
    btn.innerHTML = `
      <span class="item-index">${String(i + 1).padStart(2, '0')}</span>
      <span class="item-copy"><div class="item-title">${item.title}</div><div class="item-sub">${item.path}</div></span>
      <span class="item-badge">GO</span>`;
    btn.addEventListener('click', () => {
      state.stack = ancestors;
      state.selected = item;
      searchInput.value = '';
      exitSearch();
      renderMenu();
      renderInfo(item);
      requestAnimationFrame(() => {
        const selected = [...menuList.children].find(el => el.textContent.includes(item.title));
        selected?.scrollIntoView({ block: 'center', behavior: 'smooth' });
      });
    });
    searchResults.appendChild(btn);
  });
}

function exitSearch() {
  menuList.classList.remove('hidden');
  menuHeader.classList.remove('hidden');
  searchResults.classList.add('hidden');
  searchResults.innerHTML = '';
}

function normalize(v) {
  return String(v || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}
function escapeHtml(v) {
  return String(v).replace(/[&<>'"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
}

backBtn.addEventListener('click', goBack);
searchInput.addEventListener('input', e => search(e.target.value.trim()));
clearSearch.addEventListener('click', () => { searchInput.value = ''; exitSearch(); searchInput.focus(); });
document.querySelector('[data-action="home"]').addEventListener('click', goHome);
document.querySelector('[data-action="home"]').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') goHome(); });

const savedTheme = localStorage.getItem('bos-fx3-theme') || 'light';
setTheme(savedTheme);
themeToggle.addEventListener('click', () => setTheme(document.documentElement.dataset.theme === 'light' ? 'dark' : 'light'));
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem('bos-fx3-theme', theme);
  themeToggle.textContent = theme === 'light' ? 'LIGHT' : 'DARK';
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', theme === 'light' ? '#f3f5f7' : '#0b0d10');
}

renderMenu();

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' })
    .then(reg => reg.update())
    .catch(() => {});
}
