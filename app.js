const ICONS={home:'<svg viewBox="0 0 24 24"><path d="M4 11 12 4l8 7v8H4z"/><path d="M9 19v-5h6v5"/></svg>',camera:'<svg viewBox="0 0 24 24"><rect x="3" y="7" width="14" height="10" rx="2"/><circle cx="10" cy="12" r="3"/><path d="m17 10 4-2v8l-4-2"/><path d="M7 7 8 5h4l1 2"/></svg>',sun:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/></svg>',focus:'<svg viewBox="0 0 24 24"><path d="M8 3H4v4M16 3h4v4M8 21H4v-4M16 21h4v-4"/><circle cx="12" cy="12" r="3"/></svg>',play:'<svg viewBox="0 0 24 24"><path d="m9 7 8 5-8 5z"/><rect x="3" y="4" width="18" height="16" rx="2"/></svg>',network:'<svg viewBox="0 0 24 24"><path d="M4 8a12 12 0 0 1 16 0M7 12a7 7 0 0 1 10 0M10 16a3 3 0 0 1 4 0"/><circle cx="12" cy="19" r="1"/></svg>',gear:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19 13v-2l-2-.7-.7-1.7.9-1.9-1.4-1.4-1.9.9-1.7-.7L11 3H9l-.7 2.5-1.7.7-1.9-.9-1.4 1.4.9 1.9-.7 1.7L1 11v2l2.5.7.7 1.7-.9 1.9 1.4 1.4 1.9-.9 1.7.7L9 21h2l.7-2.5 1.7-.7 1.9.9 1.4-1.4-.9-1.9.7-1.7z"/></svg>',star:'<svg viewBox="0 0 24 24"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20l1.1-6.1L3 9.6l6.2-.9z"/></svg>'};
const FX3_MENU=[{"title":"My Menu","icon":"star","type":"tab","description":"Création et organisation du menu personnalisé.","children":[{"title":"My Menu Setting","type":"node","description":"Groupe de réglages « My Menu Setting ».","children":[{"title":"Add Item","type":"setting","description":"Ajoute une fonction ou un réglage à My Menu.","path":"MENU → My Menu → My Menu Setting → Add Item","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Sort Item","type":"setting","description":"Réorganise les éléments enregistrés dans My Menu.","path":"MENU → My Menu → My Menu Setting → Sort Item","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Delete Item","type":"setting","description":"Supprime un élément de My Menu.","path":"MENU → My Menu → My Menu Setting → Delete Item","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Delete Page","type":"setting","description":"Supprime une page de My Menu.","path":"MENU → My Menu → My Menu Setting → Delete Page","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Delete All","type":"setting","description":"Supprime tous les éléments enregistrés dans My Menu.","path":"MENU → My Menu → My Menu Setting → Delete All","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Display From My Menu","type":"setting","description":"Choisit si la caméra ouvre directement My Menu lorsqu’on appuie sur MENU.","path":"MENU → My Menu → My Menu Setting → Display From My Menu","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]}]},{"title":"Main","icon":"home","type":"tab","description":"Sony Main : liste de réglages de tournage et raccourcis. Les éléments renvoient vers leur vrai menu.","children":[{"title":"Main 1","type":"node","description":"Groupe de réglages « Main 1 ».","children":[{"title":"Rec Frame Rate","type":"setting","description":"Définit la cadence d’enregistrement du fichier final. Elle détermine notamment la cadence de lecture normale du clip.","realPath":"MENU → Shooting → Image Quality/Rec → Movie Settings → Rec Frame Rate","path":"MENU → Main → Main 1 → Rec Frame Rate","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Shutter Speed","type":"setting","description":"Affiche et règle directement le temps d’exposition dans Main lorsque le contrôle d’exposition actif le permet.","realPath":"MENU → Exposure/Color → Exposure → Shutter Mode / exposure control","note":"En Flexible Exposure Mode, Main affiche directement la valeur de shutter.","path":"MENU → Main → Main 1 → Shutter Speed","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Aperture","type":"setting","description":"Affiche et règle directement l’ouverture dans Main lorsque le contrôle d’exposition actif le permet.","realPath":"Main quick control","note":"En Flexible Exposure Mode, Main permet de basculer/régler directement l’ouverture.","path":"MENU → Main → Main 1 → Aperture","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"ISO","type":"setting","description":"Règle la sensibilité ISO lorsque le mode actif utilise une sensibilité ISO réglable.","realPath":"MENU → Exposure/Color → Exposure → ISO","path":"MENU → Main → Main 1 → ISO","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"White Balance","type":"setting","description":"Choisit ou règle la balance des blancs : Auto, préréglages, température/correction ou balance personnalisée.","realPath":"MENU → Exposure/Color → White Balance → White Balance","path":"MENU → Main → Main 1 → White Balance","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Picture Profile","type":"setting","description":"Configure les profils d’image, gamma et paramètres couleur hors fonctionnement Log dédié.","realPath":"MENU → Exposure/Color → Color/Tone → Picture Profile","path":"MENU → Main → Main 1 → Picture Profile","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"File Format","type":"setting","description":"Choisit le format de fichier vidéo enregistré, par exemple les familles XAVC proposées par la caméra.","realPath":"MENU → Shooting → Image Quality/Rec → File Format","path":"MENU → Main → Main 1 → File Format","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Record Setting","type":"setting","description":"Définit le débit, l’échantillonnage couleur et la profondeur de bits disponibles pour le format vidéo sélectionné.","realPath":"MENU → Shooting → Image Quality/Rec → Movie Settings → Record Setting","path":"MENU → Main → Main 1 → Record Setting","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Gamma Display Assist","type":"setting","description":"Active une conversion d’affichage pour visualiser plus naturellement certaines courbes gamma.","realPath":"MENU → Setup → Display Option → Gamma Display Assist","path":"MENU → Main → Main 1 → Gamma Display Assist","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Gamma Disp. Assist Typ.","type":"setting","description":"Choisit le type de conversion utilisé par Gamma Display Assist.","realPath":"MENU → Setup → Display Option → Gamma Disp. Assist Typ.","path":"MENU → Main → Main 1 → Gamma Disp. Assist Typ.","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Proxy Recording","type":"setting","description":"Active ou désactive l’enregistrement simultané d’un fichier proxy léger.","realPath":"MENU → Shooting → Image Quality/Rec → Proxy Settings → Proxy Recording","path":"MENU → Main → Main 1 → Proxy Recording","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Wind Noise Reduct.","type":"setting","description":"Active une réduction du bruit de vent appliquée au son enregistré avec les microphones compatibles.","realPath":"MENU → Shooting → Audio Recording → Wind Noise Reduct.","path":"MENU → Main → Main 1 → Wind Noise Reduct.","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Audio Rec Level","type":"setting","description":"Règle manuellement le niveau d’enregistrement audio.","realPath":"MENU → Shooting → Audio Recording → Audio Rec Level","path":"MENU → Main → Main 1 → Audio Rec Level","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]},{"title":"Main 2","type":"node","description":"Groupe de réglages « Main 2 ».","children":[{"title":"Log Shooting Setting","type":"setting","description":"Configure le réglage « Log Shooting Setting » de la FX3. Le détail exact dépend du mode et des autres paramètres actifs.","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888942.html","realPath":"MENU → Shooting → Image Quality/Rec → Log Shooting Setting","path":"MENU → Main → Main 2 → Log Shooting Setting"},{"title":"Shooting","type":"setting","description":"Choisit si la caméra utilise le plein format ou une zone de capture APS-C / Super 35 mm. En vidéo, le mode Super 35 recadre le champ.","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000844136.html","realPath":"MENU → Shooting → Image Quality/Rec → Shooting","path":"MENU → Main → Main 2 → Shooting"},{"title":"Format","type":"setting","description":"Formate la carte mémoire sélectionnée. Cette opération efface définitivement les données présentes sur la carte.","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000843993.html","realPath":"MENU → Shooting → Media → Format","path":"MENU → Main → Main 2 → Format"},{"title":"Recording Media","type":"setting","description":"Choisit le slot de carte utilisé pour enregistrer les vidéos, ou l’enregistrement simultané sur les deux cartes.","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000886827.html","realPath":"MENU → Shooting → Media → Rec. Media Settings → Recording Media","path":"MENU → Main → Main 2 → Recording Media"},{"title":"File Settings","type":"setting","description":"Configure le réglage « File Settings » de la FX3. Le détail exact dépend du mode et des autres paramètres actifs.","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000884355.html","realPath":"MENU → Shooting → File → File Settings","path":"MENU → Main → Main 2 → File Settings"},{"title":"Exposure Mode","type":"setting","description":"Choisit le mode d’exposition vidéo lorsque Exposure Ctrl Type est réglé sur P/A/S/M Mode.","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000867578.html","realPath":"MENU → Shooting → Shooting Mode → Exposure Mode","path":"MENU → Main → Main 2 → Exposure Mode"},{"title":"SteadyShot","type":"setting","description":"Choisit le niveau de stabilisation vidéo : Active, Standard ou Off selon le mode et la cadence.","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000854799.html","realPath":"MENU → Shooting → Image Stabilization → SteadyShot","path":"MENU → Main → Main 2 → SteadyShot"},{"title":"Focus Mode","type":"setting","description":"Choisit la méthode de mise au point disponible pour la prise de vue.","realPath":"MENU → Focus → AF/MF → Focus Mode","path":"MENU → Main → Main 2 → Focus Mode","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Focus Area","type":"setting","description":"Choisit la zone du cadre dans laquelle l’autofocus cherche et suit le sujet.","realPath":"MENU → Focus → Focus Area → Focus Area","path":"MENU → Main → Main 2 → Focus Area","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Face/Eye Prior. in AF","type":"setting","description":"Active la priorité donnée aux visages et aux yeux détectés par l’autofocus.","realPath":"MENU → Focus → Face/Eye AF → Face/Eye Prior. in AF","path":"MENU → Main → Main 2 → Face/Eye Prior. in AF","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Face/Eye Subject","type":"setting","description":"Choisit le type de sujet utilisé par la détection visage/œil.","realPath":"MENU → Focus → Face/Eye AF → Face/Eye Subject","path":"MENU → Main → Main 2 → Face/Eye Subject","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Remaining battery level","type":"setting","description":"Affiche le niveau de batterie restant dans Main.","realPath":"Main status","note":"Information d’état affichée dans Main ; ce n’est pas un réglage de menu.","path":"MENU → Main → Main 2 → Remaining battery level","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]}]},{"title":"Shooting","icon":"camera","type":"tab","description":"Tous les réglages de prise de vue disponibles en Movie/S&Q.","children":[{"title":"Image Quality/Rec","type":"node","description":"Groupe de réglages « Image Quality/Rec ».","children":[{"title":"File Format","type":"setting","description":"Choisit le format de fichier vidéo enregistré, par exemple les familles XAVC proposées par la caméra.","path":"MENU → Shooting → Image Quality/Rec → File Format","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Movie Settings","type":"node","description":"Regroupe la cadence d’enregistrement et la qualité d’enregistrement du fichier vidéo.","children":[{"title":"Rec Frame Rate","type":"setting","description":"Définit la cadence d’enregistrement du fichier final. Elle détermine notamment la cadence de lecture normale du clip.","options":["23.98p / 24.00p / 25p / 29.97p / 50p / 59.94p / 100p / 119.88p selon système et format"],"path":"MENU → Shooting → Image Quality/Rec → Movie Settings → Rec Frame Rate","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Record Setting","type":"setting","description":"Définit le débit, l’échantillonnage couleur et la profondeur de bits disponibles pour le format vidéo sélectionné.","options":["Débit / chroma / profondeur de bits disponibles selon File Format"],"path":"MENU → Shooting → Image Quality/Rec → Movie Settings → Record Setting","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]},{"title":"FPS","type":"node","description":"Réglages de cadence du mode Fixed/Variable introduit avec le firmware 7.00.","children":[{"title":"Fixed/Variable Select","type":"setting","description":"Choisit entre une cadence fixe et un mode à cadence de prise de vue variable pour créer directement du ralenti ou de l’accéléré.","options":["Fixed","Variable"],"path":"MENU → Shooting → Image Quality/Rec → FPS → Fixed/Variable Select","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"FPS Select","type":"setting","description":"Définit la cadence réelle de prise de vue lorsque le mode Fixed/Variable est utilisé.","options":["Cadence de prise de vue variable ; disponibilité selon File Format et système NTSC/PAL"],"path":"MENU → Shooting → Image Quality/Rec → FPS → FPS Select","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]},{"title":"S&Q Settings","type":"node","description":"Réglages du ralenti/accéléré traditionnel : cadence enregistrée, cadence capturée et qualité.","children":[{"title":"Rec Frame Rate","type":"setting","description":"Définit la cadence d’enregistrement du fichier final. Elle détermine notamment la cadence de lecture normale du clip.","path":"MENU → Shooting → Image Quality/Rec → S&Q Settings → Rec Frame Rate","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Frame Rate","type":"setting","description":"Définit la cadence de capture en S&Q ; sa différence avec la cadence d’enregistrement détermine le facteur de ralenti ou d’accéléré.","path":"MENU → Shooting → Image Quality/Rec → S&Q Settings → Frame Rate","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Record Setting","type":"setting","description":"Définit le débit, l’échantillonnage couleur et la profondeur de bits disponibles pour le format vidéo sélectionné.","path":"MENU → Shooting → Image Quality/Rec → S&Q Settings → Record Setting","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]},{"title":"Mode Settings","type":"setting","description":"Configure le réglage « Mode Settings » de la FX3. Le détail exact dépend du mode et des autres paramètres actifs.","options":["S&Q Mode","Fixed/Variable"],"source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1002071063.html","path":"MENU → Shooting → Image Quality/Rec → Mode Settings"},{"title":"Log Shooting Setting","type":"node","description":"Configure le mode de prise de vue Log, l’espace couleur et l’intégration de la LUT au fichier.","children":[{"title":"Log Shooting","type":"setting","description":"Active et choisit le fonctionnement Log : Off, Flexible ISO, Cine EI Quick ou Cine EI.","options":["Off","Flexible ISO","Cine EI Quick","Cine EI"],"path":"MENU → Shooting → Image Quality/Rec → Log Shooting Setting → Log Shooting","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Color Gamut","type":"setting","description":"Choisit l’espace colorimétrique utilisé lors de la prise de vue Log.","options":["S-Gamut3.Cine/S-Log3","S-Gamut3/S-Log3"],"path":"MENU → Shooting → Image Quality/Rec → Log Shooting Setting → Color Gamut","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Embed LUT File","type":"setting","description":"Détermine si le fichier LUT utilisé est intégré aux métadonnées du clip lorsque le support le permet.","options":["On","Off"],"path":"MENU → Shooting → Image Quality/Rec → Log Shooting Setting → Embed LUT File","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]},{"title":"Proxy Settings","type":"node","description":"Configure l’enregistrement simultané d’un fichier proxy plus léger.","children":[{"title":"Proxy Recording","type":"setting","description":"Active ou désactive l’enregistrement simultané d’un fichier proxy léger.","options":["On","Off"],"path":"MENU → Shooting → Image Quality/Rec → Proxy Settings → Proxy Recording","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Proxy File Format","type":"setting","description":"Choisit le codec et le format du fichier proxy.","options":["XAVC HS HD","XAVC S HD"],"path":"MENU → Shooting → Image Quality/Rec → Proxy Settings → Proxy File Format","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Proxy Rec. Settings","type":"setting","description":"Définit le débit, l’échantillonnage et la profondeur de bits du proxy.","options":["16M 4:2:0 10bit","9M 4:2:0 10bit","6M 4:2:0 8bit"],"path":"MENU → Shooting → Image Quality/Rec → Proxy Settings → Proxy Rec. Settings","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]},{"title":"Shooting","type":"setting","description":"Choisit si la caméra utilise le plein format ou une zone de capture APS-C / Super 35 mm. En vidéo, le mode Super 35 recadre le champ.","options":["On","Auto","Off"],"source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000844136.html","path":"MENU → Shooting → Image Quality/Rec → Shooting"}]},{"title":"Media","type":"node","description":"Groupe de réglages « Media ».","children":[{"title":"Format","type":"setting","description":"Formate la carte mémoire sélectionnée. Cette opération efface définitivement les données présentes sur la carte.","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000843993.html","path":"MENU → Shooting → Media → Format"},{"title":"Rec. Media Settings","type":"node","description":"Choisit le support d’enregistrement et le comportement de bascule entre les deux slots.","children":[{"title":"Recording Media","type":"setting","description":"Choisit le slot de carte utilisé pour enregistrer les vidéos, ou l’enregistrement simultané sur les deux cartes.","options":["Slot 1","Slot 2","Simult. Recording"],"source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000886827.html","path":"MENU → Shooting → Media → Rec. Media Settings → Recording Media"},{"title":"Auto Switch Media","type":"setting","description":"Permet à la caméra de basculer automatiquement sur l’autre carte lorsque le support en cours n’est plus enregistrable.","options":["On","Off"],"source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000882816.html","path":"MENU → Shooting → Media → Rec. Media Settings → Auto Switch Media"}]},{"title":"Recover Image DB","type":"setting","description":"Répare la base de données d’images de la carte lorsque la caméra détecte une incohérence ou qu’un enregistrement n’a pas été correctement finalisé.","path":"MENU → Shooting → Media → Recover Image DB","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Display Media Info.","type":"setting","description":"Affiche l’état des cartes, l’espace restant et les informations d’enregistrement disponibles pour chaque slot.","path":"MENU → Shooting → Media → Display Media Info.","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]},{"title":"File","type":"node","description":"Groupe de réglages « File ».","children":[{"title":"Write Serial Number","type":"setting","description":"Détermine si le numéro de série de la caméra est écrit dans les métadonnées des fichiers enregistrés.","path":"MENU → Shooting → File → Write Serial Number","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"File Settings","type":"node","description":"Configure la numérotation et la structure des noms de fichiers vidéo.","children":[{"title":"File Number","type":"setting","description":"Choisit la logique d’incrémentation des numéros de fichiers vidéo.","path":"MENU → Shooting → File → File Settings → File Number","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Series Counter Reset","type":"setting","description":"Réinitialise le compteur utilisé lorsque la numérotation des fichiers fonctionne en série.","path":"MENU → Shooting → File → File Settings → Series Counter Reset","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"File Name Format","type":"setting","description":"Choisit la structure du nom de fichier vidéo, notamment Standard, Camera ID/Reel ou formats basés sur un titre.","path":"MENU → Shooting → File → File Settings → File Name Format","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Cam ID + Reel# Settings","type":"setting","description":"Configure l’identifiant caméra, le numéro de bobine et la position caméra utilisés dans le nom de fichier.","path":"MENU → Shooting → File → File Settings → Cam ID + Reel# Settings","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Title Name Settings","type":"setting","description":"Définit le texte de titre utilisé dans les formats de nom de fichier qui intègrent un titre.","path":"MENU → Shooting → File → File Settings → Title Name Settings","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]}]},{"title":"Shooting Mode","type":"node","description":"Groupe de réglages « Shooting Mode ».","children":[{"title":"Exposure Mode","type":"setting","description":"Choisit le mode d’exposition vidéo lorsque Exposure Ctrl Type est réglé sur P/A/S/M Mode.","options":["Program Auto","Aperture Priority","Shutter Priority","Manual Exposure"],"source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000867578.html","path":"MENU → Shooting → Shooting Mode → Exposure Mode"},{"title":"Exposure Ctrl Type","type":"setting","description":"Choisit la logique de contrôle d’exposition utilisée en vidéo : modes P/A/S/M classiques ou exposition flexible.","path":"MENU → Shooting → Shooting Mode → Exposure Ctrl Type","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Recall Camera Setting","type":"setting","description":"Rappelle un ensemble de réglages de prise de vue précédemment mémorisé.","path":"MENU → Shooting → Shooting Mode → Recall Camera Setting","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Camera Set. Memory","type":"setting","description":"Enregistre les réglages actuels de la caméra dans une mémoire de rappel.","path":"MENU → Shooting → Shooting Mode → Camera Set. Memory","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Memory/Recall Media","type":"setting","description":"Choisit le support ou l’emplacement utilisé pour enregistrer/rappeler les réglages mémorisés.","path":"MENU → Shooting → Shooting Mode → Memory/Recall Media","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]},{"title":"Shutter/Silent","type":"node","description":"Groupe de réglages « Shutter/Silent ».","children":[{"title":"Silent Mode Settings","type":"setting","description":"Regroupe les réglages liés au fonctionnement silencieux de l’appareil.","path":"MENU → Shooting → Shutter/Silent → Silent Mode Settings","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Release w/o Lens","type":"setting","description":"Autorise ou interdit le déclenchement/enregistrement lorsqu’aucun objectif électronique n’est détecté.","options":["Enable","Disable"],"source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000844161.html","path":"MENU → Shooting → Shutter/Silent → Release w/o Lens"}]},{"title":"Audio Recording","type":"node","description":"Groupe de réglages « Audio Recording ».","children":[{"title":"Audio Recording","type":"setting","description":"Active ou désactive l’enregistrement audio avec les vidéos lorsque le mode le permet.","options":["On","Off"],"source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000844100.html","path":"MENU → Shooting → Audio Recording → Audio Recording"},{"title":"Audio Rec Level","type":"setting","description":"Règle manuellement le niveau d’enregistrement audio.","path":"MENU → Shooting → Audio Recording → Audio Rec Level","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Audio Out Timing","type":"setting","description":"Règle le timing du signal envoyé à la sortie casque pour le monitoring.","path":"MENU → Shooting → Audio Recording → Audio Out Timing","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Wind Noise Reduct.","type":"setting","description":"Active une réduction du bruit de vent appliquée au son enregistré avec les microphones compatibles.","path":"MENU → Shooting → Audio Recording → Wind Noise Reduct.","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Shoe Audio Set.","type":"setting","description":"Configure les paramètres audio lorsqu’un accessoire audio numérique compatible est utilisé sur la griffe multi-interface.","path":"MENU → Shooting → Audio Recording → Shoe Audio Set.","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]},{"title":"TC/UB","type":"node","description":"Regroupe les réglages de timecode et de User Bits.","children":[{"title":"Time Code Preset","type":"setting","description":"Définit la valeur de départ du timecode.","path":"MENU → Shooting → TC/UB → Time Code Preset","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"User Bit Preset","type":"setting","description":"Définit la valeur de User Bit enregistrée avec la vidéo.","path":"MENU → Shooting → TC/UB → User Bit Preset","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Time Code Format","type":"setting","description":"Choisit le format de timecode, notamment Drop Frame ou Non-Drop Frame lorsque le système NTSC le permet.","options":["DF","NDF"],"path":"MENU → Shooting → TC/UB → Time Code Format","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Time Code Run","type":"setting","description":"Choisit si le timecode avance uniquement pendant l’enregistrement ou en continu.","options":["Rec Run","Free Run"],"path":"MENU → Shooting → TC/UB → Time Code Run","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Time Code Make","type":"setting","description":"Choisit si le timecode part d’une valeur prédéfinie ou se régénère à partir du dernier clip.","options":["Preset","Regenerate"],"path":"MENU → Shooting → TC/UB → Time Code Make","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"User Bit Time Rec","type":"setting","description":"Détermine si l’heure est enregistrée dans les User Bits.","path":"MENU → Shooting → TC/UB → User Bit Time Rec","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]},{"title":"Image Stabilization","type":"node","description":"Groupe de réglages « Image Stabilization ».","children":[{"title":"SteadyShot","type":"setting","description":"Choisit le niveau de stabilisation vidéo : Active, Standard ou Off selon le mode et la cadence.","options":["Active","Standard","Off"],"source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000854799.html","path":"MENU → Shooting → Image Stabilization → SteadyShot"},{"title":"SteadyShot Adjust.","type":"setting","description":"Choisit la manière dont la focale utilisée par la stabilisation est déterminée.","path":"MENU → Shooting → Image Stabilization → SteadyShot Adjust.","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Focal Length","type":"setting","description":"Saisit manuellement la focale utilisée par la stabilisation lorsque l’objectif ne la transmet pas automatiquement.","path":"MENU → Shooting → Image Stabilization → Focal Length","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]},{"title":"Zoom","type":"node","description":"Groupe de réglages « Zoom ».","children":[{"title":"Zoom Range","type":"setting","description":"Choisit quelles technologies de zoom sont autorisées : zoom optique seul, Clear Image Zoom et/ou zoom numérique selon la configuration.","path":"MENU → Shooting → Zoom → Zoom Range","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Zoom Lever Speed","type":"setting","description":"Règle la vitesse de zoom commandée par le levier du boîtier.","path":"MENU → Shooting → Zoom → Zoom Lever Speed","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Custom Key Z. Speed","type":"setting","description":"Règle la vitesse de zoom lorsqu’une touche personnalisée est utilisée pour zoomer.","path":"MENU → Shooting → Zoom → Custom Key Z. Speed","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Remote Zoom Speed","type":"setting","description":"Règle la vitesse de zoom lorsque le zoom est piloté à distance.","path":"MENU → Shooting → Zoom → Remote Zoom Speed","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]},{"title":"Shooting Display","type":"node","description":"Groupe de réglages « Shooting Display ».","children":[{"title":"Grid Line Display","type":"setting","description":"Affiche ou masque le quadrillage d’aide au cadrage.","options":["On","Off"],"source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000868268.html","path":"MENU → Shooting → Shooting Display → Grid Line Display"},{"title":"Grid Line Type","type":"setting","description":"Choisit le type de quadrillage affiché à l’écran.","path":"MENU → Shooting → Shooting Display → Grid Line Type","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Emphasized REC Display","type":"setting","description":"Affiche un cadre rouge autour de l’écran pendant l’enregistrement pour distinguer immédiatement REC de STBY.","options":["On","Off"],"source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000885444.html","path":"MENU → Shooting → Shooting Display → Emphasized REC Display"}]},{"title":"Marker Display","type":"node","description":"Regroupe les repères de cadrage affichés pendant la prise de vue vidéo.","children":[{"title":"Marker Display","type":"setting","description":"Active ou désactive les marqueurs vidéo à l’écran.","options":["On","Off"],"source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000868276.html","path":"MENU → Shooting → Marker Display → Marker Display"},{"title":"Center Marker","type":"setting","description":"Affiche ou masque le repère central.","options":["On","Off"],"path":"MENU → Shooting → Marker Display → Center Marker","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Aspect Marker","type":"setting","description":"Choisit le ratio du cadre de référence affiché pour anticiper un recadrage ou une livraison spécifique.","options":["Off","9:16","4:5","1:1","4:3","13:9","14:9","15:9","16:9","17:9","1.66:1","1.85:1","1.91:1","2:1","2.35:1","2.39:1"],"path":"MENU → Shooting → Marker Display → Aspect Marker","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Safety Zone","type":"setting","description":"Affiche une zone de sécurité en pourcentage à l’intérieur du cadre.","options":["Off","80%","90%"],"path":"MENU → Shooting → Marker Display → Safety Zone","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Guideframe","type":"setting","description":"Affiche un cadre-guide destiné à aider l’alignement et la composition.","options":["On","Off"],"path":"MENU → Shooting → Marker Display → Guideframe","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]},{"title":"Shooting Option","type":"node","description":"Groupe de réglages « Shooting Option ».","children":[{"title":"Framing Settings","type":"node","description":"Configure le cadrage/crop contrôlable via Monitor & Control.","children":[{"title":"Framing","type":"setting","description":"Active le mode de cadrage à distance introduit avec les firmwares récents.","options":["On","Off"],"path":"MENU → Shooting → Shooting Option → Framing Settings → Framing","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Recording/Streaming","type":"setting","description":"Choisit si l’enregistrement ou le streaming utilise l’image complète ou le crop défini par le mode Framing.","options":["Crop","Full"],"path":"MENU → Shooting → Shooting Option → Framing Settings → Recording/Streaming","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"HDMI","type":"setting","description":"Choisit si la sortie HDMI transmet l’image complète ou le crop du mode Framing.","options":["Crop","Full"],"path":"MENU → Shooting → Shooting Option → Framing Settings → HDMI","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]}]}]},{"title":"Exposure/Color","icon":"sun","type":"tab","description":"Exposition, mesure, balance des blancs, couleur, LUT et zébras.","children":[{"title":"Exposure","type":"node","description":"Groupe de réglages « Exposure ».","children":[{"title":"Shutter Mode","type":"setting","description":"Choisit si le temps d’exposition est exprimé en vitesse d’obturation ou en angle d’obturation.","options":["Speed","Angle"],"source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1001690662.html","path":"MENU → Exposure/Color → Exposure → Shutter Mode"},{"title":"Auto Slow Shutter","type":"setting","description":"Autorise la caméra à utiliser automatiquement une vitesse lente en basse lumière lorsque l’exposition est automatique.","path":"MENU → Exposure/Color → Exposure → Auto Slow Shutter","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"ISO","type":"setting","description":"Règle la sensibilité ISO lorsque le mode actif utilise une sensibilité ISO réglable.","path":"MENU → Exposure/Color → Exposure → ISO","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"ISO Range Limit","type":"setting","description":"Limite la plage de valeurs ISO sélectionnables ou utilisables en automatique.","path":"MENU → Exposure/Color → Exposure → ISO Range Limit","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Base ISO","type":"setting","description":"Choisit la Base ISO utilisée dans les modes Cine EI lorsque plusieurs bases sont disponibles.","path":"MENU → Exposure/Color → Exposure → Base ISO","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Exposure Index","type":"setting","description":"Règle l’EI utilisé pour le monitoring et l’exposition en Cine EI sans modifier la Base ISO enregistrée.","path":"MENU → Exposure/Color → Exposure → Exposure Index","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Auto/Manual Swt. Set.","type":"setting","description":"Définit comment les paramètres d’exposition basculent entre automatique et manuel en Flexible Exposure Mode.","path":"MENU → Exposure/Color → Exposure → Auto/Manual Swt. Set.","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"ND Filter","type":"setting","description":"Enregistre dans la caméra la densité optique du filtre ND monté. Cette valeur sert à l’affichage et peut être inscrite dans les métadonnées.","options":["-","0.3","0.6","0.9","1.2","1.5","1.8","2.1","2.4"],"source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1002071062.html","path":"MENU → Exposure/Color → Exposure → ND Filter"}]},{"title":"Exposure Comp.","type":"node","description":"Groupe de réglages « Exposure Comp. ».","children":[{"title":"Exposure Comp.","type":"setting","description":"Applique une compensation à l’exposition calculée automatiquement par la caméra.","path":"MENU → Exposure/Color → Exposure Comp. → Exposure Comp.","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Exposure step","type":"setting","description":"Choisit le pas utilisé pour les réglages d’exposition.","path":"MENU → Exposure/Color → Exposure Comp. → Exposure step","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Exposure Std. Adjust","type":"setting","description":"Décale le niveau que la caméra considère comme exposition standard pour la mesure.","path":"MENU → Exposure/Color → Exposure Comp. → Exposure Std. Adjust","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]},{"title":"Metering","type":"node","description":"Groupe de réglages « Metering ».","children":[{"title":"Metering Mode","type":"setting","description":"Choisit la méthode de mesure de lumière utilisée par l’automatisme d’exposition.","path":"MENU → Exposure/Color → Metering → Metering Mode","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Face Priority in Multi Metering","type":"setting","description":"Donne davantage de poids aux visages détectés lorsque la mesure Multi est utilisée.","path":"MENU → Exposure/Color → Metering → Face Priority in Multi Metering","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Spot Metering Point","type":"setting","description":"Choisit si le point de mesure spot reste au centre ou suit la zone de mise au point.","path":"MENU → Exposure/Color → Metering → Spot Metering Point","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]},{"title":"White Balance","type":"node","description":"Groupe de réglages « White Balance ».","children":[{"title":"White Balance","type":"setting","description":"Choisit ou règle la balance des blancs : Auto, préréglages, température/correction ou balance personnalisée.","path":"MENU → Exposure/Color → White Balance → White Balance","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Priority Set in AWB","type":"setting","description":"Détermine la priorité de rendu de l’AWB, notamment ambiance ou blanc neutre.","path":"MENU → Exposure/Color → White Balance → Priority Set in AWB","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Shockless WB","type":"setting","description":"Adoucit la transition de balance des blancs pour éviter un changement brutal pendant une prise.","path":"MENU → Exposure/Color → White Balance → Shockless WB","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]},{"title":"Color/Tone","type":"node","description":"Groupe de réglages « Color/Tone ».","children":[{"title":"D-Range Optimizer","type":"setting","description":"Ajuste automatiquement la luminosité et les contrastes locaux pour préserver davantage de détails dans certaines zones.","path":"MENU → Exposure/Color → Color/Tone → D-Range Optimizer","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Creative Look","type":"setting","description":"Applique un rendu d’image prédéfini personnalisable lorsque le workflow choisi l’utilise.","path":"MENU → Exposure/Color → Color/Tone → Creative Look","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Picture Profile","type":"setting","description":"Configure les profils d’image, gamma et paramètres couleur hors fonctionnement Log dédié.","path":"MENU → Exposure/Color → Color/Tone → Picture Profile","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Select LUT","type":"setting","description":"Choisit la LUT de monitoring parmi les LUT Sony intégrées ou les LUT utilisateur enregistrées.","options":["S-Log3","s709","709(800%)","User1–User16"],"source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888941.html","path":"MENU → Exposure/Color → Color/Tone → Select LUT"},{"title":"Manage User LUTs","type":"setting","description":"Importe, remplace, renomme ou supprime les LUT utilisateur stockées dans la caméra.","path":"MENU → Exposure/Color → Color/Tone → Manage User LUTs","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]},{"title":"Zebra Display","type":"node","description":"Regroupe l’activation et le niveau des zébras.","children":[{"title":"Zebra Display","type":"setting","description":"Active ou désactive les zébras, qui signalent les zones atteignant le niveau IRE choisi.","options":["On","Off"],"source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000882797.html","path":"MENU → Exposure/Color → Zebra Display → Zebra Display"},{"title":"Zebra Level","type":"setting","description":"Choisit le niveau ou la plage de luminance qui déclenche l’affichage des zébras.","options":["70","75","80","85","90","95","100","100+","Custom 1","Custom 2"],"path":"MENU → Exposure/Color → Zebra Display → Zebra Level","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]}]},{"title":"Focus","icon":"focus","type":"tab","description":"Autofocus, zones AF, détection visage/œil, loupe et peaking.","children":[{"title":"AF/MF","type":"node","description":"Groupe de réglages « AF/MF ».","children":[{"title":"Focus Mode","type":"setting","description":"Choisit la méthode de mise au point disponible pour la prise de vue.","path":"MENU → Focus → AF/MF → Focus Mode","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"AF Transition Speed","type":"setting","description":"Règle la vitesse à laquelle l’AF vidéo effectue une transition de mise au point entre deux distances.","path":"MENU → Focus → AF/MF → AF Transition Speed","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"AF Subj. Shift Sensitivity","type":"setting","description":"Règle la rapidité avec laquelle l’AF vidéo abandonne un sujet pour en accrocher un autre.","path":"MENU → Focus → AF/MF → AF Subj. Shift Sensitivity","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"AF Assist","type":"setting","description":"Permet d’intervenir manuellement sur la mise au point pendant l’AF avec un objectif compatible, puis de laisser l’AF reprendre.","path":"MENU → Focus → AF/MF → AF Assist","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]},{"title":"Focus Area","type":"node","description":"Groupe de réglages « Focus Area ».","children":[{"title":"Focus Area","type":"setting","description":"Choisit la zone du cadre dans laquelle l’autofocus cherche et suit le sujet.","path":"MENU → Focus → Focus Area → Focus Area","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Focus Area Limit","type":"setting","description":"Limite les types de zones AF proposés afin de ne conserver que ceux utiles à votre méthode de travail.","path":"MENU → Focus → Focus Area → Focus Area Limit","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Focus Area Color","type":"setting","description":"Choisit la couleur utilisée pour représenter la zone de mise au point.","path":"MENU → Focus → Focus Area → Focus Area Color","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Circ. of Focus Point","type":"setting","description":"Autorise le point AF à passer d’un bord du cadre à l’autre lors de son déplacement.","path":"MENU → Focus → Focus Area → Circ. of Focus Point","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"AF Frame Move Amt","type":"setting","description":"Règle l’amplitude de déplacement du cadre AF pour chaque action sur le contrôleur.","path":"MENU → Focus → Focus Area → AF Frame Move Amt","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]},{"title":"Face/Eye AF","type":"node","description":"Groupe de réglages « Face/Eye AF ».","children":[{"title":"Face/Eye Prior. in AF","type":"setting","description":"Active la priorité donnée aux visages et aux yeux détectés par l’autofocus.","path":"MENU → Focus → Face/Eye AF → Face/Eye Prior. in AF","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Face/Eye Subject","type":"setting","description":"Choisit le type de sujet utilisé par la détection visage/œil.","path":"MENU → Focus → Face/Eye AF → Face/Eye Subject","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Right/Left Eye Select","type":"setting","description":"Choisit l’œil prioritaire lorsque les deux yeux sont détectés.","path":"MENU → Focus → Face/Eye AF → Right/Left Eye Select","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Face/Eye Frame Disp.","type":"setting","description":"Affiche ou masque les cadres de détection visage/œil à l’écran.","path":"MENU → Focus → Face/Eye AF → Face/Eye Frame Disp.","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Regist. Faces Priority","type":"setting","description":"Donne la priorité aux visages préalablement enregistrés lorsque plusieurs personnes sont détectées.","path":"MENU → Focus → Face/Eye AF → Regist. Faces Priority","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]},{"title":"Focus Assistant","type":"node","description":"Groupe de réglages « Focus Assistant ».","children":[{"title":"Focus Magnifier","type":"setting","description":"Agrandit une zone de l’image pour contrôler précisément la mise au point.","path":"MENU → Focus → Focus Assistant → Focus Magnifier","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Focus Magnif. Time","type":"setting","description":"Définit combien de temps l’image reste agrandie lors de l’utilisation de la loupe de mise au point.","path":"MENU → Focus → Focus Assistant → Focus Magnif. Time","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Initial Focus Mag.","type":"setting","description":"Définit le grossissement utilisé au premier affichage de la loupe de mise au point en vidéo.","path":"MENU → Focus → Focus Assistant → Initial Focus Mag.","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]},{"title":"Peaking Display","type":"node","description":"Regroupe les paramètres du peaking de mise au point.","children":[{"title":"Peaking Display","type":"setting","description":"Active ou désactive le peaking de mise au point.","options":["On","Off"],"path":"MENU → Focus → Peaking Display → Peaking Display","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Peaking Level","type":"setting","description":"Règle la sensibilité/niveau du peaking.","path":"MENU → Focus → Peaking Display → Peaking Level","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Peaking Color","type":"setting","description":"Choisit la couleur utilisée par le peaking.","path":"MENU → Focus → Peaking Display → Peaking Color","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]}]},{"title":"Playback","icon":"play","type":"tab","description":"Lecture, sélection, notation, suppression et organisation des fichiers.","children":[{"title":"Playback Target","type":"node","description":"Groupe de réglages « Playback Target ».","children":[{"title":"Select Playback Media","type":"setting","description":"Choisit la carte mémoire utilisée pour la lecture.","path":"MENU → Playback → Playback Target → Select Playback Media","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"View Mode","type":"setting","description":"Choisit la catégorie de fichiers affichée en lecture.","path":"MENU → Playback → Playback Target → View Mode","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]},{"title":"Magnification","type":"node","description":"Groupe de réglages « Magnification ».","children":[{"title":"Enlarge Image","type":"setting","description":"Agrandit l’image affichée pour contrôler les détails.","path":"MENU → Playback → Magnification → Enlarge Image","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Enlarge Initial Mag.","type":"setting","description":"Définit le grossissement initial de l’image en lecture.","path":"MENU → Playback → Magnification → Enlarge Initial Mag.","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Enlarge Initial Position","type":"setting","description":"Choisit la position de départ de l’agrandissement en lecture.","path":"MENU → Playback → Magnification → Enlarge Initial Position","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]},{"title":"Selection/Memo","type":"node","description":"Groupe de réglages « Selection/Memo ».","children":[{"title":"Protect","type":"setting","description":"Protège des fichiers contre une suppression accidentelle par les opérations normales de suppression.","path":"MENU → Playback → Selection/Memo → Protect","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Rating","type":"setting","description":"Attribue une note aux images ou clips compatibles pour faciliter le tri.","path":"MENU → Playback → Selection/Memo → Rating","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Rating Set(Custom Key)","type":"setting","description":"Choisit les niveaux de notation accessibles via une touche personnalisée.","path":"MENU → Playback → Selection/Memo → Rating Set(Custom Key)","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Clip Flag","type":"setting","description":"Ajoute un drapeau/flag au clip pour faciliter son repérage dans un workflow compatible.","path":"MENU → Playback → Selection/Memo → Clip Flag","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]},{"title":"Delete","type":"node","description":"Groupe de réglages « Delete ».","children":[{"title":"Delete","type":"setting","description":"Supprime les fichiers sélectionnés sur le support.","path":"MENU → Playback → Delete → Delete","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Delete pressing twice","type":"setting","description":"Configure la suppression rapide par double pression lorsque la fonction est disponible.","path":"MENU → Playback → Delete → Delete pressing twice","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Delete confirm.","type":"setting","description":"Choisit quelle action est présélectionnée dans l’écran de confirmation de suppression.","path":"MENU → Playback → Delete → Delete confirm.","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]},{"title":"Edit","type":"node","description":"Groupe de réglages « Edit ».","children":[{"title":"Rotate","type":"setting","description":"Fait pivoter l’affichage d’une image fixe enregistrée.","path":"MENU → Playback → Edit → Rotate","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Copy","type":"setting","description":"Copie des fichiers d’une carte mémoire vers l’autre.","path":"MENU → Playback → Edit → Copy","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Photo Capture","type":"setting","description":"Extrait une image fixe à partir d’une vidéo enregistrée.","path":"MENU → Playback → Edit → Photo Capture","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"JPEG/HEIF Switch","type":"setting","description":"Choisit le format de l’image fixe créée lors d’une capture photo depuis une vidéo.","path":"MENU → Playback → Edit → JPEG/HEIF Switch","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]},{"title":"Viewing","type":"node","description":"Groupe de réglages « Viewing ».","children":[{"title":"Cont. Play for Interval","type":"setting","description":"Lit en continu une série d’images issues d’une prise de vue par intervalle.","path":"MENU → Playback → Viewing → Cont. Play for Interval","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Play Speed for Interval","type":"setting","description":"Règle la vitesse de lecture des images d’une séquence intervalle.","path":"MENU → Playback → Viewing → Play Speed for Interval","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Slide Show","type":"setting","description":"Lance un diaporama des images compatibles.","path":"MENU → Playback → Viewing → Slide Show","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]},{"title":"Playback Option","type":"node","description":"Groupe de réglages « Playback Option ».","children":[{"title":"Image Index","type":"setting","description":"Affiche plusieurs fichiers sous forme de grille/index.","path":"MENU → Playback → Playback Option → Image Index","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Display as Group","type":"setting","description":"Regroupe à l’affichage les fichiers appartenant à une même série compatible.","path":"MENU → Playback → Playback Option → Display as Group","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Display Rotation","type":"setting","description":"Choisit la manière dont les images pivotées sont affichées à l’écran.","path":"MENU → Playback → Playback Option → Display Rotation","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Focus Frame Display","type":"setting","description":"Affiche en lecture le cadre de mise au point enregistré lorsqu’il est disponible.","path":"MENU → Playback → Playback Option → Focus Frame Display","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Disp Specified Time Img.","type":"setting","description":"Permet d’accéder rapidement aux images correspondant à une date/heure spécifiée.","path":"MENU → Playback → Playback Option → Disp Specified Time Img.","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Image Jump Setting","type":"setting","description":"Configure la manière dont on saute rapidement d’une image à l’autre pendant la lecture.","path":"MENU → Playback → Playback Option → Image Jump Setting","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]}]},{"title":"Network","icon":"network","type":"tab","description":"Smartphone, télécommande, FTP, streaming, Wi-Fi, Bluetooth et réseau filaire.","children":[{"title":"Cnct./Remote Sht.","type":"node","description":"Groupe de réglages « Cnct./Remote Sht. ».","children":[{"title":"Smartphone Connection","type":"setting","description":"Configure la connexion avec un smartphone et les applications Sony compatibles.","path":"MENU → Network → Cnct./Remote Sht. → Smartphone Connection","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Remote Shoot Function","type":"setting","description":"Configure les fonctions de prise de vue à distance.","path":"MENU → Network → Cnct./Remote Sht. → Remote Shoot Function","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Select on Cam & Send","type":"setting","description":"Sélectionne des fichiers sur la caméra puis les envoie vers un smartphone/appareil connecté.","path":"MENU → Network → Cnct./Remote Sht. → Select on Cam & Send","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Reset Transfer Status","type":"setting","description":"Réinitialise l’état de transfert des fichiers.","path":"MENU → Network → Cnct./Remote Sht. → Reset Transfer Status","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Cnct. while Power OFF","type":"setting","description":"Autorise certaines communications réseau alors que la caméra est éteinte.","path":"MENU → Network → Cnct./Remote Sht. → Cnct. while Power OFF","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Remote Shoot Setting","type":"setting","description":"Configure les paramètres spécifiques à la prise de vue à distance.","path":"MENU → Network → Cnct./Remote Sht. → Remote Shoot Setting","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]},{"title":"FTP Transfer","type":"node","description":"Groupe de réglages « FTP Transfer ».","children":[{"title":"FTP Transfer Func.","type":"setting","description":"Configure l’envoi de fichiers vers un serveur FTP.","path":"MENU → Network → FTP Transfer → FTP Transfer Func.","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]},{"title":"Streaming","type":"node","description":"Groupe de réglages « Streaming ».","children":[{"title":"Network Streaming","type":"setting","description":"Configure la diffusion réseau vidéo/audio directement depuis la caméra.","path":"MENU → Network → Streaming → Network Streaming","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]},{"title":"Creators' Cloud","type":"node","description":"Groupe de réglages « Creators' Cloud ».","children":[{"title":"Cloud Connection","type":"setting","description":"Associe et connecte la caméra aux services Creators’ Cloud compatibles.","path":"MENU → Network → Creators' Cloud → Cloud Connection","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Cloud Information","type":"setting","description":"Affiche les informations liées à la connexion et au compte cloud.","path":"MENU → Network → Creators' Cloud → Cloud Information","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]},{"title":"Wi-Fi","type":"node","description":"Groupe de réglages « Wi-Fi ».","children":[{"title":"Wi-Fi Connect","type":"setting","description":"Active ou désactive la connexion Wi-Fi.","path":"MENU → Network → Wi-Fi → Wi-Fi Connect","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"WPS Push","type":"setting","description":"Lance une connexion Wi-Fi via WPS avec un point d’accès compatible.","path":"MENU → Network → Wi-Fi → WPS Push","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Access Point Set.","type":"setting","description":"Configure manuellement ou automatiquement un point d’accès Wi-Fi.","path":"MENU → Network → Wi-Fi → Access Point Set.","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Wi-Fi Frequency Band","type":"setting","description":"Choisit la bande de fréquence Wi-Fi disponible selon le modèle et la région.","path":"MENU → Network → Wi-Fi → Wi-Fi Frequency Band","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Display Wi-Fi Info.","type":"setting","description":"Affiche les informations réseau Wi-Fi actuelles.","path":"MENU → Network → Wi-Fi → Display Wi-Fi Info.","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"SSID/PW Reset","type":"setting","description":"Réinitialise le SSID et le mot de passe utilisés pour certaines connexions directes.","path":"MENU → Network → Wi-Fi → SSID/PW Reset","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]},{"title":"Bluetooth","type":"node","description":"Groupe de réglages « Bluetooth ».","children":[{"title":"Bluetooth Function","type":"setting","description":"Active ou désactive la fonction Bluetooth.","path":"MENU → Network → Bluetooth → Bluetooth Function","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Pairing","type":"setting","description":"Lance l’appairage Bluetooth avec un appareil compatible.","path":"MENU → Network → Bluetooth → Pairing","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Manage Paired Device","type":"setting","description":"Affiche et gère les appareils Bluetooth déjà appairés.","path":"MENU → Network → Bluetooth → Manage Paired Device","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Bluetooth Rmt Ctrl","type":"setting","description":"Autorise l’utilisation d’une télécommande Bluetooth compatible.","path":"MENU → Network → Bluetooth → Bluetooth Rmt Ctrl","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Disp Device Address","type":"setting","description":"Affiche l’adresse Bluetooth de la caméra.","path":"MENU → Network → Bluetooth → Disp Device Address","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]},{"title":"Wired LAN","type":"node","description":"Groupe de réglages « Wired LAN ».","children":[{"title":"IP Address Setting","type":"setting","description":"Configure l’adresse IP de la connexion LAN filaire.","path":"MENU → Network → Wired LAN → IP Address Setting","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Display Wired LAN Info.","type":"setting","description":"Affiche les informations de la connexion réseau filaire.","path":"MENU → Network → Wired LAN → Display Wired LAN Info.","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]},{"title":"USB-LAN/Tethering","type":"node","description":"Groupe de réglages « USB-LAN/Tethering ».","children":[{"title":"USB-LAN Connection","type":"setting","description":"Établit une connexion réseau via un adaptateur USB-LAN compatible.","path":"MENU → Network → USB-LAN/Tethering → USB-LAN Connection","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"USB-LAN Disconnection","type":"setting","description":"Coupe proprement la connexion USB-LAN.","path":"MENU → Network → USB-LAN/Tethering → USB-LAN Disconnection","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Tethering Connection","type":"setting","description":"Établit une connexion réseau via le partage de connexion USB d’un appareil compatible.","path":"MENU → Network → USB-LAN/Tethering → Tethering Connection","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Tethering Disconnection","type":"setting","description":"Coupe la connexion de tethering.","path":"MENU → Network → USB-LAN/Tethering → Tethering Disconnection","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]},{"title":"Network Option","type":"node","description":"Groupe de réglages « Network Option ».","children":[{"title":"Airplane Mode","type":"setting","description":"Désactive les communications sans fil de la caméra.","path":"MENU → Network → Network Option → Airplane Mode","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Edit Device Name","type":"setting","description":"Modifie le nom sous lequel la caméra est identifiée sur le réseau.","path":"MENU → Network → Network Option → Edit Device Name","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Import Root Certificate","type":"setting","description":"Importe un certificat racine nécessaire à certaines connexions sécurisées.","path":"MENU → Network → Network Option → Import Root Certificate","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Access Authen. Settings","type":"setting","description":"Configure l’authentification d’accès utilisée pour les fonctions réseau compatibles.","path":"MENU → Network → Network Option → Access Authen. Settings","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Access Authen. Info","type":"setting","description":"Affiche les informations d’authentification d’accès de la caméra.","path":"MENU → Network → Network Option → Access Authen. Info","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Security(IPsec)","type":"setting","description":"Configure la sécurité IPsec pour les connexions réseau compatibles.","path":"MENU → Network → Network Option → Security(IPsec)","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Wi-Fi Direct Settings","type":"setting","description":"Configure les paramètres de connexion Wi-Fi Direct.","path":"MENU → Network → Network Option → Wi-Fi Direct Settings","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Reset Network Set.","type":"setting","description":"Réinitialise les réglages réseau de la caméra.","path":"MENU → Network → Network Option → Reset Network Set.","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]}]},{"title":"Setup","icon":"gear","type":"tab","description":"Personnalisation, écran, audio, USB, HDMI, alimentation et options système.","children":[{"title":"Area/Date","type":"node","description":"Groupe de réglages « Area/Date ».","children":[{"title":"Language","type":"setting","description":"Choisit la langue de l’interface de la caméra.","path":"MENU → Setup → Area/Date → Language","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Area/Date/Time Setting","type":"setting","description":"Règle la zone géographique, la date et l’heure de la caméra.","path":"MENU → Setup → Area/Date → Area/Date/Time Setting","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"NTSC/PAL Selector","type":"setting","description":"Choisit le système vidéo NTSC ou PAL, ce qui modifie notamment les cadences proposées.","path":"MENU → Setup → Area/Date → NTSC/PAL Selector","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]},{"title":"Reset/Save Settings","type":"node","description":"Groupe de réglages « Reset/Save Settings ».","children":[{"title":"Setting Reset","type":"setting","description":"Réinitialise tout ou partie des réglages de la caméra.","path":"MENU → Setup → Reset/Save Settings → Setting Reset","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Save/Load Settings","type":"setting","description":"Enregistre les réglages de la caméra sur un support et permet de les recharger ultérieurement.","path":"MENU → Setup → Reset/Save Settings → Save/Load Settings","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]},{"title":"Operation Customize","type":"node","description":"Groupe de réglages « Operation Customize ».","children":[{"title":"Custom Key/Dial Set.","type":"setting","description":"Attribue des fonctions aux boutons et sélecteurs personnalisables pour le mode concerné.","path":"MENU → Setup → Operation Customize → Custom Key/Dial Set.","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Custom Key Setting","type":"setting","description":"Configure les fonctions attribuées aux touches personnalisées dans certains contextes.","path":"MENU → Setup → Operation Customize → Custom Key Setting","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Fn Menu Settings","type":"setting","description":"Choisit les fonctions présentes dans le menu Fn.","path":"MENU → Setup → Operation Customize → Fn Menu Settings","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Different Set for Still/Mv","type":"setting","description":"Choisit quels réglages restent séparés entre photo et vidéo.","path":"MENU → Setup → Operation Customize → Different Set for Still/Mv","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Home (Lower Left)","type":"setting","description":"Configure la fonction accessible en bas à gauche de l’écran d’accueil vidéo.","path":"MENU → Setup → Operation Customize → Home (Lower Left)","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"DISP (Screen Disp) Set","type":"setting","description":"Choisit les écrans et informations parcourus avec le bouton DISP.","path":"MENU → Setup → Operation Customize → DISP (Screen Disp) Set","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"REC w/ Shutter","type":"setting","description":"Autorise l’utilisation du déclencheur photo pour démarrer/arrêter l’enregistrement vidéo.","path":"MENU → Setup → Operation Customize → REC w/ Shutter","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Zoom Ring Rotate","type":"setting","description":"Choisit le sens de rotation de la bague de zoom lorsque le système le permet.","path":"MENU → Setup → Operation Customize → Zoom Ring Rotate","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]},{"title":"Dial Customize","type":"node","description":"Groupe de réglages « Dial Customize ».","children":[{"title":"Custom Key/Dial Set.","type":"setting","description":"Attribue des fonctions aux boutons et sélecteurs personnalisables pour le mode concerné.","path":"MENU → Setup → Dial Customize → Custom Key/Dial Set.","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"My Dial Settings","type":"setting","description":"Crée des ensembles temporaires de fonctions affectées aux molettes.","path":"MENU → Setup → Dial Customize → My Dial Settings","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Av/Tv Rotate","type":"setting","description":"Inverse le sens de variation des paramètres lorsqu’on tourne les molettes.","path":"MENU → Setup → Dial Customize → Av/Tv Rotate","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Function Ring(Lens)","type":"setting","description":"Attribue une fonction à la bague de fonction d’un objectif compatible.","path":"MENU → Setup → Dial Customize → Function Ring(Lens)","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Lock Operation Parts","type":"setting","description":"Choisit quelles commandes physiques sont verrouillées lorsque le verrouillage est activé.","path":"MENU → Setup → Dial Customize → Lock Operation Parts","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]},{"title":"Touch Operation","type":"node","description":"Groupe de réglages « Touch Operation ».","children":[{"title":"Touch Operation","type":"setting","description":"Active ou désactive les opérations tactiles sur l’écran.","path":"MENU → Setup → Touch Operation → Touch Operation","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Touch Sensitivity","type":"setting","description":"Règle la sensibilité de l’écran tactile.","path":"MENU → Setup → Touch Operation → Touch Sensitivity","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Swipe Up","type":"setting","description":"Choisit la fonction déclenchée par un balayage vers le haut sur l’écran de prise de vue.","path":"MENU → Setup → Touch Operation → Swipe Up","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Touch Func. in Shooting","type":"setting","description":"Choisit la fonction tactile utilisée pendant la prise de vue, par exemple focus ou tracking.","path":"MENU → Setup → Touch Operation → Touch Func. in Shooting","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]},{"title":"Monitor","type":"node","description":"Groupe de réglages « Monitor ».","children":[{"title":"Monitor Brightness","type":"setting","description":"Règle la luminosité de l’écran arrière.","path":"MENU → Setup → Monitor → Monitor Brightness","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Display Quality","type":"setting","description":"Choisit la qualité d’affichage du moniteur et donc le compromis qualité/consommation.","path":"MENU → Setup → Monitor → Display Quality","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Monitor Flip Direction","type":"setting","description":"Choisit la manière dont l’affichage s’oriente lorsque l’écran est retourné.","path":"MENU → Setup → Monitor → Monitor Flip Direction","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]},{"title":"Display Option","type":"node","description":"Groupe de réglages « Display Option ».","children":[{"title":"TC/UB Disp. Setting","type":"setting","description":"Choisit les informations TC/UB visibles à l’écran.","path":"MENU → Setup → Display Option → TC/UB Disp. Setting","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Gamma Display Assist","type":"setting","description":"Active une conversion d’affichage pour visualiser plus naturellement certaines courbes gamma.","path":"MENU → Setup → Display Option → Gamma Display Assist","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Gamma Disp. Assist Typ.","type":"setting","description":"Choisit le type de conversion utilisé par Gamma Display Assist.","path":"MENU → Setup → Display Option → Gamma Disp. Assist Typ.","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Display LUT","type":"setting","description":"Active ou désactive l’application de la LUT de monitoring à l’affichage.","path":"MENU → Setup → Display Option → Display LUT","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"De-Squeeze Display","type":"setting","description":"Applique une décompression d’affichage pour les objectifs anamorphiques compatibles avec les ratios proposés.","path":"MENU → Setup → Display Option → De-Squeeze Display","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Remain Shoot Display","type":"setting","description":"Choisit l’affichage de la capacité restante en durée ou en autre indication disponible.","path":"MENU → Setup → Display Option → Remain Shoot Display","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Auto Review","type":"setting","description":"Définit si l’image capturée est automatiquement affichée après la prise de vue photo.","path":"MENU → Setup → Display Option → Auto Review","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Display File Name","type":"setting","description":"Affiche ou masque le nom du fichier dans les écrans compatibles.","path":"MENU → Setup → Display Option → Display File Name","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]},{"title":"Power Setting Option","type":"node","description":"Groupe de réglages « Power Setting Option ».","children":[{"title":"Power Save Start Time","type":"setting","description":"Définit le délai avant l’entrée en économie d’énergie.","path":"MENU → Setup → Power Setting Option → Power Save Start Time","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Auto Power OFF Temp.","type":"setting","description":"Choisit le seuil de température auquel la caméra peut s’arrêter automatiquement pour se protéger.","path":"MENU → Setup → Power Setting Option → Auto Power OFF Temp.","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]},{"title":"Sound Option","type":"node","description":"Groupe de réglages « Sound Option ».","children":[{"title":"Volume Settings","type":"setting","description":"Règle le volume de lecture/monitoring des sons de la caméra.","path":"MENU → Setup → Sound Option → Volume Settings","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"4ch Audio Monitoring","type":"setting","description":"Choisit comment les quatre canaux audio sont répartis pour le monitoring casque.","path":"MENU → Setup → Sound Option → 4ch Audio Monitoring","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Audio signals","type":"setting","description":"Active ou désactive certains bips/signaux sonores de fonctionnement.","path":"MENU → Setup → Sound Option → Audio signals","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]},{"title":"USB","type":"node","description":"Groupe de réglages « USB ».","children":[{"title":"USB Connection Mode","type":"setting","description":"Choisit le comportement de la connexion USB selon l’usage.","path":"MENU → Setup → USB → USB Connection Mode","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"USB LUN Setting","type":"setting","description":"Modifie la compatibilité de la connexion de stockage USB avec certains appareils.","path":"MENU → Setup → USB → USB LUN Setting","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"USB Power Supply","type":"setting","description":"Autorise ou non l’alimentation de la caméra par USB lorsqu’elle est connectée.","path":"MENU → Setup → USB → USB Power Supply","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]},{"title":"External Output","type":"node","description":"Groupe de réglages « External Output ».","children":[{"title":"HDMI Resolution","type":"setting","description":"Choisit la résolution du signal envoyé par HDMI.","path":"MENU → Setup → External Output → HDMI Resolution","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"HDMI Output Settings","type":"setting","description":"Configure les paramètres de sortie vidéo HDMI, notamment pour l’enregistrement externe.","path":"MENU → Setup → External Output → HDMI Output Settings","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"HDMI Info. Display","type":"setting","description":"Choisit si les informations d’interface sont superposées au signal HDMI.","path":"MENU → Setup → External Output → HDMI Info. Display","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"CTRL FOR HDMI","type":"setting","description":"Active le contrôle HDMI-CEC avec des appareils compatibles.","path":"MENU → Setup → External Output → CTRL FOR HDMI","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]},{"title":"Setup Option","type":"node","description":"Groupe de réglages « Setup Option ».","children":[{"title":"Video Light Mode","type":"setting","description":"Configure le fonctionnement d’une lampe vidéo compatible avec la caméra.","path":"MENU → Setup → Setup Option → Video Light Mode","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"REC Lamp","type":"setting","description":"Configure le comportement des témoins d’enregistrement du boîtier.","path":"MENU → Setup → Setup Option → REC Lamp","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Fan Control","type":"setting","description":"Choisit le mode de fonctionnement du ventilateur interne.","path":"MENU → Setup → Setup Option → Fan Control","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"IR Remote Ctrl","type":"setting","description":"Active ou désactive la réception d’une télécommande infrarouge compatible.","path":"MENU → Setup → Setup Option → IR Remote Ctrl","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Sensor Cleaning","type":"setting","description":"Lance la procédure de nettoyage du capteur.","path":"MENU → Setup → Setup Option → Sensor Cleaning","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Auto Pixel Mapping","type":"setting","description":"Autorise la correction automatique de pixels défectueux selon les conditions prévues par la caméra.","path":"MENU → Setup → Setup Option → Auto Pixel Mapping","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Pixel Mapping","type":"setting","description":"Lance manuellement la procédure de pixel mapping.","path":"MENU → Setup → Setup Option → Pixel Mapping","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Version","type":"setting","description":"Affiche la version du firmware du boîtier et, selon les accessoires, d’autres versions logicielles.","path":"MENU → Setup → Setup Option → Version","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Display Serial Number","type":"setting","description":"Affiche le numéro de série de la caméra.","path":"MENU → Setup → Setup Option → Display Serial Number","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"},{"title":"Privacy Notice","type":"setting","description":"Affiche les informations de confidentialité relatives aux services et fonctions connectées.","path":"MENU → Setup → Setup Option → Privacy Notice","source":"https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html"}]}]}];


const sonySourceFX30="https://helpguide.sony.net/ilc/2220/v1/en/contents/TP1000888828.html";
const sonySourceFX6="https://pro.sony/support/res/manuals/5024/c3bfbc891ee0f149e46d142754fd6aa7/50244581M.pdf";
const S=(title,description="",options=[])=>({title,type:"setting",description,options,path:"",source:""});
const N=(title,children=[],description="")=>({title,type:"node",description,children});
const T=(title,icon,children=[],description="")=>({title,icon,type:"tab",description,children});

function stampPaths(menu,camera,source){
  const walk=(nodes,anc=[])=>{
    for(const x of nodes){
      const path=["MENU",...anc.map(a=>a.title),x.title].join(" → ");
      if(!x.path)x.path=path;
      if(!x.source)x.source=source;
      if(x.children)walk(x.children,[...anc,x]);
    }
  };
  walk(menu,[]);
  return menu;
}

const FX30_MENU=stampPaths([
  T("My Menu","star",[
    N("My Menu Setting",[
      S("Add Item","Ajoute un élément à My Menu."),
      S("Sort Item","Réorganise les éléments de My Menu."),
      S("Delete Item","Supprime un élément de My Menu."),
      S("Delete Page","Supprime une page de My Menu."),
      S("Delete All","Supprime tous les éléments de My Menu."),
      S("Display From My Menu","Choisit si l’appareil ouvre directement My Menu.")
    ])
  ],"Menu personnalisé."),
  T("Main","home",[
    N("Main 1",[
      S("Rec Frame Rate","Cadence d’enregistrement du fichier final."),
      S("Shutter Speed","Vitesse/angle d’obturation selon Shutter Mode."),
      S("Aperture","Ouverture utilisée pour l’exposition."),
      S("ISO","Sensibilité ISO active."),
      S("White Balance","Balance des blancs."),
      S("Picture Profile","Profil d’image utilisé."),
      S("File Format","Format vidéo enregistré."),
      S("Record Setting","Réglage d’enregistrement du codec."),
      S("Gamma Display Assist","Assistance d’affichage gamma."),
      S("Gamma Disp. Assist Typ.","Type d’assistance gamma."),
      S("Proxy Recording","Enregistrement proxy."),
      S("Wind Noise Reduct.","Réduction du bruit de vent."),
      S("Audio Rec Level","Niveau d’enregistrement audio.")
    ]),
    N("Main 2",[
      S("Log Shooting Setting","Accès aux réglages Log."),
      S("Format","Formatage du support."),
      S("Recording Media","Support utilisé pour l’enregistrement."),
      S("File Settings","Réglages de nommage des fichiers."),
      S("Exposure Mode","Mode d’exposition vidéo."),
      S("SteadyShot","Stabilisation vidéo."),
      S("Focus Mode","Mode de mise au point."),
      S("Focus Area","Zone autofocus."),
      S("Face/Eye Prior. in AF","Priorité visage/œil."),
      S("Face/Eye Subject","Type de sujet visage/œil."),
      S("Remaining battery level","Niveau de batterie restant.")
    ])
  ],"Liste de réglages de tournage."),
  T("Shooting","camera",[
    N("Image Quality/Rec",[
      S("File Format","Choisit le format vidéo."),
      N("Movie Settings",[
        S("Rec Frame Rate","Choisit la cadence d’enregistrement."),
        S("Record Setting","Choisit le débit et l’échantillonnage disponibles.")
      ]),
      N("FPS",[
        S("Fixed/Variable Select","Choisit une cadence fixe ou variable."),
        S("FPS Select","Choisit la cadence de capture.")
      ]),
      N("S&Q Settings",[
        S("Rec Frame Rate","Cadence de lecture du fichier S&Q."),
        S("Frame Rate","Cadence de capture S&Q."),
        S("Record Setting","Qualité d’enregistrement S&Q.")
      ]),
      S("Mode Settings","Réglages de mode S&Q/FPS."),
      N("Log Shooting Setting",[
        S("Log Shooting","Active et choisit le mode Log.",["Off","Flexible ISO","Cine EI Quick","Cine EI"]),
        S("Color Gamut","Choisit l’espace colorimétrique Log.",["S-Gamut3.Cine/S-Log3","S-Gamut3/S-Log3"]),
        S("Embed LUT File","Intègre la LUT aux métadonnées lorsque disponible.",["On","Off"])
      ]),
      N("Proxy Settings",[
        S("Proxy Recording","Active l’enregistrement proxy.",["On","Off"]),
        S("Proxy File Format","Choisit le format du proxy."),
        S("Proxy Rec. Settings","Choisit les paramètres du proxy.")
      ]),
      S("Lens Compensation","Compensations optiques prises en charge.")
    ]),
    N("Media",[
      S("Format","Formate la carte sélectionnée."),
      N("Rec. Media Settings",[
        S("Recording Media","Choisit le support d’enregistrement."),
        S("Recording Media","Choisit le second support lorsque l’option le permet."),
        S("Auto Switch Media","Bascule automatiquement de support.")
      ]),
      S("Recover Image DB","Répare la base de données d’images."),
      S("Display Media Info.","Affiche les informations du support.")
    ]),
    N("File",[
      S("Write Serial Number","Inscrit le numéro de série dans les métadonnées."),
      S("File Settings","Configure le nommage des fichiers vidéo.")
    ]),
    N("Shooting Mode",[
      S("Exposure Mode","Mode d’exposition vidéo."),
      S("Exposure Mode","Mode d’exposition S&Q."),
      S("Exposure Ctrl Type","Choisit la logique de contrôle d’exposition."),
      S("Recall Camera Setting","Rappelle un réglage mémorisé."),
      S("Camera Set. Memory","Enregistre une configuration caméra."),
      S("Memory/Recall Media","Choisit le support des mémoires.")
    ]),
    N("Shutter/Silent",[
      S("Silent Mode","Active le fonctionnement silencieux."),
      S("Release w/o Lens","Autorise le déclenchement sans objectif."),
      S("Anti-flicker Set.","Réglages anti-scintillement.")
    ]),
    N("Audio Recording",[
      S("Audio Recording","Active l’enregistrement audio."),
      S("Audio Rec Level","Règle le niveau audio."),
      S("Audio Out Timing","Choisit le timing de sortie audio."),
      S("Wind Noise Reduct.","Réduction du vent."),
      S("Shoe Audio Set.","Réglages audio de la griffe.")
    ]),
    N("TC/UB",[
      S("Time Code Preset","Préréglage du timecode."),
      S("User Bit Preset","Préréglage user bits."),
      S("Time Code Format","Format du timecode."),
      S("Time Code Run","Mode de défilement du timecode."),
      S("Time Code Make","Mode de génération du timecode."),
      S("User Bit Time Rec","Enregistrement de l’heure dans les user bits.")
    ]),
    N("Image Stabilization",[
      S("SteadyShot","Stabilisation vidéo."),
      S("SteadyShot Adjust.","Mode d’ajustement de stabilisation."),
      S("Focal Length","Focale utilisée pour la stabilisation manuelle.")
    ]),
    N("Zoom",[
      S("Zoom Range","Plage de zoom."),
      S("Zoom Lever Speed","Vitesse du levier de zoom."),
      S("Custom Key Z. Speed","Vitesse de zoom des touches personnalisées."),
      S("Remote Zoom Speed","Vitesse de zoom à distance.")
    ]),
    N("Shooting Display",[
      S("Grid Line Display","Affichage de la grille."),
      S("Grid Line Type","Type de grille."),
      S("Emphasized REC Display","Accentue l’indication d’enregistrement.")
    ]),
    N("Marker Display",[
      S("Marker Display","Active les marqueurs."),
      S("Center Marker","Marqueur central."),
      S("Aspect Marker","Marqueur de ratio."),
      S("Safety Zone","Zone de sécurité."),
      S("Guideframe","Cadre guide.")
    ]),
    N("Shooting Option",[
      S("Framing Settings","Réglages de cadrage assisté à distance.")
    ])
  ],"Réglages de prise de vue Movie/S&Q."),
  T("Exposure/Color","sun",[
    N("Exposure",[
      S("Shutter Mode","Choisit Speed ou Angle.",["Speed","Angle"]),
      S("Auto Slow Shutter","Autorise un obturateur lent automatique."),
      S("ISO","Règle la sensibilité."),
      S("ISO Range Limit","Limite la plage ISO."),
      S("Base ISO","Affiche/règle la base ISO en Log."),
      S("Base ISO Switch EI","Configure la commutation de base ISO en EI."),
      S("Exposure Index","Règle l’indice d’exposition."),
      S("Auto/Manual Swt. Set.","Configure les bascules Auto/Manual."),
      S("ND Filter","Réglages ND de la FX30.")
    ]),
    N("Exposure Comp.",[
      S("Exposure Comp.","Compensation d’exposition."),
      S("Exposure step","Pas de compensation."),
      S("Exposure Std. Adjust","Ajustement standard de l’exposition.")
    ]),
    N("Metering",[
      S("Metering Mode","Mode de mesure."),
      S("Face Priority in Multi Metering","Priorité visage en mesure Multi."),
      S("Spot Metering Point","Point de mesure spot.")
    ]),
    N("White Balance",[
      S("White Balance","Balance des blancs."),
      S("Priority Set in AWB","Priorité en balance automatique."),
      S("Shockless WB","Transition douce de balance des blancs.")
    ]),
    N("Color/Tone",[
      S("D-Range Optimizer","Optimisation de dynamique."),
      S("Creative Look","Look créatif."),
      S("Picture Profile","Profil d’image."),
      S("Select LUT","Sélection de LUT."),
      S("Manage User LUTs","Gestion des LUT utilisateur.")
    ]),
    N("Zebra Display",[
      S("Zebra Display","Active l’affichage Zebra."),
      S("Zebra Level","Définit les niveaux Zebra.")
    ])
  ],"Exposition et couleur."),
  T("Focus","focus",[
    N("AF/MF",[
      S("Focus Mode","Mode autofocus / manuel."),
      S("AF Transition Speed","Vitesse de transition AF."),
      S("AF Subj. Shift Sensitivity","Sensibilité au changement de sujet."),
      S("AF Assist","Assistance AF.")
    ]),
    N("Focus Area",[
      S("Focus Area","Zone AF."),
      S("Focus Area Limit","Limite les zones AF disponibles."),
      S("Focus Area Color","Couleur de zone AF."),
      S("Circ. of Focus Point","Bouclage du point AF."),
      S("AF Frame Move Amt","Amplitude de déplacement du cadre AF.")
    ]),
    N("Face/Eye AF",[
      S("Face/Eye Prior. in AF","Priorité visage/œil."),
      S("Face/Eye Subject","Type de sujet."),
      S("Subject Sel. Setting","Réglages de sélection de sujet."),
      S("Right/Left Eye Select","Œil droit/gauche."),
      S("Face/Eye Frame Disp.","Affichage des cadres visage/œil."),
      S("Regist. Faces Priority","Priorité aux visages enregistrés.")
    ]),
    N("Focus Assistant",[
      S("Focus Map","Carte de mise au point."),
      S("Focus Magnifier","Loupe de mise au point."),
      S("Focus Magnif. Time","Durée de la loupe."),
      S("Initial Focus Mag.","Grossissement initial en vidéo.")
    ]),
    N("Peaking Display",[
      S("Peaking Display","Active le peaking."),
      S("Peaking Level","Niveau de peaking."),
      S("Peaking Color","Couleur du peaking.")
    ])
  ],"Mise au point."),
  T("Playback","play",[
    N("Playback Target",[S("Select Playback Media","Support de lecture."),S("View Mode","Mode d’affichage.")]),
    N("Magnification",[S("Enlarge Image","Agrandit l’image."),S("Enlarge Initial Mag.","Grossissement initial."),S("Enlarge Initial Position","Position initiale.")]),
    N("Selection/Memo",[S("Protect","Protection."),S("Rating","Notation."),S("Rating Set(Custom Key)","Notation via touche."),S("Clip Flag","Drapeau de clip.")]),
    N("Delete",[S("Delete","Supprime des éléments."),S("Delete pressing twice","Suppression par double pression."),S("Delete confirm.","Ordre de confirmation.")]),
    N("Edit",[S("Rotate","Rotation."),S("Copy","Copie."),S("Photo Capture","Capture photo depuis vidéo."),S("JPEG/HEIF Switch","Bascule JPEG/HEIF.")]),
    N("Viewing",[S("Cont. Play for Interval","Lecture continue intervalle."),S("Play Speed for Interval","Vitesse de lecture intervalle."),S("Slide Show","Diaporama.")]),
    N("Playback Option",[S("Image Index","Index."),S("Display as Group","Affichage groupé."),S("Display Rotation","Rotation d’affichage."),S("Focus Frame Display","Affichage du cadre AF."),S("Disp Specified Time Img.","Affichage à un temps spécifié."),S("Image Jump Setting","Réglage de saut d’image.")])
  ],"Lecture."),
  T("Network","network",[
    N("Cnct./Remote Sht.",[S("Smartphone Connection","Connexion smartphone."),S("Remote Shoot Function","Fonction de prise de vue distante."),S("Select on Cam & Send","Sélection et envoi depuis la caméra."),S("Reset Transfer Status","Réinitialise l’état de transfert."),S("Cnct. while Power OFF","Connexion caméra éteinte."),S("Remote Shoot Setting","Réglages de prise de vue distante.")]),
    N("FTP Transfer",[S("FTP Transfer Func.","Fonctions FTP.")]),
    N("Streaming",[S("Network Streaming","Streaming réseau."),S("USB Streaming","Streaming USB.")]),
    N("Creators' Cloud",[S("Cloud Connection","Connexion cloud."),S("Cloud Information","Informations cloud.")]),
    N("Wi-Fi",[S("Wi-Fi Connect","Connexion Wi‑Fi."),S("WPS Push","Connexion WPS."),S("Access Point Set.","Point d’accès."),S("Wi-Fi Frequency Band","Bande Wi‑Fi."),S("Display Wi-Fi Info.","Informations Wi‑Fi."),S("SSID/PW Reset","Réinitialise SSID/mot de passe.")]),
    N("Bluetooth",[S("Bluetooth Function","Fonction Bluetooth."),S("Pairing","Appairage."),S("Manage Paired Device","Appareils appairés."),S("Bluetooth Rmt Ctrl","Télécommande Bluetooth."),S("Disp Device Address","Adresse de l’appareil.")]),
    N("Wired LAN",[S("IP Address Setting","Réglage IP."),S("Display Wired LAN Info.","Informations LAN.")]),
    N("USB-LAN/Tethering",[S("USB-LAN Connection","Connexion USB-LAN."),S("USB-LAN Disconnection","Déconnexion USB-LAN."),S("Tethering Connection","Partage de connexion."),S("Tethering Disconnection","Déconnexion partage.")]),
    N("Network Option",[S("Airplane Mode","Mode avion."),S("Edit Device Name","Nom de l’appareil."),S("Import Root Certificate","Certificat racine."),S("Access Authen. Settings","Réglages d’authentification."),S("Access Authen. Info","Informations d’authentification."),S("Security(IPsec)","Sécurité IPsec."),S("Wi-Fi Direct Settings","Réglages Wi‑Fi Direct."),S("Reset Network Set.","Réinitialise le réseau.")])
  ],"Réseau."),
  T("Setup","gear",[
    N("Area/Date",[S("Language","Langue."),S("Area/Date/Time Setting","Zone/date/heure."),S("NTSC/PAL Selector","Sélection NTSC/PAL.")]),
    N("Reset/Save Settings",[S("Setting Reset","Réinitialisation."),S("Save/Load Settings","Sauvegarde/chargement.")]),
    N("Operation Customize",[S("Custom Key/Dial Set.","Touches/molettes personnalisées."),S("Custom Key/Dial Set.","Touches/molettes personnalisées vidéo."),S("Custom Key Setting","Touche personnalisée."),S("Fn Menu Settings","Menu Fn."),S("Different Set for Still/Mv","Réglages séparés photo/vidéo."),S("Home (Lower Left)","Bouton Home bas gauche."),S("DISP (Screen Disp) Set","Réglages DISP."),S("REC w/ Shutter","REC via déclencheur."),S("Zoom Ring Rotate","Sens de bague zoom.")]),
    N("Dial Customize",[S("Custom Key/Dial Set.","Personnalisation des molettes."),S("Custom Key/Dial Set.","Personnalisation vidéo."),S("My Dial Settings","My Dial."),S("Av/Tv Rotate","Sens des molettes."),S("Lock Operation Parts","Verrouillage des commandes.")]),
    N("Touch Operation",[S("Touch Operation","Opérations tactiles."),S("Swipe Up","Balayage vers le haut."),S("Touch Func. in Shooting","Fonction tactile en prise de vue.")]),
    N("Accessibility",[S("Screen Reader","Lecteur d’écran.")]),
    N("Monitor",[S("Monitor Brightness","Luminosité moniteur."),S("Display Quality","Qualité d’affichage."),S("Monitor Flip Direction","Orientation du moniteur.")]),
    N("Display Option",[S("TC/UB Disp. Setting","Affichage TC/UB."),S("Gamma Display Assist","Assistance gamma."),S("Gamma Disp. Assist Typ.","Type d’assistance gamma."),S("Display LUT","Affichage LUT."),S("De-Squeeze Display","Décompression anamorphique."),S("Remain Shoot Display","Affichage capacité restante."),S("Auto Review","Revue auto."),S("Display File Name","Affichage nom de fichier.")]),
    N("Power Setting Option",[S("Power Save Start Time","Délai économie d’énergie."),S("Auto Power OFF Temp.","Seuil d’arrêt thermique.")]),
    N("Sound Option",[S("Volume Settings","Volume."),S("4ch Audio Monitoring","Monitoring 4 canaux."),S("Audio signals","Signaux sonores.")]),
    N("USB",[S("USB Connection Mode","Mode USB."),S("USB LUN Setting","Réglage LUN."),S("USB Power Supply","Alimentation USB.")]),
    N("External Output",[S("HDMI Resolution","Résolution HDMI."),S("HDMI Output Settings","Réglages sortie HDMI."),S("HDMI Info. Display","Informations HDMI."),S("CTRL FOR HDMI","Contrôle HDMI.")]),
    N("Setup Option",[S("Video Light Mode","Mode lampe vidéo."),S("REC Lamp","Témoin REC."),S("Fan Control","Ventilateur."),S("Sensor Cleaning","Nettoyage capteur."),S("Pixel Mapping","Pixel mapping."),S("Version","Version firmware."),S("Display Serial Number","Numéro de série."),S("Privacy Notice","Informations de confidentialité.")])
  ],"Configuration.")
],"FX30",sonySourceFX30);

function fx6Group(name,items,description=""){
  return N(name,items.map(v=>Array.isArray(v)?S(v[0],v[1]||"",v[2]||[]):S(v)),description);
}
const FX6_MENU=stampPaths([
  T("User","star",[
    N("User Menu",[
      S("Base Setting","Raccourci vers Project > Base Setting."),
      S("Focus","Raccourci vers Shooting > Focus."),
      S("S&Q Motion","Raccourci vers Shooting > S&Q Motion."),
      S("LUT On/Off","Raccourci vers Shooting > LUT On/Off."),
      S("Simul Rec","Raccourci vers Project > Simul Rec."),
      S("Proxy Rec","Raccourci vers Project > Proxy Rec."),
      S("Interval Rec","Raccourci vers Project > Interval Rec."),
      S("Assignable Button","Raccourci vers Project > Assignable Button."),
      S("Assignable Dial","Raccourci vers Project > Assignable Dial."),
      S("Multi Function Dial","Raccourci vers Project > Multi Function Dial."),
      S("All File","Raccourci vers Project > All File."),
      S("Clip Name Format","Raccourci vers TC/Media > Clip Name Format."),
      S("Format Media","Raccourci vers TC/Media > Format Media."),
      S("VF Setting","Raccourci vers Monitoring > VF Setting."),
      S("Zebra","Raccourci vers Monitoring > Zebra."),
      S("Zoom","Raccourci vers Technical > Zoom."),
      S("Menu Settings","Raccourci vers Technical > Menu Settings."),
      N("Edit User Menu",[
        S("Add Item","Ajoute un élément au menu User."),
        S("Customize Reset","Restaure les éléments du menu User aux réglages d’usine."),
        S("Delete","Supprime l’élément User sélectionné."),
        S("Move","Déplace l’élément User sélectionné."),
        S("Edit Sub Item","Modifie les sous-éléments enregistrés pour l’élément User sélectionné.")
      ],"Ouvre l’écran Edit User au niveau supérieur, comme sur la FX6.")
    ],"Menu utilisateur configurable.")
  ],"Menu utilisateur configurable."),
  T("Shooting","camera",[
    fx6Group("ISO/Gain/EI",[["Mode","Choisit ISO ou dB.",["ISO","dB"]],["ISO/Gain<H>","Valeur H."],["ISO/Gain<M>","Valeur M."],["ISO/Gain<L>","Valeur L."],["Exposure Index<H>","EI H."],["Exposure Index<M>","EI M."],["Exposure Index<L>","EI L."],["Shockless Gain","Gain sans saut.",["On","Off"]],["Base Sensitivity","Sensibilité de base.",["High","Low"]],["Base ISO","ISO de base.",["ISO 800","ISO 12800"]]]),
    fx6Group("ND Filter",[["Display Mode","Mode d’affichage ND.",["Optical Density","Transmittance"]],["Preset1","Valeur ND preset 1."],["Preset2","Valeur ND preset 2."],["Preset3","Valeur ND preset 3."]]),
    fx6Group("Shutter",[["Mode","Mode d’obturation.",["Speed","Angle"]],["Shutter Speed On/Off","Active la vitesse d’obturation."],["Shutter Speed","Vitesse d’obturation."],["Shutter Angle","Angle d’obturation."],["ECS On/Off","Extended Clear Scan."],["ECS Frequency","Fréquence ECS."]]),
    fx6Group("Iris",[["Bokeh Control","Contrôle de bokeh." ]]),
    fx6Group("Auto Exposure",[["AGC","Gain automatique."],["Auto ND Filter","ND automatique."],["Auto Shutter","Obturateur automatique."],["Level","Niveau d’exposition auto."],["Mode","Mode AE."]]),
    fx6Group("White",[["Preset White","Valeur de blanc prédéfinie."],["Color Temp <A>","Température mémoire A."],["Tint <A>","Teinte mémoire A."],["Color Temp <B>","Température mémoire B."],["Tint <B>","Teinte mémoire B."],["ATW","Auto Tracing White."],["Shockless White","Transition douce du blanc."]]),
    fx6Group("White Setting",[["Preset White","Réglage du blanc prédéfini."],["White Switch<B>","Comportement mémoire B."],["ATW Speed","Vitesse ATW."]]),
    fx6Group("Offset White",[["Offset White <A>","Offset mémoire A."],["Offset White <B>","Offset mémoire B."],["Offset White <ATW>","Offset ATW."]]),
    fx6Group("Focus",[["AF Transition Speed","Vitesse transition AF."],["AF Subj. Shift Sens.","Sensibilité changement sujet."],["Focus Area","Zone AF."],["Focus Area(AF-S)","Zone AF-S."],["Face/Eye Detection AF","Détection visage/œil."],["Push AF Mode","Mode Push AF."],["AF Assist","Assistance AF."]]),
    fx6Group("S&Q Motion",[["Setting","Active S&Q."],["Frame Rate","Cadence S&Q, incluant 100P/120P avec RAW sur firmware 6.02."]]),
    fx6Group("LUT On/Off",[["1 SDI/HDMI","Application LUT aux sorties SDI/HDMI."],["2 VF/Proxy/Stream","Application LUT viseur/proxy/stream."]]),
    fx6Group("Noise Suppression",[["Setting","Active la réduction de bruit."],["Level","Niveau de réduction."]]),
    fx6Group("Flicker Reduce",[["Mode","Mode de réduction de scintillement."],["Frequency","Fréquence de scintillement."]]),
    fx6Group("SteadyShot",[["Setting","Stabilisation."],["SteadyShot Type","Type de stabilisation."]])
  ],"Réglages liés à la prise de vue."),
  T("Project","home",[
    fx6Group("Base Setting",[["Shooting Mode","Choisit Custom, Flexible ISO, Cine EI Quick ou Cine EI.",["Custom","Flexible ISO","Cine EI Quick","Cine EI"]],["Target Display","Norme vidéo en Custom.",["SDR(BT.709)","HDR(HLG)"]]]),
    fx6Group("Rec Format",[["Frequency","Fréquence système."],["Imager Scan Mode","Mode de lecture capteur."],["Codec","Codec d’enregistrement."],["RAW Output Format","Format RAW."],["Video Format","Format vidéo."]]),
    fx6Group("Cine EI/Flex.ISO Set",[["Input Color Space","Espace couleur d’entrée."],["Embed LUT File","Intégration LUT dans les métadonnées."]]),
    fx6Group("HDR Setting",[["HLG Look","Look HLG."],["HLG1/2/3","Paramètres HLG."]]),
    fx6Group("Simul Rec",[["Setting","Enregistrement simultané."],["Rec Button Set","Affectation des boutons REC."]]),
    fx6Group("Proxy Rec",[["Setting","Active le proxy."],["Proxy Format","Format proxy."],["Audio Channel","Canaux audio proxy."]]),
    fx6Group("Interval Rec",[["Setting","Active l’enregistrement intervalle."],["Interval Time","Intervalle."],["Number of Frames","Nombre d’images."]]),
    fx6Group("Picture Cache Rec",[["Setting","Active le cache d’image."],["Cache Size","Durée/taille du cache."]]),
    fx6Group("SDI/HDMI Rec Control",[["Setting","Contrôle REC SDI/HDMI."]]),
    fx6Group("Assignable Button",[["Assignable Button 1-8","Affectation des boutons."]]),
    fx6Group("Assignable Dial",[["Assignable Dial","Affectation de la molette."]]),
    fx6Group("Multi Function Dial",[["Multi Function Dial","Affectation de la molette multifonction."]]),
    fx6Group("User File",[["Load from Media(B)","Charge un User File."],["Save to Media(B)","Sauvegarde un User File."]]),
    fx6Group("All File",[["Load from Media(B)","Charge un All File."],["Save to Media(B)","Sauvegarde un All File."]])
  ],"Réglages de projet."),
  T("Paint/Look","sun",[
    fx6Group("Scene File",[["Recall Internal Memory","Rappelle une scène."],["Store Internal Memory","Enregistre une scène."],["Delete Internal Memory","Supprime une scène."],["Preset Recall","Rappelle un preset."],["File Name","Nom du fichier."],["Save to Media(B)","Sauvegarde sur média."],["Load from Media(B)","Charge depuis média."]]),
    fx6Group("Base Look",[["Select","Sélectionne le Base Look."],["Import from Media(B)","Importe une LUT."],["Import from Cloud(Private)","Importe depuis cloud privé."],["Import from Cloud(Share)","Importe depuis cloud partagé."],["Delete","Supprime une LUT."],["Delete All","Supprime toutes les LUT utilisateur."],["Input","Espace d’entrée."],["Output","Sortie."],["AE Level Offset","Offset de niveau AE."]]),
    fx6Group("Reset Paint Settings",[["Reset without Base Look","Réinitialise sans Base Look."],["Reset with Base Look","Réinitialise avec Base Look."]]),
    fx6Group("Black",[["Master Black","Niveau noir principal."],["R Black","Noir rouge."],["B Black","Noir bleu."]]),
    fx6Group("Knee",[["Setting","Active le Knee."],["Auto Knee","Knee automatique."],["Point","Point de Knee."],["Slope","Pente du Knee."]]),
    fx6Group("Detail",[["Setting","Active le détail."],["Level","Niveau de détail."]]),
    fx6Group("Matrix",[["Setting","Active la matrice."],["Preset Matrix","Matrice preset."],["User Matrix","Matrice utilisateur."]]),
    fx6Group("Multi Matrix",[["Setting","Active Multi Matrix."],["Axis","Axe."],["Hue","Teinte."],["Saturation","Saturation."]])
  ],"Qualité d’image et looks."),
  T("TC/Media","play",[
    fx6Group("Timecode",[["Mode","Mode timecode."],["Run","Free Run / Rec Run."],["Setting","Valeur timecode."],["TC Format","Format TC."]]),
    fx6Group("TC Display",[["Display Select","Sélection d’affichage TC."]]),
    fx6Group("Users Bit",[["Mode","Mode user bits."],["Setting","Valeur user bits."]]),
    fx6Group("HDMI TC Out",[["Setting","Sortie timecode HDMI.",["On","Off"]]]),
    fx6Group("Clip Name Format",[["Auto Naming","Mode de nommage."],["Title Prefix","Préfixe titre."],["Number Set","Numérotation."],["Camera ID","ID caméra."],["Reel Number","Numéro bobine."],["Camera Position","Position caméra."],["Shot Number","Numéro de plan."]]),
    fx6Group("Update Media",[["Media(A)","Met à jour le support A."],["Media(B)","Met à jour le support B."]]),
    fx6Group("Format Media",[["Media(A)","Formate le support A."],["Media(B)","Formate le support B."]])
  ],"Timecode et supports."),
  T("Monitoring","focus",[
    fx6Group("Output On/Off",[["SDI","Sortie SDI."],["HDMI","Sortie HDMI."]]),
    fx6Group("Output Format",[["SDI","Format SDI."],["HDMI","Format HDMI."]]),
    fx6Group("De-Squeeze",[["SDI","Décompression SDI."],["HDMI","Décompression HDMI."],["VF","Décompression viseur."]]),
    fx6Group("Output Display",[["SDI/HDMI","Superposition d’informations."]]),
    fx6Group("Display On/Off",[["Setting","Affichage général."],["Lens Info","Informations objectif."],["Video Signal Monitor","Moniteur signal vidéo."]]),
    fx6Group("Marker",[["Setting","Active les marqueurs."],["Color","Couleur."],["Center Marker","Marqueur central."],["Safety Zone","Zone sécurité."],["Aspect Marker","Marqueur aspect."],["Guide Frame","Guide frame."]]),
    fx6Group("VF Setting",[["Brightness","Luminosité viseur."],["Color Mode","Mode couleur du viseur."]]),
    fx6Group("Gamma Display Assist",[["Setting","Assistance gamma."],["Type","Type d’assistance."]]),
    fx6Group("Peaking",[["Setting","Active le peaking."],["Peaking Type","Type."],["Frequency","Fréquence."],["Normal Peaking Level","Niveau normal."]]),
    fx6Group("Zebra",[["Setting","Active Zebra."],["Zebra1 Level","Niveau Zebra 1."],["Zebra1 Aperture Level","Largeur Zebra 1."],["Zebra2 Level","Niveau Zebra 2."]]),
    fx6Group("Focus Magnifier",[["Magnification","Grossissement."],["Magnifier Mode","Mode de loupe."]])
  ],"Sorties et affichage."),
  T("Audio","network",[
    fx6Group("Audio Input",[["CH1 Input Select","Source CH1."],["CH2 Input Select","Source CH2."],["CH3 Input Select","Source CH3."],["CH4 Input Select","Source CH4."],["CH1 Wind Filter","Filtre vent CH1."],["CH2 Wind Filter","Filtre vent CH2."],["Audio Input Level","Niveau global."],["CH1 Level","Contrôle niveau CH1."],["CH2 Level","Contrôle niveau CH2."],["CH3 Level","Contrôle niveau CH3."],["CH4 Level","Contrôle niveau CH4."],["Limiter Mode","Limiteur."],["CH1&2 AGC Mode","AGC CH1/2."],["CH3&4 AGC Mode","AGC CH3/4."]]),
    fx6Group("Audio Output",[["Monitor CH","Canaux monitoring."],["Headphone Out","Sortie casque."],["Volume","Volume."]])
  ],"Audio."),
  T("Thumbnail","play",[
    fx6Group("Display Clip Properties",[["Display","Affiche les propriétés du clip."]]),
    fx6Group("Set Clip Flag",[["Add OK","Ajoute drapeau OK."],["Add NG","Ajoute drapeau NG."],["Add KEEP","Ajoute drapeau KEEP."],["Delete Clip Flag","Supprime un drapeau."]]),
    fx6Group("Lock/Unlock Clip",[["Select Clip","Verrouille/déverrouille le clip."],["Lock All Clips","Verrouille tous les clips."],["Unlock All Clips","Déverrouille tous les clips."]]),
    fx6Group("Delete Clip",[["Select Clip","Supprime le clip sélectionné."],["All Clips","Supprime tous les clips affichés."]]),
    fx6Group("Transfer Clip",[["Select Clip","Transfert du clip."],["All Clips","Transfert de tous les clips."]]),
    fx6Group("Transfer Clip (Proxy)",[["Select Clip","Transfert proxy."],["All Clips","Transfert de tous les proxy."]]),
    fx6Group("Filter Clips",[["All","Tous les clips."],["OK","Clips OK."],["NG","Clips NG."],["KEEP","Clips KEEP."]]),
    fx6Group("Customize View",[["Thumbnail Caption","Information sous les vignettes."]])
  ],"Opérations sur les clips."),
  T("Technical","gear",[
    fx6Group("Color Bars",[["Setting","Active les barres couleur."],["Type","Type de barres."],["1kHz Tone on Color Bars","Tone 1 kHz."]]),
    fx6Group("ND Dial",[["Setting","Comportement de la molette ND."]]),
    fx6Group("Tally",[["Front Tally","Tally avant."],["Rear Tally","Tally arrière."]]),
    fx6Group("HOLD Switch Setting",[["Setting","Commandes verrouillées par HOLD."]]),
    fx6Group("Touch Operation",[["Setting","Active le tactile."]]),
    fx6Group("Rec Review",[["Setting","Réglage Rec Review."]]),
    fx6Group("Zoom",[["Setting","Réglages zoom."],["Zoom Type","Type de zoom."]]),
    fx6Group("Handle Zoom",[["Setting","Zoom poignée."],["Speed Type","Type de vitesse."]]),
    fx6Group("Menu Settings",[["User Menu Only","Limite au User Menu."],["User Menu with Lock","Verrouille le User Menu."],["Info. Disp. Mode Operation","Priorité d’opération en mode info."]]),
    fx6Group("Fan Control",[["Setting","Mode ventilateur."]]),
    fx6Group("Lens",[["Focus Ring Direction","Sens bague focus."],["Zoom Ring Direction","Sens bague zoom."]]),
    fx6Group("Video Light Set",[["Video Light Set","Commande lampe vidéo."]]),
    fx6Group("APR",[["APR","Automatic Pixel Restoration."]]),
    fx6Group("Camera Battery Alarm",[["Low Battery","Seuil batterie faible."],["Battery Empty","Seuil batterie vide."]]),
    fx6Group("Camera DC IN Alarm",[["DC Low Voltage1","Seuil DC bas 1."],["DC Low Voltage2","Seuil DC bas 2."]])
  ],"Réglages techniques."),
  T("Network","network",[
    fx6Group("Network Setup",[["Setup for Mobile App","Assistant réseau mobile."],["Show Authentication","Affiche l’authentification."],["Edit Authentication","Modifie l’authentification."]]),
    fx6Group("Wireless LAN",[["Setting","Active le LAN sans fil."],["MAC Address","Adresse MAC."]]),
    fx6Group("AP Mode Settings",[["Channel","Canal AP."],["SSID","SSID."],["Password","Mot de passe."],["IP Address","Adresse IP."]]),
    fx6Group("ST Mode Settings",[["Scan Networks","Recherche réseaux."],["Manual Register","Enregistrement manuel."]]),
    fx6Group("Wired LAN",[["Setting","Active le LAN filaire."],["Detail Settings","Réglages détaillés."]]),
    fx6Group("USB Tethering",[["Setting","Partage USB."],["Camera Remote Control","Contrôle distant."]]),
    fx6Group("File Transfer",[["Auto Upload (Proxy)","Upload automatique proxy."],["Auto Upload","Upload automatique."],["FTP Server Select","Serveur FTP."],["FTP Server 1","Réglages serveur 1."],["FTP Server 2","Réglages serveur 2."],["FTP Server 3","Réglages serveur 3."]]),
    fx6Group("Network Reset",[["Reset","Réinitialise le réseau.",["Execute","Cancel"]]])
  ],"Réseau."),
  T("Maintenance","gear",[
    fx6Group("Language",[["Select","Choix de langue."]]),
    fx6Group("Clock Set",[["Time Zone","Fuseau horaire."],["Date Mode","Format date."],["Date","Date."],["Time","Heure."]]),
    fx6Group("All Reset",[["Reset","Réinitialisation générale.",["Execute","Cancel"]]]),
    fx6Group("Hours Meter",[["Hours(System)","Heures système."],["Hours(Reset)","Compteur réinitialisable."],["Reset","Réinitialise le compteur."]]),
    fx6Group("Version",[["Version Number","Version du logiciel caméra."],["Lens Version Number","Version objectif compatible."]])
  ],"Maintenance.")
],"FX6",sonySourceFX6);


const sonySourceBURANO="https://pro.sony/support/res/manuals/5056/e3fd8db3224c8fac7a717358298feca7/50560981M.pdf";
const sonySourceVENICE2="https://pro.sony/support/res/manuals/5037/380521b096766b82849287ab158a9c02/50372171M.pdf";
const cineItems=(names,description="")=>names.map(name=>S(name,description||("Réglage Sony « "+name+" ».")));
const cineGroup=(name,names,description="")=>N(name,cineItems(names),description||("Sous-menu "+name+"."));

const BURANO_MENU=stampPaths([
  T("User","star",[
    N("User Menu",[
      ...cineItems(["Focus","Auto Exposure","Noise Suppression","Image Stabilization","Rec Format","Assignable Button","Multi Function Dial","All File","User File","Base Look","Clip Name Format","Format Media","De-Squeeze","Marker","LCD Monitor Setting","Peaking","Zebra","Menu Settings","Lens","APR"]),
      N("Edit User Menu",[
        S("Add Item","Ajoute un élément au menu User."),
        S("Customize Reset","Restaure les éléments du menu User aux réglages d’usine."),
        S("Delete","Supprime l’élément User sélectionné."),
        S("Move","Déplace l’élément User sélectionné."),
        S("Edit Sub Item","Modifie les sous-éléments enregistrés pour l’élément User sélectionné.")
      ],"Ouvre l’écran Edit User au niveau supérieur, comme sur la BURANO.")
    ],"Menu User configuré d’usine ; jusqu’à 20 éléments peuvent être enregistrés.")
  ],"Menu utilisateur."),
  T("Shooting","camera",[
    cineGroup("ISO/Gain/EI",["Mode","ISO/Gain","Exposure Index","Shockless Gain","Base Sensitivity","Base ISO"],"Réglages de gain, sensibilité et EI."),
    cineGroup("ND Filter",["Display Mode"],"Réglages du filtre ND."),
    cineGroup("Shutter",["Mode","Shutter Speed On/Off","Shutter Speed","Shutter Angle","ECS On/Off","ECS Frequency"],"Réglages d’obturateur."),
    cineGroup("Iris",["Bokeh Control"],"Réglages d’iris."),
    cineGroup("Auto Exposure",["Level","Mode","Speed","Auto ND Filter","AGC","AGC Limit","AGC Point","Auto Shutter","A.SHT Limit","A.SHT Point","Auto Iris","Clip High light","Detect Window","Detect Window Indication","Custom Width","Custom Height","Custom H Position","Custom V Position"],"Réglages d’exposition automatique."),
    cineGroup("White",["White Select","Auto White Balance","ATW","Color Temp","Tint","R Gain","B Gain","Set to Preset Value"],"Balance des blancs."),
    cineGroup("White Setting",["Shockless White","ATW Speed"],"Comportement de la balance des blancs."),
    cineGroup("Focus",["AF Transition Speed","AF Subj. Shift Sens.","Focus Area","Subject Recognition AF","Touch Function in MF","Multi Selector Function","Pointer Color","Pointer Border","AF Assist"],"Réglages autofocus."),
    cineGroup("S&Q Motion",["Setting","Frame Rate"],"Slow & Quick Motion."),
    cineGroup("LUT On/Off",["❶ SDI/HDMI","❶ SDI","❷ LCD/Proxy/Stream","❷ LCD/HDMI/Px/Stream"],"Activation LUT par sortie."),
    cineGroup("Noise Suppression",["Setting(Custom)","Level(Custom)","Setting(Cine EI)","Level(Cine EI)"],"Réduction de bruit."),
    cineGroup("Flicker Reduce",["Mode","Frequency"],"Réduction du scintillement."),
    cineGroup("Image Stabilization",["SteadyShot","PL Stabilization","Stabilization Adjustment","Focal Length"],"Stabilisation d’image.")
  ],"Réglages de prise de vue."),
  T("Project","home",[
    cineGroup("Base Setting",["Shooting Mode","Target Display"],"Réglages de base du projet."),
    cineGroup("Rec Format",["Frequency","Imager Scan Mode","Codec","Video Format"],"Format d’enregistrement."),
    cineGroup("Cine EI Setting",["Color Gamut","Embed LUT File"],"Réglages Cine EI."),
    cineGroup("HDR Setting",["LCD Monitor SDR Preview","SDR Gain"],"Réglages HDR."),
    cineGroup("Simul Rec",["Setting"],"Enregistrement simultané."),
    cineGroup("Proxy Rec",["Setting","Audio Channel"],"Enregistrement proxy."),
    cineGroup("Interval Rec",["Setting","Interval Time","Number of Frames","Pre-Lighting"],"Enregistrement intervalle."),
    cineGroup("Picture Cache Rec",["Setting","Cache Size","Cache Rec Time"],"Cache d’enregistrement."),
    cineGroup("SDI/HDMI Rec Control",["Setting"],"Contrôle REC SDI/HDMI."),
    cineGroup("Assignable Button",["<1>","<2>","<3>","<4>","<5>","<6>","<7>","<8>","<9>","<10>","<11>","Focus Hold Button"],"Boutons assignables."),
    cineGroup("Assignable Dial",["Grip/Remote Dial","Grip Dial Direction"],"Molette assignable."),
    cineGroup("Multi Function Dial",["Default Function"],"Molette multifonction."),
    cineGroup("User File",["Load from UTILITY SD","Save to UTILITY SD","File ID","Load Customize Data","Load White Data"],"Fichier utilisateur."),
    cineGroup("All File",["Load from UTILITY SD","Load from Cloud(Private)","Load from Cloud(Share)","Save to UTILITY SD","Save to Cloud(Private)","Save to Cloud(Share)","File ID","Load Network Data"],"Fichier de configuration complet.")
  ],"Réglages de projet."),
  T("Paint/Look","sun",[
    cineGroup("Scene File",["Recall","Store","Delete","Preset Recall"],"Fichiers de scène."),
    cineGroup("Base Look",["Select","Delete","Delete All","Import from Utility SD","Import from Cloud(Private)","Import from Cloud(Share)","Input","Output","AE Level Offset"],"Base Look / LUT."),
    cineGroup("Reset Paint Settings",["Reset without Base Look"],"Réinitialisation Paint/Look."),
    cineGroup("Black",["Master Black","R Black","B Black"],"Niveau de noir."),
    cineGroup("Knee",["Setting","Auto Knee","Point","Slope"],"Knee."),
    cineGroup("Detail",["Setting","Level","H/V Ratio","B/W Balance","Limit","Crispening","High Light Detail"],"Détail."),
    cineGroup("Matrix",["User Matrix","Saturation","User Matrix Level","User Matrix Phase","User Matrix R-G","User Matrix R-B","User Matrix G-R","User Matrix G-B","User Matrix B-R","User Matrix B-G"],"Matrice couleur."),
    cineGroup("Multi Matrix",["Setting","Area Indication","Area Indication Control","Reset","Axis","Hue","Saturation"],"Multi Matrix.")
  ],"Qualité d’image."),
  T("TC/Media","play",[
    cineGroup("Timecode",["Mode","Run","Setting","Reset","TC Format"],"Timecode."),
    cineGroup("TC Display",["Display Select"],"Affichage timecode."),
    cineGroup("Users Bit",["Mode","Setting"],"User bits."),
    cineGroup("HDMI TC Out",["Setting"],"Sortie TC HDMI."),
    cineGroup("Genlock",["Reference Lock Type","Sync Shift","Sync Shift Value"],"Genlock."),
    cineGroup("Clip Name Format",["Camera ID","Reel Number","Camera Position","XAVC Root Folder Name"],"Nommage des clips."),
    cineGroup("Update Media",["Media(A)","Media(B)"],"Mise à jour média."),
    cineGroup("Format Media",["Media(A)","Media(B)","Utility SD"],"Formatage média.")
  ],"Timecode et médias."),
  T("Monitoring","focus",[
    cineGroup("Output Format",["SDI1","SDI2","HDMI","REF"],"Formats de sortie."),
    cineGroup("De-Squeeze",["Ratio","SDI (Monitor FHD)","HDMI (FHD Output)","LCD Monitor"],"Désanamorphose."),
    cineGroup("Output Display",["SDI","HDMI"],"Affichage sur sorties."),
    cineGroup("Display On/Off",["Focus Mode","Focus Position","Network Status","File Transfer Status","Rec/Play Status","SDI/HDMI Rec Control","Tally","Battery Remain","Zoom Position","Image Stabilization","Media Status","Lens Info","Look Name","UWP RF Level","Focus Area Indicator","Subject Recognition Frame","Tracking AF Pointer","Clip Name","Video Level Warning","Timecode","Gamma Display Assist","Video Signal Monitor","Imager Scan Mode","Frame Rate","Rec Format","Rec Look","Level Gauge","Audio Level Meter","Auto Exposure Mode","Auto Exposure Level","ND Filter","Iris","ISO/Gain/EI","Base ISO/Sensitivity","Shutter"],"Éléments d’affichage."),
    cineGroup("Marker",["Setting","Color","Center Marker","Safety Zone","Safety Area","Aspect Marker","Aspect Mask","Aspect Safety Zone","Aspect Safety Area","Aspect Select","Custom Aspect Ratio","Guide Frame","100% Marker","User Box","User Box Width","User Box Height","User Box H Position","User Box V Position"],"Marqueurs."),
    cineGroup("LCD Monitor Setting",["Brightness","Color Mode"],"Réglages écran LCD."),
    cineGroup("Gamma Display Assist",["Setting"],"Assistance d’affichage gamma."),
    cineGroup("Peaking",["Setting","Type","Normal Peaking Level","Color Peaking Level","Color","Color Edge Type"],"Peaking."),
    cineGroup("Zebra",["Setting","Zebra1 Level","Zebra1 Aperture Level","Zebra2 Level"],"Zebra."),
    cineGroup("Focus Magnifier",["Focus Mag Button Target"],"Loupe de mise au point.")
  ],"Monitoring."),
  T("Audio","network",[
    cineGroup("Audio Input",["CH1 Input Select","CH2 Input Select","CH3 Input Select","CH4 Input Select","INPUT1 MIC Reference","INPUT2 MIC Reference","Line Input Reference","Reference Level","CH1 Wind Filter","CH2 Wind Filter","CH3 Wind Filter","CH4 Wind Filter","CH3 Level Control","CH4 Level Control","CH3 Input Level","CH4 Input Level","Audio Input Level","Limiter Mode","CH1&2 AGC Mode","CH3&4 AGC Mode","AGC Spec","1kHz Tone on Color Bars","CH1 Level","CH2 Level","CH3 Level","CH4 Level"],"Entrées audio."),
    cineGroup("Audio Output",["Monitor CH","Volume","Headphone Out","Alarm Level","HDMI Output CH","SDI Out CH (Monitor FHD)"],"Sorties audio.")
  ],"Audio."),
  T("Clip Operations","play",[
    cineGroup("Display Clip Properties",["Display Clip Properties"],"Propriétés du clip."),
    cineGroup("Set Clip Flag",["Add OK","Add NG","Add KEEP","Delete Clip Flag"],"Drapeaux de clip."),
    cineGroup("Lock/Unlock Clip",["Select Clip","Lock All Clips","Unlock All Clips"],"Verrouillage clips."),
    cineGroup("Transfer Clip",["Select Clip","All Clips"],"Transfert de clips."),
    cineGroup("Transfer Clip (Proxy)",["Select Clip","All Clips"],"Transfert proxy."),
    cineGroup("Filter Clips",["OK","NG","KEEP","None","All"],"Filtrage clips."),
    cineGroup("Customize View",["Clips Caption"],"Personnalisation de la vue.")
  ],"Opérations sur les clips."),
  T("Technical","gear",[
    cineGroup("Color Bars",["Setting","Type"],"Barres couleur."),
    cineGroup("ND Dial",["CLEAR with Dial"],"Molette ND."),
    cineGroup("Rec/Tally",["Rec/Tally Lamp","Tally Control","Rec Start/Stop Beep"],"REC / tally."),
    cineGroup("LOCK Switch Settings",["with Rec Button","with Hand Grip Remote","with LCD Monitor"],"Réglages du verrouillage."),
    cineGroup("Touch Operation",["Setting"],"Opérations tactiles."),
    cineGroup("Rec Review",["Setting"],"Rec Review."),
    cineGroup("Zoom",["Zoom Type"],"Zoom."),
    cineGroup("Handle Zoom",["Setting","High","Low"],"Zoom poignée."),
    cineGroup("Menu Settings",["User Menu Only","User Menu with Lock"],"Réglages menu."),
    cineGroup("Menu Page On/Off",["Project","Audio","Monitoring","Assignable Button","Information","Media","Network","File Transfer"],"Pages de menu visibles."),
    cineGroup("RCP",["CNS Mode"],"Remote Control Panel."),
    cineGroup("Fan Control",["Setting"],"Ventilateur."),
    cineGroup("Lens",["PL-Mt Interface Position","PL-Mt Voltage","Zoom Ring Direction","Shading Compensation","Chroma Aberration Comp.","Distortion Comp.","Breathing Compensation","Distance Display","Zoom Position Display"],"Objectif."),
    cineGroup("Video Light Set",["Video Light Set"],"Lampe vidéo."),
    cineGroup("APR",["APR"],"Automatic Pixel Restoration."),
    cineGroup("Camera Battery Alarm",["Near End:Info Battery","End:Info Battery","Near End:Sony Battery","End:Sony Battery","Near End:Other Battery","End:Other Battery","Detected Battery"],"Alarmes batterie."),
    cineGroup("Camera DC IN Alarm",["DC Low Voltage1","DC Low Voltage2"],"Alarmes alimentation DC.")
  ],"Réglages techniques."),
  T("Network","network",[
    cineGroup("Network Setup",["Setup for Mobile App","User Name","Input Password","Generate Password","Show Authentication","LAN Type Select"],"Configuration réseau."),
    cineGroup("Wireless LAN",["WPS","MAC Address"],"LAN sans fil."),
    cineGroup("AP Mode Settings",["Channel","Channel Bandwidth(5GHz)","Camera SSID & Password","Regenerate Password","IP Address","Subnet Mask"],"Mode point d’accès."),
    cineGroup("ST Mode Settings",["Camera Remote Control","Connected Network","SSID","Security","Password","DHCP","IP Address","Subnet Mask","Gateway","DNS Auto","Primary DNS Server","Secondary DNS Server","Scan Networks","Manual Register"],"Mode station."),
    cineGroup("Wired LAN",["Camera Remote Control","Detail Settings","DHCP","IP Address","Subnet Mask","Gateway","DNS Auto","Primary DNS Server","Secondary DNS Server","MAC Address"],"LAN filaire."),
    cineGroup("USB Tethering",["Setting","Camera Remote Control","Device Name","IP Address","Subnet Mask"],"Partage USB."),
    cineGroup("File Transfer",["Auto Upload","Auto Upload (Proxy)","Default Upload Server","Clear Completed Jobs","Clear All Jobs","View Job List","Server Settings1/Server Settings2/Server Settings3"],"Transfert fichier."),
    cineGroup("Network Reset",["Reset"],"Réinitialisation réseau.")
  ],"Réseau."),
  T("Maintenance","gear",[
    cineGroup("Language",["Select"],"Langue."),
    cineGroup("Clock Set",["Time Zone","Date Mode","12h/24h","Date","Time"],"Horloge."),
    cineGroup("All Reset",["Reset","Reset without Network","Reset to Factory Defaults"],"Réinitialisation."),
    cineGroup("Hours Meter",["Hours(System)","Hours(Reset)","Reset"],"Compteurs d’heures."),
    cineGroup("Version",["Version Number","Version Up","Lens Version Number"],"Version firmware.")
  ],"Maintenance.")
],"BURANO",sonySourceBURANO);

const VENICE2_MENU=stampPaths([
  T("Shooting","camera",[
    cineGroup("FPS",["Fixed/Variable Select","FPS Select"],"Cadence de prise de vue."),
    cineGroup("Shutter",["Shutter Select","Step/Cont. Select","Add/Change Step","Delete Step"],"Obturateur électronique."),
    cineGroup("Flicker Reduce",["Mode","Frequency"],"Réduction de scintillement."),
    cineGroup("ND",["ND Position"],"Filtre ND."),
    cineGroup("Exposure Index",["EI Select"],"Indice d’exposition."),
    cineGroup("Gain",["Gain Select"],"Gain."),
    cineGroup("White Balance",["Color Temp. Select","Add/Change Step","Delete Step","Auto White Balance","LED Wall Color Temp.","Light Blend"],"Balance des blancs."),
    cineGroup("Look",["Category","Preset Look Select","User 3D LUT Select","ART Select","ART Information","ASC CDL Process","ASC CDL Select","ASC CDL Information"],"Look d’image."),
    cineGroup("Look File",["Load User 3D LUT","Reset User 3D LUT","Reset All User 3D LUTs","Load ART","Reset ART","Reset All ARTs","Load ASC CDL","Reset ASC CDL","Reset All ASC CDLs"],"Gestion des fichiers de look."),
    cineGroup("LUT Select",["SDI 1/2","SDI 3/4","Monitor","HDMI","VF LUT or VF/Monitor LUT","ProRes","SDR Gain"],"LUT par sortie.")
  ],"Réglages de prise de vue."),
  T("Project","home",[
    cineGroup("Basic Setting",["Imager Mode","Project Frame Rate","Input Color Space","Recording Format","Base ISO","Anamo. De-Squeeze","Zoom to Fit"],"Réglages fondamentaux du projet."),
    cineGroup("Assignable Button",["<1>","<2>","<3>","<4>","<5>","<6>","<7>","<VF A>","<VF B>","<VF C>","<User 1>","<User 2>","<User 3>","<User 4>","<User 5>"],"Boutons assignables."),
    cineGroup("Special Recording",["Cache Rec Select","Max Cache Rec Duration"],"Enregistrement spécial."),
    cineGroup("All File(Cam Setup)",["Load SD Card","Save SD Card","File ID","Load Network Data","Format SD Card"],"Fichier All / configuration caméra."),
    cineGroup("Scene File",["Recall Internal Memory","Store Internal Memory","Load SD Card","Save SD Card","File ID"],"Fichiers de scène."),
    cineGroup("User Gamma",["Current Settings","Load SD Card","Reset"],"Gamma utilisateur.")
  ],"Réglages de projet."),
  T("TC/Media","play",[
    cineGroup("Timecode",["Mode","Manual Setting","Reset","TC Format","TC Source","Time Data Display"],"Timecode."),
    cineGroup("Genlock",["Input Source","Reference Lock Type","Sync Shift"],"Genlock."),
    cineGroup("Clip Name Format",["Camera ID","Reel Number","Camera Position","Double Digit Camera ID"],"Nommage des clips."),
    cineGroup("Format Media",["AXS Slot A","AXS Slot B","SD Card"],"Formatage média.")
  ],"Timecode et média."),
  T("Monitoring","focus",[
    cineGroup("Output Format",["SDI 1/2","SDI 3/4","Monitor","HDMI","3G SDI 1/2/3/4 Output","Monitor Out Source"],"Formats de sortie."),
    cineGroup("Output Display",["Flip Image","Audio/Video Delay","Monitor Magnifier Mode","Monitor Magnifier Ratio"],"Affichage des sorties."),
    cineGroup("VF Display",["VF LUT or VF/Monitor LUT","Overlay","Frame Line","VF Magnifier Mode","VF Magnifier Ratio","Color","SDR Gain"],"Affichage viseur."),
    cineGroup("VF Function",["Double Speed Scan","Peaking","VF/Moni Peaking Level","Peaking Frequency","Assign<VF A>","Assign<VF B>","Assign<VF C>","Zebra","Zebra Select","Zebra1 Level","Zebra1 Aperture Level","Zebra2 Level"],"Fonctions viseur."),
    cineGroup("Overlays/Frame Line",["VF or VF/Moni","SDI 1/2","SDI 3/4","Monitor","HDMI","Overlay A/B Setup","Frame Line A/B Setup"],"Overlays et frame lines."),
    cineGroup("Frame Line Setup",["Color","Brightness Level","Transparency Level","Center Marker","Aspect Ratio","Aspect Ratio Type","Surround View Type","Mask Level","Safety Zone","Aspect Safety Zone","Frame Line on Playback"],"Configuration frame lines."),
    cineGroup("User Frame Line 1",["Select","Select User File","Color","Preset Aspect Ratio","Scaling","Preset Aspect Ratio Type","Aspect Ratio(Pixels)","Width","Height","H Position","V Position","Variable Aspect Type"],"User Frame Line 1."),
    cineGroup("User Frame Line 2",["Select","Select User File","Color","Preset Aspect Ratio","Scaling","Preset Aspect Ratio Type","Aspect Ratio(Pixels)","Width","Height","H Position","V Position","Variable Aspect Type"],"User Frame Line 2."),
    cineGroup("Load User Frame Line",["View File List","Load SD Card","Reset"],"Chargement frame line.")
  ],"Monitoring."),
  T("Audio","network",[
    cineGroup("Audio Input",["Internal Mic Select","XLR Audio L Select","XLR Audio R Select","XLR Audio L Level","XLR Audio R Level","XLR Mic Reference"],"Entrées audio."),
    cineGroup("Audio Monitor",["Monitor CH","Monitor Level"],"Monitoring audio."),
    cineGroup("Audio Configuration",["Alarm Level","Input Limiter Mode","AGC Level","AGC Mono/Stereo","MIC Input Mono/Stereo","Phantom Power +48V","Monitor Output CH Pair","Headphone Mono/ST"],"Configuration audio.")
  ],"Audio."),
  T("Technical","gear",[
    cineGroup("System Configuration",["Fan Control","Shutter Mode","SDI Rec Remote Trigger","Level Gauge Select","Level Gauge Adjust","Level Gauge Reset","3620XS Lev. Gauge Adj.","3620XS Lev. Gauge Rst.","3621XS Lev. Gauge Adj.","3621XS Lev. Gauge Rst."],"Configuration système."),
    cineGroup("Lens Configuration",["PL Lens Data Input","PL-Mt Interface Position","PL-Mt Voltage","Focus Distance Format","Lens 12pin","E-Mount Shading Comp.","E-Mt Chro. Aber. Comp."],"Configuration objectif."),
    cineGroup("Auto Pixel Restore",["Auto Pixel Restoration","Reset"],"Restauration automatique des pixels."),
    cineGroup("Authentication",["User Name","Password"],"Authentification."),
    cineGroup("Network",["Setting","LAN","Wireless"],"Réseau."),
    cineGroup("Alerts & Tally",["Rec Light","Rec Start/Stop Beep","Media Near Full Alarm"],"Alertes et tally."),
    cineGroup("Batt./Voltage Alarm",["Near End:Info Battery","End:Info Battery","Near End:Sony Battery","End:Sony Battery","Near End:Other Battery","End:Other Battery","Detected Battery","DC Low Voltage1","DC Low Voltage2","DC(24V) Low Voltage1","DC(24V) Low Voltage2"],"Alertes batterie/tension."),
    cineGroup("Panel Control",["Brightness level","Lock Operator Side","Lock Assistant Side"],"Commandes panneau."),
    cineGroup("Exposure Assist",["Type","EL Zone Color Scale","Level","Red","Red Upper Limit","Red Lower Limit","Yellow","Yellow Upper Limit","Yellow Lower Limit","Orange","Orange Upper Limit","Orange Lower Limit","Pink","Pink Upper Limit","Pink Lower Limit","Light Pink","Light Pink Upper Limit","Light Pink Lower Limit","Cyan","Cyan Upper Limit","Cyan Lower Limit","Green","Green Upper Limit","Green Lower Limit","Light Blue","Light Blue Upper Limit","Light Blue Lower Limit","Blue","Blue Upper Limit","Blue Lower Limit","Purple","Purple Upper Limit","Purple Lower Limit","Reset"],"Assistance d’exposition / EL Zone."),
    cineGroup("Test Signals",["Color Bars","Color Bar Type","1kHz Tone on Color Bars","Test Saw","Test Saw Type"],"Signaux de test."),
    cineGroup("Special Configuration",["RM/RCP Paint Control","RM/RCP Shutter Control","RM/RCP WB Control","In-Camera VFX Mode","Moiré Alert Display","NR(4K 17:9/16:9)","SD HDMI","360° Shutter Setting"],"Configuration spéciale.")
  ],"Réglages techniques."),
  T("Maintenance","gear",[
    cineGroup("Language",["Select"],"Langue."),
    cineGroup("Clock Set",["Time Zone","Date Mode","Date","Time"],"Horloge."),
    cineGroup("Hours Meter",["Hours (System)","Hours (Resettable)","Reset"],"Compteurs d’heures."),
    cineGroup("Reset to Default",["Reset"],"Réinitialisation réglages."),
    cineGroup("Network Reset",["Reset"],"Réinitialisation réseau."),
    cineGroup("Factory Reset",["Reset"],"Réinitialisation usine."),
    cineGroup("License Options",["Install: xxx","Anamorphic","Full-Frame","Unique Device ID"],"Options de licence."),
    cineGroup("Firmware",["Version","Firmware Update"],"Firmware.")
  ],"Maintenance.")
],"VENICE 2",sonySourceVENICE2);

/* ===== VERIFIED SELECTABLE VALUES — FX6 / BURANO ===== */
const optRange=(label,description)=>[{label,description,range:true}];
const intRange=(a,b,step=1,suffix="")=>{const out=[];for(let n=a;n<=b;n+=step)out.push(String(n)+suffix);return out};
const signedIntRange=(a,b)=>{const out=[];for(let n=a;n<=b;n++)out.push(n>0?"+"+n:String(n));return out};
const quarterRange=(max,min)=>{const out=[];for(let n=max;n>=min-0.001;n-=0.25){const v=Math.round(n*100)/100;out.push(v===0?"±0":(v>0?"+":"")+String(v))}return out};
const SHUTTER_SPEEDS=["64F","32F","16F","8F","7F","6F","5F","4F","3F","2F","1.2F(1/50)","1/24","1/25","1/30","1/32","1/33","1/40","1/48","1/50","1/60","1/96","1/100","1/120","1/125","1/250","1/500","1/1000","1/2000","1/4000","1/8000"];
const SHUTTER_ANGLES=["64F","32F","16F","8F","7F","6F","5F","4F","3F","2F","360.0°","300.0°","270.0°","240.0°","216.0°","210.0°","180.0°","172.8°","150.0°","144.0°","120.0°","90.0°","86.4°","72.0°","45.0°","30.0°","22.5°","11.25°","5.6°"];
const FOCAL_LENGTHS=["8mm","9mm","10mm","11mm","12mm","13mm","14mm","15mm","16mm","17mm","18mm","19mm","20mm","21mm","24mm","25mm","28mm","30mm","32mm","35mm","40mm","45mm","50mm","55mm","60mm","70mm","75mm","80mm","85mm","90mm","100mm","105mm","120mm","135mm","150mm","180mm","200mm","210mm","250mm","300mm","350mm","400mm","450mm","500mm","600mm","800mm","1000mm"];
const BURANO_ISO=["ISO 320","ISO 400","ISO 500","ISO 640","ISO 800","ISO 1000","ISO 1250","ISO 1600","ISO 2000","ISO 2500","ISO 3200","ISO 4000","ISO 5000","ISO 6400","ISO 8000","ISO 10000","ISO 12800","ISO 16000","ISO 20000","ISO 25600","-3dB","-2dB","-1dB","0dB","1dB","2dB","3dB","4dB","5dB","6dB","7dB","8dB","9dB","10dB","11dB","12dB","13dB","14dB","15dB","16dB","17dB","18dB"];
const BURANO_EI=["200EI / 4.0E","250EI / 4.3E","320EI / 4.7E","400EI / 5.0E","500EI / 5.3E","640EI / 5.7E","800EI / 6.0E","1000EI / 6.3E","1250EI / 6.7E","1600EI / 7.0E","2000EI / 7.3E","2500EI / 7.7E","3200EI / 8.0E","4000EI / 6.3E","5000EI / 6.7E","6400EI / 7.0E","8000EI / 7.3E","10000EI / 7.7E","12800EI / 8.0E"];
const FX6_EI=["200EI / 4.0E","250EI / 4.3E","320EI / 4.7E","400EI / 5.0E","500EI / 5.3E","640EI / 5.7E","800EI / 6.0E","1000EI / 6.3E","1250EI / 6.7E","1600EI / 7.0E","2000EI / 7.3E","2500EI / 7.7E","3200EI / 8.0E","4000EI / 4.3E","5000EI / 4.7E","6400EI / 5.0E","8000EI / 5.3E","10000EI / 5.7E","12800EI / 6.0E","16000EI / 6.3E","20000EI / 6.7E","25600EI / 7.0E","32000EI / 7.3E","40000EI / 7.7E","51200EI / 8.0E"];
function findMenuItem(menu,path){
  const parts=path.split("|"); let nodes=menu,found=null;
  for(const part of parts){found=(nodes||[]).find(x=>x.title===part);if(!found)return null;nodes=found.children||[]}
  return found;
}
function setMenuOptions(menu,path,options,info=null){const item=findMenuItem(menu,path);if(!item)return;item.options=options;if(info)item.optionInfo=info}
function applyOptionDB(menu,db){for(const [path,spec] of Object.entries(db)){if(Array.isArray(spec))setMenuOptions(menu,path,spec);else setMenuOptions(menu,path,spec.options||[],spec.info||null)}}
const shutterModeInfo={"Speed":"Règle l’obturateur en temps d’exposition (fractions de seconde ou valeurs en frames).","Angle":"Règle l’obturateur en angle. 180° correspond à une exposition d’environ la moitié de la durée d’une image."};
const focusAreaInfo={"Wide":"La caméra recherche le sujet sur une large zone de l’image.","Zone":"La caméra recherche automatiquement un point de mise au point dans la zone définie.","Flexible Spot":"La mise au point se fait sur une position précise choisie dans l’image."};
const BURANO_OPTION_DB_SHOOTING={
  "Shooting|ISO/Gain/EI|Mode":["ISO","dB"],
  "Shooting|ISO/Gain/EI|ISO/Gain":BURANO_ISO,
  "Shooting|ISO/Gain/EI|Exposure Index":BURANO_EI,
  "Shooting|ISO/Gain/EI|Shockless Gain":["On","Off"],
  "Shooting|ISO/Gain/EI|Base Sensitivity":["High","Low"],
  "Shooting|ISO/Gain/EI|Base ISO":["ISO 3200","ISO 800"],
  "Shooting|ND Filter|Display Mode":{options:["Optical Density","Transmittance"],info:{"Optical Density":"Affiche et contrôle le ND en densité optique logarithmique.","Transmittance":"Affiche et contrôle le ND comme fraction de lumière transmise."}},
  "Shooting|Shutter|Mode":{options:["Speed","Angle"],info:shutterModeInfo},
  "Shooting|Shutter|Shutter Speed On/Off":["On","Off"],
  "Shooting|Shutter|Shutter Speed":SHUTTER_SPEEDS,
  "Shooting|Shutter|Shutter Angle":SHUTTER_ANGLES,
  "Shooting|Shutter|ECS On/Off":["On","Off"],
  "Shooting|Shutter|ECS Frequency":optRange("23.99 → 8000","Réglage continu ECS. La plage disponible dépend de la fréquence système du format sélectionné."),
  "Shooting|Iris|Bokeh Control":["On","Off"],
  "Shooting|Auto Exposure|Level":quarterRange(3,-3),
  "Shooting|Auto Exposure|Mode":{options:["Backlight","Standard","Spotlight"],info:{"Backlight":"Réduit l’assombrissement des ombres lorsque le sujet est à contre-jour.","Standard":"Mode d’exposition automatique standard.","Spotlight":"Réduit les hautes lumières écrêtées sur un sujet éclairé par un spot."}},
  "Shooting|Auto Exposure|Speed":signedIntRange(-99,99),
  "Shooting|Auto Exposure|Auto ND Filter":["On","Off"],
  "Shooting|Auto Exposure|AGC":["On","Off"],
  "Shooting|Auto Exposure|AGC Limit":["ISO 400","ISO 500","ISO 640","ISO 800","ISO 1000","ISO 1250","ISO 1600","ISO 2000","ISO 2500","ISO 3200","ISO 4000","ISO 5000","ISO 6400","ISO 8000","ISO 10000","ISO 12800","ISO 16000","ISO 20000","ISO 25600","3dB","6dB","9dB","12dB","15dB","18dB"],
  "Shooting|Auto Exposure|AGC Point":["F2.8","F4","F5.6"],
  "Shooting|Auto Exposure|Auto Shutter":["On","Off"],
  "Shooting|Auto Exposure|A.SHT Limit":["1/100","1/150","1/200","1/250","1/2000"],
  "Shooting|Auto Exposure|A.SHT Point":["F5.6","F8","F11","F16"],
  "Shooting|Auto Exposure|Auto Iris":["On","Off"],
  "Shooting|Auto Exposure|Clip High light":["On","Off"],
  "Shooting|Auto Exposure|Detect Window":["1","2","3","4","5","6","Custom"],
  "Shooting|Auto Exposure|Detect Window Indication":["On","Off"],
  "Shooting|Auto Exposure|Custom Width":optRange("40 → 999","Largeur réglable de 40 à 999. Valeur usine : 500."),
  "Shooting|Auto Exposure|Custom Height":optRange("70 → 999","Hauteur réglable de 70 à 999. Valeur usine : 500."),
  "Shooting|Auto Exposure|Custom H Position":optRange("-479 → +479","Position horizontale réglable de -479 à +479."),
  "Shooting|Auto Exposure|Custom V Position":optRange("-464 → +464","Position verticale réglable de -464 à +464."),
  "Shooting|White|White Select":["A","B","C","D","E","F","G","H"],
  "Shooting|White|Auto White Balance":["Execute","Cancel"],
  "Shooting|White|ATW":["On","Off"],
  "Shooting|White|Color Temp":optRange("2000K → 15000K","Température de couleur réglable de 2000 K à 15000 K."),
  "Shooting|White|Tint":optRange("-99 → +99","Teinte réglable de -99 à +99."),
  "Shooting|White|R Gain":optRange("-99.0 → +99.0","Gain rouge réglable de -99.0 à +99.0."),
  "Shooting|White|B Gain":optRange("-99.0 → +99.0","Gain bleu réglable de -99.0 à +99.0."),
  "Shooting|White|Set to Preset Value":["3200K ±00","4300K ±00","5600K ±00","6300K ±00","5500K ±00"],
  "Shooting|White Setting|Shockless White":["Off","1","2","3"],
  "Shooting|White Setting|ATW Speed":["1","2","3","4","5"],
  "Shooting|Focus|AF Transition Speed":["1(Slow)","2","3","4","5","6","7(Fast)"],
  "Shooting|Focus|AF Subj. Shift Sens.":["1(Locked On)","2","3","4","5(Responsive)"],
  "Shooting|Focus|Focus Area":{options:["Wide","Zone","Flexible Spot"],info:focusAreaInfo},
  "Shooting|Focus|Subject Recognition AF":["Human Only AF","Human Priority AF","Off"],
  "Shooting|Focus|Touch Function in MF":["Tracking AF","Spot Focus"],
  "Shooting|Focus|Multi Selector Function":["Subject Sel. Cursor","Pointer"],
  "Shooting|Focus|Pointer Color":["Orange","White","Yellow","Cyan","Green","Magenta","Red","Blue"],
  "Shooting|Focus|Pointer Border":["On","Off"],
  "Shooting|Focus|AF Assist":["On","Off"],
  "Shooting|S&Q Motion|Setting":["On","Off"],
  "Shooting|S&Q Motion|Frame Rate":[...intRange(1,60),"66","72","75","88","90","96","100","110","120","150","180","200","240"],
  "Shooting|LUT On/Off|❶ SDI/HDMI":["LUT On","LUT Off"],
  "Shooting|LUT On/Off|❶ SDI":["LUT On","LUT Off"],
  "Shooting|LUT On/Off|❷ LCD/Proxy/Stream":["LUT On","LUT Off"],
  "Shooting|LUT On/Off|❷ LCD/HDMI/Px/Stream":["LUT On","LUT Off"],
  "Shooting|Noise Suppression|Setting(Custom)":["On","Off"],
  "Shooting|Noise Suppression|Level(Custom)":["Low","Mid","High"],
  "Shooting|Noise Suppression|Setting(Cine EI)":["On","Off"],
  "Shooting|Noise Suppression|Level(Cine EI)":["Low","Mid","High"],
  "Shooting|Flicker Reduce|Mode":["Auto","On","Off"],
  "Shooting|Flicker Reduce|Frequency":["50Hz","60Hz"],
  "Shooting|Image Stabilization|PL Stabilization":["High","Low","Off"],
  "Shooting|Image Stabilization|SteadyShot":["Active","Standard","Off"],
  "Shooting|Image Stabilization|Stabilization Adjustment":["Auto","Manual"],
  "Shooting|Image Stabilization|Focal Length":FOCAL_LENGTHS
};
applyOptionDB(BURANO_MENU,BURANO_OPTION_DB_SHOOTING);
const BURANO_OPTION_DB_REST={
  "Project|Base Setting|Shooting Mode":{options:["Custom","Cine EI"],info:{"Custom":"Mode destiné à fabriquer directement l’image dans la caméra.","Cine EI":"Mode Log conçu pour travailler avec Exposure Index et développement en post-production."}},
  "Project|Base Setting|Target Display":["SDR(BT.709)","HDR(HLG)"],
  "Project|Rec Format|Frequency":["59.94","50","29.97","25","24","23.98"],
  "Project|Rec Format|Imager Scan Mode":["FF 8.6K 17:9","FF 8.6K 16:9","FFc 6K 17:9","FFc 6K 16:9","FF 5.8K 6:5","FFc 3.8K 16:9","S35 5.8K 17:9","S35 5.8K 16:9","S35 4.3K 4:3","S35c 4K 17:9","S35c 3.8K 16:9","S35 1.9K 16:9"],
  "Project|Rec Format|Codec":["X-OCN(LT)","XAVC H-I HQ","XAVC H-I SQ","XAVC H-L","XAVC-I","XAVC-L"],
  "Project|Rec Format|Video Format":["8192×4320P","7680×4320P","4096×2160P","3840×2160P","1920×1080P"],
  "Project|Cine EI Setting|Color Gamut":["S-Gamut3/SLog3","S-Gamut3.Cine/SLog3"],
  "Project|Cine EI Setting|Embed LUT File":["On","Off"],
  "Project|HDR Setting|LCD Monitor SDR Preview":["Off","On"],
  "Project|HDR Setting|SDR Gain":optRange("0dB → -15dB","Réglage de gain SDR de 0 dB à -15 dB. Valeur usine : -6 dB."),
  "Project|Simul Rec|Setting":["On","Off"],
  "Project|Proxy Rec|Setting":["On","Off"],
  "Project|Proxy Rec|Audio Channel":["CH1/CH2","CH3/CH4"],
  "Project|Interval Rec|Setting":["On","Off"],
  "Project|Interval Rec|Interval Time":["1 s","2 s","3 s","4 s","5 s","6 s","7 s","8 s","9 s","10 s","15 s","20 s","30 s","40 s","50 s","1 min","2 min","3 min","4 min","5 min","6 min","7 min","8 min","9 min","10 min","15 min","20 min","30 min","40 min","50 min","1 h","2 h","3 h","4 h","6 h","12 h","24 h"],
  "Project|Interval Rec|Number of Frames":["1frame","2frames","3frames","6frames","9frames","12frames"],
  "Project|Interval Rec|Pre-Lighting":["Off","2 s","5 s","10 s"],
  "Project|Picture Cache Rec|Setting":["On","Off"],
  "Project|Picture Cache Rec|Cache Size":["Short","Medium","Long","Max"],
  "Project|SDI/HDMI Rec Control|Setting":["Off","SDI/HDMI Remote I/F","Parallel Rec"],
  "TC/Media|HDMI TC Out|Setting":["On","Off"],
  "TC/Media|Clip Name Format|Camera ID":intRange(0,25).map((_,i)=>String.fromCharCode(65+i)),
  "TC/Media|Clip Name Format|Reel Number":optRange("001 → 999","Numéro de reel réglable de 001 à 999."),
  "TC/Media|Clip Name Format|Camera Position":["C","L","R"],
  "TC/Media|Clip Name Format|XAVC Root Folder Name":["XDROOT","Cam ID + Reel#"],
  "TC/Media|Update Media|Media(A)":["Execute","Cancel"],
  "TC/Media|Update Media|Media(B)":["Execute","Cancel"],
  "TC/Media|Format Media|Media(A)":["Full Format","Cancel"],
  "TC/Media|Format Media|Media(B)":["Full Format","Cancel"],
  "TC/Media|Format Media|Utility SD":["Full Format","Quick Format","Cancel"],
  "Monitoring|De-Squeeze|Ratio":["Off(1.0×)","1.3×","1.5×","1.8×","2.0×"],
  "Monitoring|De-Squeeze|SDI (Monitor FHD)":["On","Off"],
  "Monitoring|De-Squeeze|HDMI (FHD Output)":["On","Off"],
  "Monitoring|De-Squeeze|LCD Monitor":["On","Off"],
  "Monitoring|Output Display|SDI":["On","Off"],
  "Monitoring|Output Display|HDMI":["On","Off"],
  "Monitoring|Marker|Setting":["On","Off"],
  "Monitoring|Marker|Color":["White","Yellow","Cyan","Green","Magenta","Red","Blue"],
  "Monitoring|Marker|Center Marker":["1","2","3","4","Off"],
  "Monitoring|Marker|Safety Zone":["On","Off"],
  "Monitoring|Marker|Safety Area":["80%","90%","92.5%","95%"],
  "Monitoring|Marker|Aspect Marker":["Line","Mask","Off"],
  "Monitoring|Peaking|Setting":["On","Off"],
  "Monitoring|Peaking|Type":["Normal","Color"],
  "Monitoring|Peaking|Normal Peaking Level":["High","Mid","Low"],
  "Monitoring|Peaking|Color Peaking Level":["High","Mid","Low"],
  "Monitoring|Peaking|Color":["B&W","Red","Yellow","Blue"],
  "Monitoring|Peaking|Color Edge Type":["Rising Edge","Falling Edge","Both"],
  "Monitoring|Zebra|Setting":["Off","Zebra1","Zebra2"],
  "Monitoring|Zebra|Zebra1 Level":intRange(0,109,1,"%"),
  "Monitoring|Zebra|Zebra1 Aperture Level":intRange(2,20,1,"%"),
  "Monitoring|Zebra|Zebra2 Level":intRange(0,109,1,"%"),
  "Monitoring|Focus Magnifier|Focus Mag Button Target":["LCD Monitor","Output"],
  "Audio|Audio Input|CH1 Input Select":["INPUT1","Internal MIC","Shoe CH1"],
  "Audio|Audio Input|CH2 Input Select":["INPUT1","INPUT2","Internal MIC","Shoe CH2"],
  "Audio|Audio Input|CH3 Input Select":["Off","INPUT1","Internal MIC","Shoe CH1"],
  "Audio|Audio Input|CH4 Input Select":["Off","INPUT1","INPUT2","Internal MIC","Shoe CH2"],
  "Audio|Audio Input|INPUT1 MIC Reference":["-80dB","-70dB","-60dB","-50dB","-40dB","-30dB"],
  "Audio|Audio Input|INPUT2 MIC Reference":["-80dB","-70dB","-60dB","-50dB","-40dB","-30dB"],
  "Audio|Audio Output|Monitor CH":["CH1/CH2","CH3/CH4","MIX ALL","CH1","CH2","CH3","CH4"],
  "Audio|Audio Output|Volume":intRange(0,50),
  "Audio|Audio Output|Headphone Out":["Mono","Stereo"],
  "Audio|Audio Output|Alarm Level":intRange(0,7),
  "Audio|Audio Output|HDMI Output CH":["CH1/CH2","CH3/CH4"],
  "Audio|Audio Output|SDI Out CH (Monitor FHD)":["CH1/CH2","CH3/CH4"],
  "Technical|Rec/Tally|Rec/Tally Lamp":["On","Off"],
  "Technical|Rec/Tally|Tally Control":["REMOTE","External","Internal"],
  "Technical|Rec/Tally|Rec Start/Stop Beep":intRange(0,50),
  "Technical|LOCK Switch Settings|with Rec Button":["On","Off"],
  "Technical|LOCK Switch Settings|with Hand Grip Remote":["On","Off"],
  "Technical|LOCK Switch Settings|with LCD Monitor":["On","Off"],
  "Technical|Touch Operation|Setting":["On","Off"],
  "Technical|Rec Review|Setting":["3 s","10 s","Clip"],
  "Technical|Zoom|Zoom Type":["Optical Zoom Only","On(Clear Image Zoom)"],
  "Technical|Handle Zoom|Setting":["Off","Low","High","Variable"],
  "Technical|Handle Zoom|High":intRange(1,8),
  "Technical|Handle Zoom|Low":intRange(1,8),
  "Technical|Menu Settings|User Menu Only":["On","Off"],
  "Technical|Menu Settings|User Menu with Lock":["On","Off"],
  "Technical|RCP|CNS Mode":["Off","Bridge"],
  "Technical|Fan Control|Setting":["Auto","Minimum","Off in Rec"],
  "Technical|Lens|PL-Mt Interface Position":["Top","Side","Off"],
  "Technical|Lens|PL-Mt Voltage":["10 V → 24 V","24V"],
  "Technical|Lens|Zoom Ring Direction":["Left(W)/Right(T)","Right(W)/Left(T)"],
  "Technical|Lens|Shading Compensation":["Auto","Auto(Low)","Off"],
  "Technical|Lens|Chroma Aberration Comp.":["Auto","Off"],
  "Technical|Lens|Distortion Comp.":["Auto","Off"],
  "Technical|Lens|Breathing Compensation":["Auto","Off"],
  "Network|Network Setup|Generate Password":["Execute","Cancel"],
  "Network|Network Setup|LAN Type Select":["WLAN (AP Mode)","WLAN (ST Mode)","Wired LAN","Off"],
  "Network|Wireless LAN|WPS":["Execute","Cancel"],
  "Network|AP Mode Settings|Channel":["Auto(5GHz)","Auto","CH1","CH2","CH3","CH4","CH5","CH6","CH7","CH8","CH9","CH10","CH11"],
  "Network|AP Mode Settings|Channel Bandwidth(5GHz)":["Transfer Speed Priority","Stability Priority"],
  "Network|AP Mode Settings|Regenerate Password":["Execute","Cancel"],
  "Network|ST Mode Settings|Camera Remote Control":["Enable","Disable"],
  "Network|Network Reset|Reset":["Execute","Cancel"],
  "Maintenance|Clock Set|Time Zone":optRange("UTC -12:00 → UTC +14:00","Fuseau horaire réglable par pas de 30 minutes."),
  "Maintenance|Clock Set|Date Mode":["YYMMDD","MMDDYY","DDMMYY"],
  "Maintenance|Clock Set|12h/24h":["12h","24h"],
  "Maintenance|All Reset|Reset":["Execute","Cancel"],
  "Maintenance|All Reset|Reset without Network":["Execute","Cancel"],
  "Maintenance|All Reset|Reset to Factory Defaults":["Execute","Cancel"]
};
applyOptionDB(BURANO_MENU,BURANO_OPTION_DB_REST);
const BURANO_DISPLAY_TOGGLES=["Focus Mode","Focus Position","Network Status","File Transfer Status","SDI/HDMI Rec Control","Tally","Battery Remain","Zoom Position","Image Stabilization","Media Status","Lens Info","Look Name","UWP RF Level","Focus Area Indicator","Subject Recognition Frame","Tracking AF Pointer","Clip Name","Video Level Warning","Timecode","Gamma Display Assist","Imager Scan Mode","Frame Rate","Rec Format","Rec Look","Level Gauge","Audio Level Meter","Auto Exposure Mode","Auto Exposure Level","ND Filter","Iris","ISO/Gain/EI","Base ISO/Sensitivity","Shutter"];
for(const name of BURANO_DISPLAY_TOGGLES)setMenuOptions(BURANO_MENU,"Monitoring|Display On/Off|"+name,["On","Off"]);
setMenuOptions(BURANO_MENU,"Monitoring|Display On/Off|Rec/Play Status",["Always On","On","Off"]);
setMenuOptions(BURANO_MENU,"Monitoring|Display On/Off|Video Signal Monitor",["Off","Waveform","Vector","Histogram"]);
const FX6_OPTION_DB_VERIFIED={
  "Shooting|ISO/Gain/EI|Mode":["ISO","dB"],
  "Shooting|ISO/Gain/EI|Exposure Index<H>":FX6_EI,
  "Shooting|ISO/Gain/EI|Exposure Index<M>":FX6_EI,
  "Shooting|ISO/Gain/EI|Exposure Index<L>":FX6_EI,
  "Shooting|ISO/Gain/EI|Shockless Gain":["On","Off"],
  "Shooting|ISO/Gain/EI|Base Sensitivity":["High","Low"],
  "Shooting|ISO/Gain/EI|Base ISO":["ISO 12800","ISO 800"],
  "Shooting|ND Filter|Preset1":["1/4","1/8","1/16","1/32","1/64","1/128","0.6","0.9","1.2","1.5","1.8","2.1"],
  "Shooting|ND Filter|Preset2":["1/4","1/8","1/16","1/32","1/64","1/128","0.6","0.9","1.2","1.5","1.8","2.1"],
  "Shooting|ND Filter|Preset3":["1/4","1/8","1/16","1/32","1/64","1/128","0.6","0.9","1.2","1.5","1.8","2.1"],
  "Shooting|ND Filter|Display Mode":["Optical Density","Transmittance"],
  "Shooting|Shutter|Mode":{options:["Speed","Angle"],info:shutterModeInfo},
  "Shooting|Shutter|Shutter Speed On/Off":["On","Off"],
  "Shooting|Shutter|Shutter Speed":SHUTTER_SPEEDS,
  "Shooting|Shutter|Shutter Angle":SHUTTER_ANGLES,
  "Shooting|Shutter|ECS On/Off":["On","Off"],
  "Shooting|Shutter|ECS Frequency":optRange("23.99 → 8000","Réglage continu ECS. La valeur disponible dépend de la fréquence système."),
  "Shooting|Iris|Bokeh Control":["On","Off"],
  "Shooting|Auto Exposure|Level":quarterRange(3,-3),
  "Shooting|Auto Exposure|Mode":["Backlight","Standard","Spotlight"],
  "Shooting|Auto Exposure|Speed":signedIntRange(-99,99),
  "Shooting|Auto Exposure|AGC":["On","Off"],
  "Shooting|Auto Exposure|AGC Point":["F2.8","F4","F5.6"],
  "Shooting|Auto Exposure|Auto Shutter":["On","Off"],
  "Shooting|Auto Exposure|A.SHT Limit":["1/100","1/150","1/200","1/250","1/2000"],
  "Shooting|Auto Exposure|A.SHT Point":["F5.6","F8","F11","F16"],
  "Shooting|Auto Exposure|Clip High light":["On","Off"],
  "Shooting|Auto Exposure|Detect Window":["1","2","3","4","5","6","Custom"],
  "Shooting|Focus|AF Transition Speed":["1(Slow)","2","3","4","5","6","7(Fast)"],
  "Shooting|Focus|AF Subj. Shift Sens.":["1(Locked On)","2","3","4","5(Responsive)"],
  "Shooting|Focus|Focus Area":{options:["Wide","Zone","Flexible Spot"],info:focusAreaInfo},
  "Shooting|Noise Suppression|Setting (Custom)":["On","Off"],
  "Shooting|Noise Suppression|Level (Custom)":["Low","Mid","High"],
  "Shooting|Noise Suppression|Setting (Cine EI/Flex. ISO)":["On","Off"],
  "Shooting|Noise Suppression|Level (Cine EI/Flex. ISO)":["Low","Mid","High"],
  "Shooting|Flicker Reduce|Mode":["Auto","On","Off"],
  "Shooting|Flicker Reduce|Frequency":["50Hz","60Hz"],
  "Shooting|SteadyShot|Setting":["Active","Standard","Off"],
  "Project|Base Setting|Shooting Mode":{options:["Custom","Flexible ISO","Cine EI Quick","Cine EI"],info:{"Custom":"Mode de création d’image directement dans la caméra.","Flexible ISO":"Mode Log avec ISO directement réglable.","Cine EI Quick":"Cine EI avec sélection automatique de Base ISO en fonction de l’Exposure Index.","Cine EI":"Cine EI classique avec Base ISO et Exposure Index."}},
  "Project|Base Setting|Target Display":["SDR(BT.709)","HDR(HLG)"],
  "Project|Rec Format|Frequency":["59.94","50","29.97","25","24","23.98"],
  "Project|Rec Format|Imager Scan Mode":["FF","S35"],
  "Project|Rec Format|Codec":["RAW","RAW & XAVC-I","RAW(HDMI)","RAW(HDMI) & XAVC-I","XAVC-I","XAVC-L"],
  "Project|Rec Format|RAW Output Format":["4096×2160","3840×2160","4240×2392"],
  "Project|Rec Format|Video Format":["4096×2160P","3840×2160P","1920×1080P","1920×1080P 50","1920×1080P 35"],
  "Project|Simul Rec|Setting":["On","Off"],
  "Project|Proxy Rec|Setting":["On","Off"],
  "Project|Interval Rec|Setting":["On","Off"],
  "Project|Picture Cache Rec|Setting":["On","Off"],
  "Project|SDI/HDMI Rec Control|Setting":["Off","SDI/HDMI Remote I/F","Parallel Rec"],
  "Monitoring|VF Setting|Brightness":intRange(1,15),
  "Monitoring|VF Setting|Color Mode":["Color","B&W"],
  "Monitoring|Gamma Display Assist|Setting":["On","Off"],
  "Monitoring|Peaking|Setting":["On","Off"],
  "Monitoring|Peaking|Peaking Level":["High","Mid","Low"],
  "Monitoring|Peaking|Color":["B&W","Red","Yellow","Blue"],
  "Monitoring|Zebra|Setting":["Off","Zebra1","Zebra2"],
  "Monitoring|Zebra|Zebra1 Level":intRange(0,109,1,"%"),
  "Monitoring|Zebra|Zebra1 Aperture Level":intRange(2,20,1,"%"),
  "Monitoring|Zebra|Zebra2 Level":intRange(0,109,1,"%"),
  "Monitoring|Focus Magnifier|Focus Mag Button Target":["VF","HDMI"],
  "Audio|Audio Input|CH1 Input Select":["INPUT1","Internal MIC","Shoe CH1"],
  "Audio|Audio Input|CH2 Input Select":["INPUT1","INPUT2","Internal MIC","Shoe CH2"],
  "Audio|Audio Input|CH3 Input Select":["Off","INPUT1","Internal MIC","Shoe CH1"],
  "Audio|Audio Input|CH4 Input Select":["Off","INPUT1","INPUT2","Internal MIC","Shoe CH2"],
  "Audio|Audio Input|INPUT1 MIC Reference":["-80dB","-70dB","-60dB","-50dB","-40dB","-30dB"],
  "Technical|Rec Review|Setting":["3 s","10 s","Clip"],
  "Technical|Zoom|Zoom Type":["Optical Zoom Only","On(Clear Image Zoom)"],
  "Technical|Handle Zoom|Setting":["Off","Low","High","Variable"],
  "Technical|Handle Zoom|High":intRange(1,8),
  "Technical|Handle Zoom|Low":intRange(1,8),
  "Technical|Menu Settings|Info. Disp. Mode Operation":["Home Screen Priority","Direct Menu Priority"],
  "Technical|Menu Settings|User Menu Only":["On","Off"],
  "Technical|Menu Settings|User Menu with Lock":["On","Off"],
  "Technical|Fan Control|Setting":["Auto","Minimum","Off in Rec"],
  "Technical|Lens|Zoom Ring Direction":["Left(W)/Right(T)","Right(W)/Left(T)"],
  "Technical|Lens|Shading Compensation":["Auto","Off"],
  "Technical|Lens|Chroma Aberration Comp.":["Auto","Off"],
  "Technical|Lens|Distortion Comp.":["Auto","Off"],
  "Technical|Lens|Breathing Compensation":["Auto","Off"],
  "Technical|Lens|Distance Display":["Meter","Feet"],
  "Technical|Lens|Zoom Position Display":["Focal Length","Number","Bar"],
  "Maintenance|Clock Set|Time Zone":optRange("UTC -12:00 → UTC +14:00","Fuseau horaire réglable par pas de 30 minutes."),
  "Maintenance|Clock Set|Date Mode":["YYMMDD","MMDDYY","DDMMYY"],
  "Maintenance|Clock Set|12h/24h":["12h","24h"]
};
applyOptionDB(FX6_MENU,FX6_OPTION_DB_VERIFIED);

/* ===== FX6 ORIGINAL-MENU ICON RECREATIONS — V5.3 ===== */
const FX6_MENU_ICONS={
  "User":'<svg viewBox="0 0 28 28" aria-hidden="true"><circle cx="9" cy="7.5" r="4" fill="currentColor"/><path d="M3.3 20.8c0-4 2.4-7.1 5.7-7.1s5.7 3.1 5.7 7.1v1.5H3.3z" fill="currentColor"/><path d="M17.2 14.4h7.2M17.2 18.6h7.2M17.2 22.8h5.4" stroke="currentColor" stroke-width="2.1" stroke-linecap="square"/></svg>',
  "Shooting":'<svg viewBox="0 0 28 28" aria-hidden="true"><rect x="10.2" y="8.2" width="13.2" height="11.6" rx="1.2" fill="currentColor"/><path d="M3.1 10.3h4.6l2.5 2.3v2.8l-2.5 2.3H3.1z" fill="currentColor"/><rect x="4.7" y="8.1" width="3.5" height="2.4" rx=".6" fill="currentColor"/></svg>',
  "Project":'<svg viewBox="0 0 28 28" aria-hidden="true"><path d="M5 7.2 20.7 2.6l2.2 4.1L7.1 11.2z" fill="currentColor"/><rect x="5" y="11.5" width="18" height="12.2" rx=".9" fill="currentColor"/><path d="M8 15.4h11M8 18.4h11M8 21.4h7.8" stroke="var(--fx6-icon-cut,#080808)" stroke-width="1.6"/></svg>',
  "Paint/Look":'<svg viewBox="0 0 28 28" aria-hidden="true"><rect x="3.5" y="4.2" width="17.2" height="19.4" rx=".5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M6.2 20.5c3-7 5.4-11.3 11.6-13.4" fill="none" stroke="currentColor" stroke-width="2.5"/><rect x="22.1" y="8.2" width="2.8" height="11.7" fill="currentColor"/><rect x="20.6" y="12.1" width="5.8" height="3.1" fill="currentColor"/></svg>',
  "TC/Media":'<svg viewBox="0 0 28 28" aria-hidden="true"><rect x="3.2" y="4.2" width="18.2" height="11.4" rx=".8" fill="currentColor"/><text x="12.3" y="11.8" text-anchor="middle" font-size="5.7" font-family="Arial,Helvetica,sans-serif" font-weight="700" fill="var(--fx6-icon-cut,#080808)">00:00</text><path d="M6.6 17.7h11v6.1h-11z" fill="currentColor"/><path d="m3.5 20.7 4.1-3.2v6.4z" fill="currentColor"/></svg>',
  "Monitoring":'<svg viewBox="0 0 28 28" aria-hidden="true"><rect x="3.4" y="6.1" width="16.5" height="15.8" rx=".7" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M8.2 10.1h7.2v7.8H8.2z" fill="currentColor"/><path d="M19.9 14h5.1M22.6 11.5 25 14l-2.4 2.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square" stroke-linejoin="miter"/></svg>',
  "Audio":'<svg viewBox="0 0 28 28" aria-hidden="true"><path d="M17 3.6v14.2a4 4 0 1 1-2.2-3.6V7.3l8.4-2.4v11a4 4 0 1 1-2.2-3.6V3z" fill="currentColor"/></svg>',
  "Thumbnail":'<svg viewBox="0 0 28 28" aria-hidden="true"><rect x="3.7" y="3.7" width="20.6" height="20.6" fill="none" stroke="currentColor" stroke-width="2"/><rect x="4.8" y="4.8" width="8.2" height="8.2" fill="currentColor"/><rect x="15" y="4.8" width="8.2" height="8.2" fill="var(--fx6-icon-cut,#080808)"/><rect x="4.8" y="15" width="8.2" height="8.2" fill="var(--fx6-icon-cut,#080808)"/><rect x="15" y="15" width="8.2" height="8.2" fill="currentColor"/></svg>',
  "Technical":'<svg viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="10.6" fill="currentColor"/><path d="m8.2 19.8 5.2-5.2a4.7 4.7 0 0 1 5.8-6l-2.8 2.8 1.1 2.1 2.2 1 2.7-2.8a4.7 4.7 0 0 1-6 5.9l-5.2 5.2z" fill="var(--fx6-icon-cut,#080808)"/></svg>',
  "Network":'<svg viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="10.6" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M3.9 14h20.2M5.7 9.2h16.6M5.7 18.8h16.6M14 3.4c3.1 2.9 4.8 6.4 4.8 10.6S17.1 21.7 14 24.6M14 3.4C10.9 6.3 9.2 9.8 9.2 14s1.7 7.7 4.8 10.6" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
  "Maintenance":'<svg viewBox="0 0 28 28" aria-hidden="true"><path d="m14 2.6 2.3 2.6 3.4-.7 1.1 3.2 3.3 1 .1 3.5 2.7 2-1.7 3 1.7 3-2.7 2-.1 3.5-3.3 1-1.1 3.2-3.4-.7-2.3 2.6-2.3-2.6-3.4.7-1.1-3.2-3.3-1-.1-3.5-2.7-2 1.7-3-1.7-3 2.7-2 .1-3.5 3.3-1 1.1-3.2 3.4.7z" fill="currentColor" transform="scale(.82) translate(3.1 3.1)"/><circle cx="14" cy="14" r="4.1" fill="var(--fx6-icon-cut,#080808)"/></svg>'
};
function fx6MenuIcon(title){return FX6_MENU_ICONS[title]||''}

const BURANO_MENU_ICONS={
  "User":FX6_MENU_ICONS["User"],
  "Shooting":FX6_MENU_ICONS["Shooting"],
  "Project":FX6_MENU_ICONS["Project"],
  "Paint/Look":FX6_MENU_ICONS["Paint/Look"],
  "TC/Media":FX6_MENU_ICONS["TC/Media"],
  "Monitoring":FX6_MENU_ICONS["Monitoring"],
  "Audio":FX6_MENU_ICONS["Audio"],
  "Clip Operations":'<svg viewBox="0 0 28 28" aria-hidden="true"><rect x="3.7" y="4.3" width="20.6" height="19.4" rx=".8" fill="none" stroke="currentColor" stroke-width="2"/><rect x="6.1" y="6.7" width="6.1" height="5.1" fill="currentColor"/><rect x="15.8" y="6.7" width="6.1" height="5.1" fill="currentColor"/><rect x="6.1" y="15.4" width="6.1" height="5.1" fill="currentColor"/><rect x="15.8" y="15.4" width="6.1" height="5.1" fill="currentColor"/></svg>',
  "Technical":FX6_MENU_ICONS["Technical"],
  "Network":FX6_MENU_ICONS["Network"],
  "Maintenance":FX6_MENU_ICONS["Maintenance"]
};
function buranoMenuIcon(title){return BURANO_MENU_ICONS[title]||''}


const VENICE2_MENU_ICONS={
  "Shooting":'<svg viewBox="0 0 32 28" aria-hidden="true"><rect x="7" y="7" width="18" height="14" rx="1" fill="currentColor"/><path d="M2 10h6v8H2zM25 10l5-3v14l-5-3z" fill="currentColor"/><rect x="10" y="4" width="8" height="3" rx=".7" fill="currentColor"/><rect x="11" y="11" width="8" height="6" fill="var(--venice2-icon-cut,#222)"/></svg>',
  "Project":'<svg viewBox="0 0 32 28" aria-hidden="true"><path d="M5 6 25 1l2.2 4.7L7 11z" fill="currentColor"/><rect x="5" y="11" width="22" height="15" rx=".8" fill="currentColor"/><path d="M8 15h16M8 18.5h16M8 22h12" stroke="var(--venice2-icon-cut,#222)" stroke-width="1.5"/></svg>',
  "TC/Media":'<svg viewBox="0 0 32 28" aria-hidden="true"><rect x="3" y="4" width="26" height="20" rx=".8" fill="currentColor"/><text x="16" y="14.7" text-anchor="middle" font-size="7.5" font-family="Arial,Helvetica,sans-serif" font-weight="700" fill="var(--venice2-icon-cut,#222)">30:30</text><rect x="7" y="18" width="18" height="2.2" fill="var(--venice2-icon-cut,#222)"/></svg>',
  "Monitoring":'<svg viewBox="0 0 32 28" aria-hidden="true"><rect x="3" y="5" width="20" height="17" rx=".8" fill="none" stroke="currentColor" stroke-width="3"/><path d="M22 13h8M27 9l4 4-4 4" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="square" stroke-linejoin="miter"/></svg>',
  "Audio":'<svg viewBox="0 0 32 28" aria-hidden="true"><path d="M19 3v15.3a5 5 0 1 1-3-4.6V7l10-2.7v12.4a5 5 0 1 1-3-4.6V3.9z" fill="currentColor"/></svg>',
  "Technical":'<svg viewBox="0 0 32 28" aria-hidden="true"><circle cx="16" cy="14" r="11.5" fill="currentColor"/><path d="m9.7 20.2 5.2-5.2a5.2 5.2 0 0 1 6.7-6.5l-3.1 3.1 1.1 2.2 2.3 1.1 3.1-3.1a5.2 5.2 0 0 1-6.5 6.7l-5.2 5.2z" fill="var(--venice2-icon-cut,#222)"/></svg>',
  "Maintenance":'<svg viewBox="0 0 32 28" aria-hidden="true"><path d="m16 2.2 2.5 2.4 3.4-.7 1.3 3.1 3.4.6.4 3.4 2.8 1.9-1.6 3.1 1.6 3.1-2.8 1.9-.4 3.4-3.4.6-1.3 3.1-3.4-.7L16 25.8l-2.5 2.4-3.4-.7-1.3-3.1-3.4-.6-.4-3.4L2.2 18.5 3.8 15 2.2 11.9 5 10l.4-3.4L8.8 6l1.3-3.1 3.4.7z" fill="currentColor" transform="scale(.88) translate(2.2 1.7)"/><circle cx="16" cy="14" r="4.3" fill="var(--venice2-icon-cut,#222)"/></svg>'
};
function venice2MenuIcon(title){return VENICE2_MENU_ICONS[title]||''}



const CAMERA_META={
  FX3:{label:"FX3",firmware:"7.02",menu:FX3_MENU,visual:"alpha"},
  FX30:{label:"FX30",firmware:"6.01",menu:FX30_MENU,visual:"alpha"},
  FX6:{label:"FX6",firmware:"6.02",menu:FX6_MENU,visual:"pro"},
  BURANO:{label:"BURANO",firmware:"3.00",menu:BURANO_MENU,visual:"cinealta"},
  VENICE2:{label:"VENICE 2",firmware:"5.00",menu:VENICE2_MENU,visual:"cinealta"}
};
let currentCamera=localStorage.getItem("bos-menu-camera")||"FX3";
if(!CAMERA_META[currentCamera])currentCamera="FX3";
let MENU=CAMERA_META[currentCamera].menu;

const $=s=>document.querySelector(s);
const tabRail=$('#tabRail'),groupRail=$('#groupRail'),itemPane=$('#itemPane'),simTitle=$('#simTitle'),simCounter=$('#simCounter'),simBack=$('#simBack'),cameraBack=$('#cameraBackBtn'),simInfo=$('#simInfo'),simMenu=$('#simMenu'),breadcrumb=$('#breadcrumb'),infoPanel=$('#infoPanel'),searchInput=$('#searchInput'),searchResults=$('#searchResults'),clearSearch=$('#clearSearch');

const TAB_COLORS={"My Menu":"#343434","Main":"#474747","Shooting":"#df1748","Exposure/Color":"#e1178c","Focus":"#67408e","Playback":"#126c9f","Network":"#287438","Setup":"#79591d"};
let shootingIndex=Math.max(0,MENU.findIndex(t=>t.title==="Shooting"));
let state={tab:shootingIndex,group:0,nodePath:[],selected:null,optionSelected:null,settingScreen:false,infoOpen:false,veniceGroupOpen:false,buranoGroupOpen:false};

function currentTab(){return MENU[state.tab]}
function topGroups(){
  const groups=currentTab().children||[];
  if(currentCamera==='BURANO'&&currentTab()?.title==='User'&&groups.length===1&&groups[0]?.title==='User Menu'){
    return groups[0].children||[];
  }
  return groups;
}
function currentGroup(){return topGroups()[Math.min(state.group,Math.max(0,topGroups().length-1))]}
function currentNode(){return state.nodePath.length?state.nodePath[state.nodePath.length-1]:currentGroup()}
function currentItems(){return currentNode()?.children||[]}
function pathParts(){
  const parts=[CAMERA_META[currentCamera].visual==="alpha"?"MENU":"FULL MENU",currentTab()?.title];
  if(currentGroup())parts.push(currentGroup().title);
  for(const n of state.nodePath)if(n!==currentGroup())parts.push(n.title);
  if(state.selected)parts.push(state.selected.title);
  return parts.filter(Boolean);
}
function iconForTab(tab){return ICONS[tab.icon]||ICONS.star}


function updateCameraChrome(){
  document.documentElement.dataset.camera=currentCamera.toLowerCase();
  const meta=CAMERA_META[currentCamera];
  const fw=document.getElementById('cameraFirmware');
  const cameraName=document.getElementById('cameraName');
  if(fw)fw.textContent=currentCamera+' · FW '+meta.firmware;
  if(cameraName)cameraName.textContent=currentCamera;
  document.querySelectorAll('[data-camera]').forEach(b=>b.classList.toggle('active',b.dataset.camera===currentCamera));
  const screen=document.querySelector('.sony-screen');
  screen?.classList.toggle('fx6-mode',currentCamera==='FX6');
  screen?.classList.toggle('cinealta-mode',CAMERA_META[currentCamera].visual==='cinealta');
  screen?.classList.toggle('burano-mode',currentCamera==='BURANO');
  screen?.classList.toggle('venice2-mode',currentCamera==='VENICE2');
  screen?.classList.toggle('venice2-detail-open',currentCamera==='VENICE2'&&!!state.veniceGroupOpen);
  screen?.classList.toggle('burano-detail-open',currentCamera==='BURANO'&&!!state.buranoGroupOpen);
}
function switchCamera(name){
  if(!CAMERA_META[name])return;
  currentCamera=name;
  localStorage.setItem('bos-menu-camera',name);
  MENU=CAMERA_META[name].menu;
  FLAT=flatten(MENU);
  shootingIndex=Math.max(0,MENU.findIndex(t=>t.title==="Shooting"));
  state={tab:shootingIndex,group:0,nodePath:[],selected:null,optionSelected:null,settingScreen:false,infoOpen:false,veniceGroupOpen:false,buranoGroupOpen:false};
  hideGuide();
  searchInput.value='';
  searchResults.classList.add('hidden');
  updateCameraChrome();
  render();
}
document.querySelectorAll('[data-camera]').forEach(btn=>btn.addEventListener('click',()=>switchCamera(btn.dataset.camera)));

function renderTabs(){
  tabRail.innerHTML=MENU.map((tab,i)=>{
    if(currentCamera==='FX6'){
      return `<button class="sony-tab fx6-tab ${i===state.tab?'active':''}" data-tab="${i}" data-tab-title="${tab.title}" title="${tab.title}"><span class="fx6-menu-icon">${fx6MenuIcon(tab.title)}</span><span class="fx6-tab-label">${tab.title}</span></button>`;
    }
    if(currentCamera==='BURANO'){
      return `<button class="sony-tab burano-tab ${i===state.tab?'active':''}" data-tab="${i}" data-tab-title="${tab.title}" title="${tab.title}"><span class="burano-menu-icon">${buranoMenuIcon(tab.title)}</span><span class="burano-tab-label">${tab.title}</span></button>`;
    }
    if(currentCamera==='VENICE2'){
      return `<button class="sony-tab venice2-tab ${i===state.tab?'active':''}" data-tab="${i}" data-tab-title="${tab.title}" title="${tab.title}"><span class="venice2-menu-icon">${venice2MenuIcon(tab.title)}</span><span class="venice2-tab-label">${tab.title}</span></button>`;
    }
    if(CAMERA_META[currentCamera].visual==='cinealta'){
      return `<button class="sony-tab cinealta-tab ${i===state.tab?'active':''}" data-tab="${i}" data-tab-title="${tab.title}" title="${tab.title}"><span class="fx6-tab-label">${tab.title}</span></button>`;
    }
    return `<button class="sony-tab ${i===state.tab?'active':''}" data-tab="${i}" data-tab-title="${tab.title}" title="${tab.title}" style="background:${TAB_COLORS[tab.title]||'#444'}">${iconForTab(tab)}</button>`;
  }).join('');
  tabRail.querySelectorAll('[data-tab]').forEach(btn=>btn.addEventListener('click',()=>switchTab(+btn.dataset.tab)));
}
function renderGroups(){
  const groups=topGroups();
  if(!groups.length){groupRail.innerHTML='';return}
  if(state.group>=groups.length)state.group=0;
  if(currentCamera==='VENICE2'){
    groupRail.innerHTML=`<div class="venice2-pane-head"><span>${currentTab()?.title||''}</span><span class="venice2-page-no">1</span></div>`+
      groups.map((g,i)=>`<button class="sony-group ${state.veniceGroupOpen&&i===state.group?'active':''}" data-group="${i}"><span class="group-name">${g.title}</span></button>`).join('');
  }else if(currentCamera==='BURANO'){
    groupRail.innerHTML=`<div class="burano-pane-head"><span>${currentTab()?.title||''}</span><span class="burano-page-no">${state.tab}</span></div>`+
      groups.map((g,i)=>`<button class="sony-group ${state.buranoGroupOpen&&i===state.group?'active':''}" data-group="${i}"><span class="group-name">${g.title}</span></button>`).join('');
  }else{
    groupRail.innerHTML=groups.map((g,i)=>`<button class="sony-group ${i===state.group?'active':''}" data-group="${i}"><span class="group-num">${i+1}</span><span class="group-name">${g.title}</span></button>`).join('');
  }
  groupRail.querySelectorAll('[data-group]').forEach(btn=>btn.addEventListener('click',()=>selectGroup(+btn.dataset.group)));
}
function optionLabel(o){return typeof o==="string"?o:(o?.label??String(o??""))}
function optionDescription(setting,o){
  const label=optionLabel(o);
  if(typeof o==="object"&&o?.description)return o.description;
  if(setting?.optionInfo&&setting.optionInfo[label])return setting.optionInfo[label];
  return "Valeur « "+label+" » disponible pour le réglage « "+(setting?.title||"")+" ».";
}
function optionSearchText(options){return (options||[]).map(optionLabel).join(" ")}
function setBackDisabled(disabled){
  simBack.disabled=disabled;
  if(cameraBack)cameraBack.disabled=disabled;
}
function renderItems(){
  const groups=topGroups();
  const counterTotal=Math.max(1,groups.length);
  simCounter.textContent=`${Math.min(state.group+1,counterTotal)}/${counterTotal}`;
  simTitle.textContent=currentCamera==='VENICE2'
    ? (state.veniceGroupOpen?[currentTab()?.title,currentGroup()?.title].filter(Boolean).join(' / '):(currentTab()?.title||''))
    : (state.nodePath.length?currentNode().title:currentTab().title);

  if(currentCamera==='VENICE2'&&!state.veniceGroupOpen){
    itemPane.innerHTML='';
    setBackDisabled(true);
    simInfo.disabled=true;
    breadcrumb.textContent=pathParts().slice(0,2).join(' → ');
    return;
  }

  if(currentCamera==='BURANO'&&!state.buranoGroupOpen){
    itemPane.innerHTML='';
    setBackDisabled(true);
    simInfo.disabled=true;
    breadcrumb.textContent=pathParts().slice(0,2).join(' → ');
    return;
  }

  if(state.settingScreen&&state.selected){
    const x=state.selected;
    const options=x.options||[];
    itemPane.innerHTML=`<div class="sony-setting-view"><div class="setting-titlebar">${x.title}</div>${options.length?options.map((o,i)=>`<button class="sony-option sony-option-btn ${state.optionSelected===i?'selected-option':''}" data-option="${i}"><span class="radio"></span><span>${optionLabel(o)}</span></button>`).join(''):`<div class="sony-no-options">${x.description||'This item opens a dedicated setting or execution screen on the camera.'}</div>`}</div>`;
    itemPane.querySelectorAll('[data-option]').forEach(btn=>btn.addEventListener('click',()=>{
      const i=+btn.dataset.option;
      state.optionSelected=i;
      renderItems();
      showOptionGuide(x,options[i]);
    }));
  }else{
    const items=currentItems();
    itemPane.innerHTML=items.length?items.map((x,i)=>`<button class="sony-item ${state.selected===x?'selected':''}" data-item="${i}"><span class="sony-item-title">${x.title}</span><span class="sony-item-right">${x.type==='node'?'<span class="sony-sub-arrow">›</span>':''}</span></button>`).join(''):'<div class="sony-empty-items">No menu item.</div>';
    itemPane.querySelectorAll('[data-item]').forEach(btn=>btn.addEventListener('click',()=>selectItem(currentItems()[+btn.dataset.item])));
  }
  setBackDisabled(currentCamera==='VENICE2'?!state.veniceGroupOpen:(currentCamera==='BURANO'?!state.buranoGroupOpen:(!state.settingScreen&&state.nodePath.length===0)));
  simInfo.disabled=!state.selected;
  breadcrumb.textContent=pathParts().join(' → ');
}
function render(){updateCameraChrome();renderTabs();renderGroups();renderItems()}

function switchTab(i){
  state.tab=i;state.group=0;state.nodePath=[];state.selected=null;state.settingScreen=false;state.infoOpen=false;state.veniceGroupOpen=false;state.buranoGroupOpen=false;
  hideGuide();render();
}
function selectGroup(i){
  state.group=i;state.nodePath=[];state.selected=null;state.settingScreen=false;state.infoOpen=false;
  if(currentCamera==='VENICE2')state.veniceGroupOpen=true;
  if(currentCamera==='BURANO'){
    const g=topGroups()[i];
    state.buranoGroupOpen=!!(g&&g.children&&g.children.length);
  }
  hideGuide();render();
  if(currentGroup())showGuide(currentGroup());
}
function selectItem(x){
  if(x.type==='node'){
    state.nodePath.push(x);state.selected=null;state.settingScreen=false;state.infoOpen=false;hideGuide();render();
    showGuide(x);
    return;
  }
  state.selected=x;state.optionSelected=null;state.infoOpen=false;hideGuide();
  state.settingScreen=!!(x.options&&x.options.length);
  render();
  showGuide(x);
}
function goBack(){
  if(state.settingScreen){state.settingScreen=false;render();return}
  if(state.nodePath.length){state.nodePath.pop();state.selected=null;state.infoOpen=false;hideGuide();render();return}
  if(currentCamera==='VENICE2'&&state.veniceGroupOpen){state.veniceGroupOpen=false;state.selected=null;state.infoOpen=false;hideGuide();render();return}
  if(currentCamera==='BURANO'&&state.buranoGroupOpen){state.buranoGroupOpen=false;state.selected=null;state.infoOpen=false;hideGuide();render();}
}
function resetMenu(){
  state.nodePath=[];state.selected=null;state.settingScreen=false;state.infoOpen=false;state.veniceGroupOpen=false;state.buranoGroupOpen=false;hideGuide();render();
}
simBack.addEventListener('click',goBack);
if(cameraBack)cameraBack.addEventListener('click',goBack);
simMenu.addEventListener('click',resetMenu);

function noteStorageKey(path){return 'bos-menu-note::'+currentCamera+'::'+path}
function showGuide(x){
  if(!x)return;
  const opts=x.options?.length?`<div class="guide-section">OPTIONS / LOGIQUE</div><div class="guide-options">${x.options.map(o=>`<span class="guide-option">${optionLabel(o)}</span>`).join('')}</div>`:'';
  const real=x.realPath||x.path||pathParts().join(' → ');
  const note=x.note?`<div class="guide-section">À RETENIR</div><div class="guide-description">${x.note}</div>`:'';
  const storageKey=noteStorageKey(real);
  infoPanel.innerHTML=`<button class="guide-close" id="guideClose">FERMER</button><div class="guide-kicker">BOS GUIDE · ${currentCamera}</div><h2>${x.title}</h2><div class="guide-description">${x.description||''}</div><div class="personal-note"><div class="personal-note-head"><span class="personal-note-title">NOTES</span><span class="personal-note-status" id="noteStatus">Sauvegarde automatique</span></div><textarea id="personalNote" class="personal-note-input" rows="4" placeholder="Ajouter une note personnelle sur ce réglage…"></textarea></div><div class="guide-path"><strong>MENU PATH</strong><br>${real}</div>${opts}${note}<a class="sony-source" href="${x.source||'https://helpguide.sony.net/ilc/2210/v1/en/contents/TP1000888827.html'}" target="_blank" rel="noopener">SOURCE SONY ↗</a>`;
  infoPanel.classList.remove('hidden');state.infoOpen=true;
  $('#guideClose').addEventListener('click',hideGuide);
  const noteInput=$('#personalNote');
  const noteStatus=$('#noteStatus');
  try{noteInput.value=localStorage.getItem(storageKey)||''}catch(_){}
  let saveTimer=null;
  noteInput.addEventListener('input',()=>{
    noteStatus.textContent='Enregistrement…';
    clearTimeout(saveTimer);
    saveTimer=setTimeout(()=>{
      try{
        const value=noteInput.value;
        if(value.trim())localStorage.setItem(storageKey,value);
        else localStorage.removeItem(storageKey);
        noteStatus.textContent='Enregistré';
      }catch(_){noteStatus.textContent='Non enregistré'}
    },220);
  });
}
function showOptionGuide(setting,option){
  if(!setting||option==null)return;
  const label=optionLabel(option);
  const real=setting.realPath||setting.path||pathParts().join(" → ");
  const optionPath=real+" → "+label;
  const storageKey=noteStorageKey(optionPath);
  infoPanel.innerHTML=`<button class="guide-close" id="guideClose">FERMER</button><div class="guide-kicker">BOS GUIDE · ${currentCamera} · OPTION</div><h2>${label}</h2><div class="guide-description">${optionDescription(setting,option)}</div><div class="guide-section">RÉGLAGE</div><div class="guide-description">${setting.title} — ${setting.description||""}</div><div class="personal-note"><div class="personal-note-head"><span class="personal-note-title">NOTES</span><span class="personal-note-status" id="noteStatus">Sauvegarde automatique</span></div><textarea id="personalNote" class="personal-note-input" rows="4" placeholder="Ajouter une note personnelle sur cette valeur…"></textarea></div><div class="guide-path"><strong>MENU PATH</strong><br>${real}<br><strong>VALUE</strong><br>${label}</div><a class="sony-source" href="${setting.source||'https://helpguide.sony.net/'}" target="_blank" rel="noopener">SOURCE SONY ↗</a>`;
  infoPanel.classList.remove("hidden");state.infoOpen=true;
  $("#guideClose").addEventListener("click",hideGuide);
  const noteInput=$("#personalNote"),noteStatus=$("#noteStatus");
  try{noteInput.value=localStorage.getItem(storageKey)||""}catch(_){}
  let saveTimer=null;
  noteInput.addEventListener("input",()=>{
    noteStatus.textContent="Enregistrement…";
    clearTimeout(saveTimer);
    saveTimer=setTimeout(()=>{
      try{
        const value=noteInput.value;
        if(value.trim())localStorage.setItem(storageKey,value); else localStorage.removeItem(storageKey);
        noteStatus.textContent="Enregistré";
      }catch(_){noteStatus.textContent="Non enregistré"}
    },220);
  });
}
function hideGuide(){infoPanel.classList.add('hidden');state.infoOpen=false}
simInfo.addEventListener('click',()=>showGuide(state.selected));

function flatten(nodes,anc=[]){
  const out=[];
  for(const x of nodes){
    const chain=[...anc,x];
    if(x.type==='setting')out.push({x,chain});
    else out.push(...flatten(x.children||[],chain));
  }
  return out;
}
let FLAT=flatten(MENU);

function normalize(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
function doSearch(q){
  q=normalize(q).trim();
  if(!q){searchResults.classList.add('hidden');searchResults.innerHTML='';return}
  const terms=q.split(/\s+/).filter(Boolean);
  const hits=FLAT.map(e=>{
    const hay=normalize([e.x.title,e.x.description,e.x.path,e.x.realPath,optionSearchText(e.x.options)].join(' '));
    return {e,ok:terms.every(t=>hay.includes(t)),score:terms.reduce((s,t)=>s+(normalize(e.x.title).includes(t)?6:0)+(normalize(e.x.realPath||e.x.path).includes(t)?3:0)+(hay.includes(t)?1:0),0)};
  }).filter(r=>r.ok).sort((a,b)=>b.score-a.score).slice(0,60);
  searchResults.classList.remove('hidden');
  searchResults.innerHTML=`<div class="search-title">${hits.length} RESULT${hits.length>1?'S':''}</div>${hits.length?hits.map((r,i)=>`<button class="search-result" data-hit="${i}"><span class="search-result-copy"><div class="search-result-title">${r.e.x.title}</div><div class="search-result-path">${r.e.x.realPath||r.e.x.path||''}</div></span><span class="search-go">›</span></button>`).join(''):'<div class="search-empty">Aucun réglage trouvé.</div>'}`;
  searchResults.querySelectorAll('[data-hit]').forEach(btn=>btn.addEventListener('click',()=>navigateToHit(hits[+btn.dataset.hit].e)));
}
function navigateToHit(entry){
  const chain=entry.chain;
  const tab=chain[0];
  state.tab=MENU.indexOf(tab);
  const group=chain[1];
  state.group=Math.max(0,(tab.children||[]).indexOf(group));
  state.nodePath=chain.slice(2,-1).filter(x=>x.type==='node');
  state.selected=entry.x;
  state.settingScreen=!!(entry.x.options&&entry.x.options.length);
  searchInput.value='';searchResults.classList.add('hidden');hideGuide();render();showGuide(entry.x);
}
searchInput.addEventListener('input',e=>doSearch(e.target.value));
clearSearch.addEventListener('click',()=>{searchInput.value='';searchResults.classList.add('hidden');searchResults.innerHTML='';searchInput.focus()});

const theme=$('#themeToggle');
function setTheme(t){document.documentElement.dataset.theme=t;theme.textContent=t==='light'?'DARK':'LIGHT';localStorage.setItem('bos-fx3-theme',t)}
theme.addEventListener('click',()=>setTheme(document.documentElement.dataset.theme==='light'?'dark':'light'));
setTheme(localStorage.getItem('bos-fx3-theme')||'light');

document.querySelector('[data-action="home"]').addEventListener('click',()=>switchTab(shootingIndex));
render();
if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js?v=5.10').catch(()=>{});

const projectContactBtn=document.getElementById('projectContactBtn');
const projectDialog=document.getElementById('projectDialog');
projectContactBtn?.addEventListener('click',()=>projectDialog?.showModal());
