'use strict';
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
const menuButton = $('.menu-toggle');
const navigation = $('#navigation');
function closeMenu(){menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Ouvrir le menu');navigation.classList.remove('open');}
menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')!=='true';menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Fermer le menu':'Ouvrir le menu');navigation.classList.toggle('open',open);});
$$('a',navigation).forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
window.addEventListener('resize',()=>{if(window.innerWidth>800)closeMenu();});
// Cadrer les ancres sous le menu fixe selon les espacements de chaque section.
function alignSectionAnchors(){
 $$('main section[id]:not(#accueil)').forEach(section=>{
  const topPadding=parseFloat(getComputedStyle(section).paddingTop)||0;
  const contentGap=section.id==='portfolio'?topPadding:section.id==='virginie'?topPadding/2:12;
  section.style.scrollMarginTop=`${contentGap-topPadding}px`;
 });
}
alignSectionAnchors();
window.addEventListener('resize',alignSectionAnchors);

const photos=[
 {id:'dsc07376-2',type:'mariage',alt:'Les mariés s’embrassent devant leurs invités à la sortie de la cérémonie',position:'50% 50%',singleSize:true},
 {id:'dsc08187',type:'mariage',alt:'Un baiser de mariés sous les oliviers',position:'50% 40%'},
 {id:'dsc06178',type:'couple',alt:'Un couple enlacé dans les vagues, face à la mer',position:'50% 50%'},
 {id:'dsc07432',type:'mariage',alt:'Une allée de cérémonie bordée de chaises blanches et de fleurs',position:'50% 50%'},
 {id:'dsc08141',type:'mariage',alt:'Les mariés côte à côte devant les oliviers dans la lumière du soir',position:'50% 50%',singleSize:true},
 {id:'dsc06506',type:'couple',alt:'Un éclat de rire partagé au bord de l’eau',position:'50% 40%'},
 {id:'dsc08144',type:'mariage',alt:'Deux mariés enlacés dans la lumière dorée d’un jardin',position:'50% 32%'},
 {id:'dsc07667',type:'couple',alt:'Un baiser spontané dans les vagues méditerranéennes',position:'50% 42%'},
 {id:'dsc07430',type:'mariage',alt:'Une allée bordée de chaises transparentes entre deux rangées d’oliviers',position:'50% 50%',singleSize:true},
 {id:'dsc05886',type:'couple',alt:'Un couple danse les pieds dans l’eau',position:'50% 50%'},
 {id:'dsc06540',type:'couple',alt:'Des regards et des mains réunis au bord de la mer',position:'50% 50%'},
 {id:'dsc06033',type:'couple',alt:'Un baiser au creux des vagues',position:'50% 50%'},
 {id:'dsc06057',type:'couple',alt:'Une main posée avec tendresse sur l’épaule de l’autre',position:'50% 50%'}
];
let filter='all',expanded=false,currentPhoto=0,filteredPhotos=photos;
function renderGallery(){filteredPhotos=photos.filter(p=>filter==='all'||p.type===filter);const visible=expanded?filteredPhotos:filteredPhotos.slice(0,6);const gallery=$('#gallery');gallery.replaceChildren();visible.forEach((photo,index)=>{const button=document.createElement('button');button.className='gallery-item signed';button.setAttribute('aria-label','Agrandir : '+photo.alt);const img=document.createElement('img');img.src=`assets/${photo.id}${photo.singleSize?'':'-small'}.webp`;img.alt=photo.alt;img.loading='lazy';img.style.objectPosition=photo.position;const signature=document.createElement('span');signature.className='photo-signature';signature.textContent='Le studio de Vivi';button.append(img,signature);button.addEventListener('click',()=>openPhoto(index));gallery.append(button);});const more=$('#gallery-more');more.hidden=filteredPhotos.length<=6;more.textContent=expanded?'Voir moins de photographies':'Encore un peu d’émotion';}
$$('[data-filter]').forEach(button=>button.addEventListener('click',()=>{filter=button.dataset.filter;expanded=false;$$('[data-filter]').forEach(b=>{const active=b===button;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});renderGallery();}));
$('#gallery-more').addEventListener('click',()=>{expanded=!expanded;renderGallery();if(!expanded)$('#portfolio').scrollIntoView({behavior:'instant'});});
renderGallery();
function openDialog(dialog){dialog.showModal();document.body.classList.add('dialog-open');}
$$('dialog').forEach(dialog=>{dialog.addEventListener('close',()=>{if(!$$('dialog[open]').length)document.body.classList.remove('dialog-open');});dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});$('[data-close]',dialog).addEventListener('click',()=>dialog.close());});
const lightbox=$('#lightbox');
function showPhoto(index){currentPhoto=(index+filteredPhotos.length)%filteredPhotos.length;const photo=filteredPhotos[currentPhoto];$('#lightbox-image').src=`assets/${photo.id}.webp`;$('#lightbox-image').alt=photo.alt;$('#lightbox-caption').textContent=photo.alt+' · Photographie de Virginie Saulo';$('#lightbox-count').textContent=`${currentPhoto+1} / ${filteredPhotos.length}`;}
function openPhoto(index){showPhoto(index);openDialog(lightbox);}
$('.lightbox-prev').addEventListener('click',()=>showPhoto(currentPhoto-1));$('.lightbox-next').addEventListener('click',()=>showPhoto(currentPhoto+1));lightbox.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'){event.preventDefault();showPhoto(currentPhoto-1);}if(event.key==='ArrowRight'){event.preventDefault();showPhoto(currentPhoto+1);}});
const services={
 bapteme:{tag:'BAPTÊME',title:'Un baptême,<br><em>une famille réunie.</em>',image:'bapteme-illustration.webp',alt:'Un cierge de baptême et de petits chaussons blancs sur du lin',intro:'La main de votre enfant dans la vôtre, un regard complice avec sa marraine, les grands-parents réunis pour la photo… Je garde une trace de ces moments en famille.',paragraph:'Avant la cérémonie, nous échangeons sur le lieu, les horaires et les portraits qui vous tiennent à cœur. Nous décidons ensemble des moments que je photographierai.',items:['Photographies retouchées.','Coffret en bois gravé avec quelques tirages et une clé USB gravée.','Livraison sous 2 mois et demi maximum.'],select:'Baptême',cta:'Demander un devis baptême',stock:true,credit:'Illustration créée par IA'},
 mariage:{tag:'LES GRANDS OUI',title:'Votre mariage,<br><em>votre histoire.</em>',image:'dsc08144.webp',alt:'Un couple de mariés dans un jardin en fin de journée',intro:'Des préparatifs aux regards échangés, chaque mariage a sa propre musique. J’aime en retenir les émotions sincères et les petits détails qui racontent votre journée.',paragraph:'Nous échangeons en amont sur votre programme, vos envies et les moments auxquels vous tenez. La couverture et les options se définissent selon la formule choisie.',items:['Toutes les photos livrées sont retouchées.','Coffret en bois gravé, quelques tirages et clé USB en bois gravée.','Livraison sous 2 mois et demi maximum.'],select:'Mariage',cta:'Demander la brochure',stock:false},
 grossesse:{tag:'EN ATTENDANT TOI',title:'L’attente est déjà<br><em>une histoire.</em>',image:'grossesse-pixabay.webp',alt:'Future maman en robe rose, les mains sur le ventre — photo Pixabay',intro:'Ce corps qui change, les mains qui se posent, et tout ce qu’on imagine déjà. Gardons une trace sensible de ce moment si particulier.',paragraph:'Choisissons ensemble le lieu : au studio, chez vous ou en extérieur. Je vous guide avec simplicité. Quelques tenues sont disponibles : nous voyons ensemble ce qui vous correspond.',items:['Une séance imaginée autour de vous.','Toutes les photos livrées sont retouchées.','Livraison via une plateforme de partage, sous 1 mois et demi maximum.'],select:'Grossesse',cta:'Parler de ma séance',stock:true},
 naissance:{tag:'LES TOUT PREMIERS JOURS',title:'Une petite rencontre.<br><em>Un grand amour.</em>',image:'naissance-pixabay.webp',alt:'Petits pieds d’un nouveau-né enveloppé dans une couverture blanche — photo Pixabay',intro:'Les premiers regards, les petites mains et cette nouvelle façon d’être ensemble. Des images pour retrouver, plus tard, la douceur des débuts.',paragraph:'Nous échangeons sur vos envies et sur le cadre de la séance : dans mon studio ou chez vous, par exemple. Je vous accompagne pour que ce moment reste simple et naturel.',items:['Des photographies de vos premiers liens.','Toutes les photos livrées sont retouchées.','Livraison via une plateforme de partage, sous 1 mois et demi maximum.'],select:'Naissance',cta:'Préparer notre rencontre',stock:true}
};
const serviceDialog=$('#service-dialog');
$$('[data-service]').forEach(button=>button.addEventListener('click',()=>{const s=services[button.dataset.service];$('#service-content').innerHTML=`<div class="dialog-layout"><div class="dialog-visual ${s.stock?'':'signed'}"><img src="assets/${s.image}" alt="${s.alt}">${s.stock?`<span class="stock-credit">${s.credit || 'Photo Pixabay'}</span>`:'<span class="photo-signature">Le studio de Vivi</span>'}</div><div class="dialog-copy"><p class="eyebrow">${s.tag}</p><h2 id="service-dialog-title">${s.title}</h2><p>${s.intro}</p><p>${s.paragraph}</p><ul>${s.items.map(item=>`<li>${item}</li>`).join('')}</ul><a class="button service-contact" href="#contact">${s.cta}</a><p class="dialog-rate">${s.select==='Mariage'?'Reportages de 6, 8 et 12 heures : 650&nbsp;€, 950&nbsp;€ et 1 150&nbsp;€ · <a href="https://www.mariages.net/photo-mariage/le-studio-de-vivi--e441337" target="_blank" rel="noopener noreferrer">Voir ma fiche sur Mariages.net</a>':s.select==='Baptême'?'2 h : 150&nbsp;€ · 4 h : 300&nbsp;€':'Séance au studio ou en extérieur : 90&nbsp;€.'}</p></div></div>`;$('.service-contact',serviceDialog).addEventListener('click',()=>{$('#prestation').value=s.select;$('#prestation').dispatchEvent(new Event('change'));serviceDialog.close();});openDialog(serviceDialog);}));
$$('[data-select]').forEach(a=>a.addEventListener('click',()=>{$('#prestation').value=a.dataset.select;}));
$('#contact-form').addEventListener('submit',event=>{event.preventDefault();const form=event.currentTarget;if(!form.reportValidity())return;const data=new FormData(form);const date=data.get('date')?new Intl.DateTimeFormat('fr-FR').format(new Date(`${data.get('date')}T12:00:00`)):'À définir';const subject=`Demande ${data.get('prestation')} — ${data.get('prenom')}`;const body=`Bonjour Virginie,\n\nJe m’appelle ${data.get('prenom')} et j’aimerais vous parler d’un projet ${data.get('prestation').toLowerCase()}.\n\nDate envisagée : ${date}\nLieu : ${data.get('lieu')||'À définir'}\nTéléphone : ${data.get('telephone')||'Non indiqué'}\nMon e-mail : ${data.get('email')}\n\n${data.get('message')}\n\nÀ bientôt,\n${data.get('prenom')}`;const mailto=`mailto:contact@lestudiodevivi.fr?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;const status=$('#form-status');status.replaceChildren(document.createTextNode('Votre message est prêt à être envoyé depuis votre application e-mail. Si elle ne s’ouvre pas, '));const retry=document.createElement('a');retry.href=mailto;retry.textContent='cliquez ici';status.append(retry,document.createTextNode(' ou contactez Virginie au 06 15 68 30 00.'));window.location.href=mailto;});
const legal={conditions:`<div class="legal-copy"><p class="eyebrow">LE STUDIO DE VIVI</p><h2 id="legal-dialog-title">Conditions générales</h2><p class="legal-notice">Document à finaliser avec Virginie avant la publication du site.</p><p>Les conditions générales préciseront les modalités de réservation, de paiement, d’annulation, de report et de livraison des photographies. Elles seront mises à disposition ici dans la version définitive.</p><p>Cette version de présentation ne permet ni de payer ni de réserver automatiquement une prestation. Les conditions applicables à votre demande sont à confirmer directement avec Virginie.</p></div>`,mentions:`<div class="legal-copy"><p class="eyebrow">LE STUDIO DE VIVI</p><h2 id="legal-dialog-title">Mentions légales</h2><p class="legal-notice">Version de présentation : les informations légales doivent être complétées et validées avant toute publication publique.</p><h3>Contact de l’activité</h3><p>Virginie Saulo — Le studio de Vivi<br>Photographe dans l’Hérault<br>Téléphone : <a href="tel:+33615683000">06 15 68 30 00</a><br>E-mail : <a href="mailto:contact@lestudiodevivi.fr">contact@lestudiodevivi.fr</a></p><h3>Informations à compléter</h3><p>Les coordonnées légales complètes de l’entreprise, son numéro d’immatriculation vérifié, les informations relatives à l’hébergeur retenu, la direction de publication et les informations applicables à la médiation seront ajoutées dans la version définitive.</p><h3>Crédits visuels</h3><p>Les photographies de mariage et de couple ont été fournies par Virginie Saulo. Les photos d’illustration des rubriques grossesse et naissance ont été fournies depuis Pixabay : fotofreakskl pour la grossesse et marjonhorn pour la naissance. Ces deux photos ne sont pas des réalisations de Virginie Saulo.</p><h3>Conception</h3><p>Conception et création du site : Karine Lopez.</p></div>`,confidentialite:`<div class="legal-copy"><p class="eyebrow">LE STUDIO DE VIVI</p><h2 id="legal-dialog-title">Confidentialité</h2><h3>Votre message</h3><p>Le formulaire prépare un e-mail dans votre application de messagerie. Le site n’envoie pas lui-même de message et n’enregistre pas les informations saisies dans une base de données. Vous décidez de l’envoi depuis votre messagerie.</p><p>Les données que vous choisissez d’envoyer à Virginie sont destinées à lui permettre de vous répondre. La politique complète de traitement des demandes devra être précisée avec l’activité avant la publication publique du site.</p><h3>Navigation</h3><p>Cette version n’intègre aucun outil publicitaire, traceur d’analyse d’audience ou cookie applicatif ajouté par le site. Les polices et images sont hébergées avec les fichiers du site. L’hébergeur et le dispositif d’accès à l’aperçu peuvent traiter des données techniques nécessaires au service.</p><h3>Liens externes</h3><p>Les rendez-vous sont gérés par Google Agenda. Le planning Google ne se charge qu’à l’ouverture de la fenêtre de réservation. Les informations saisies dans le planning sont transmises à Google. Les liens Instagram et Mariages.net ouvrent également des services externes qui appliquent leurs propres politiques de confidentialité.</p><h3>Une question ?</h3><p>Vous pouvez écrire à <a href="mailto:contact@lestudiodevivi.fr">contact@lestudiodevivi.fr</a>.</p></div>`};
$$('[data-legal]').forEach(button=>button.addEventListener('click',()=>{$('#legal-content').innerHTML=legal[button.dataset.legal];openDialog($('#legal-dialog'));}));


// Déroulement : une étape en grand, l’étape suivante en aperçu cliquable.
const processSteps=[
 {kicker:'AVANT LA RÉSERVATION',title:'Le premier échange',description:'Vous me présentez votre projet, la prestation souhaitée, le lieu et la date envisagée. Je vous confirme mes disponibilités et vous transmets les formules et les informations pour réserver.',preview:'Votre projet, la date, les disponibilités et les formules.'},
 {kicker:'AVANT LE RENDEZ-VOUS',title:'La préparation',description:'Nous précisons le lieu, les participants et vos attentes. Je vous conseille sur les tenues et la préparation. Pour un mariage ou un baptême, nous échangeons sur le programme de la journée et les moments que vous souhaitez photographier.',preview:'Le lieu, les tenues et l’organisation, définis ensemble.'},
 {kicker:'LE JOUR DU RENDEZ-VOUS',title:'La séance ou le reportage',description:'Je vous guide pour les gestes, les positions et les déplacements. Nous prenons le temps de vous mettre à l’aise pour obtenir des images naturelles. Pour un mariage ou un baptême, la prise de vue suit le programme et la couverture convenus.',preview:'Des indications simples pour des photographies naturelles.'},
 {kicker:'APRÈS LA PRISE DE VUE',title:'La livraison des photos',description:'Toutes les photos livrées sont retouchées. Vous les recevez via une plateforme de partage. Pour les mariages et baptêmes, un coffret en bois gravé contient quelques tirages et une clé USB gravée. Le délai dépend de la prestation et vous est précisé à l’avance.',preview:'Les retouches, le mode de remise et le délai de livraison.'}
];
let processIndex=0;
let processSoundEnabled=true;
const leafRustleAudio=$('#page-turn-audio'),soundControl=$('#process-sound');
const desktopSound=window.matchMedia('(min-width: 801px) and (hover: hover) and (pointer: fine)');
const coarseInput=window.matchMedia('(any-pointer: coarse)');
const canPlayRustle=()=>desktopSound.matches&&!coarseInput.matches&&!navigator.userAgentData?.mobile;
const rustleSource=leafRustleAudio.dataset.src||leafRustleAudio.getAttribute('src');
function syncRustle(){
 const available=canPlayRustle(),enabled=available&&processSoundEnabled;
 soundControl.style.display=available?'':'none';
 soundControl.disabled=!available;
 soundControl.setAttribute('aria-pressed',String(enabled));
 soundControl.setAttribute('aria-label',enabled?'Couper le bruissement':'Activer le bruissement');
 $('span',soundControl).textContent=enabled?'Son activé':'Son coupé';
 leafRustleAudio.muted=!enabled;
 if(!enabled)leafRustleAudio.pause();
 if(!available&&leafRustleAudio.hasAttribute('src')){leafRustleAudio.removeAttribute('src');leafRustleAudio.load();}
}
for(const query of [desktopSound,coarseInput]){
 if(query.addEventListener)query.addEventListener('change',syncRustle);else query.addListener(syncRustle);
}
leafRustleAudio.volume=.12;
syncRustle();
function playLeafRustle(){
 if(!canPlayRustle()||!processSoundEnabled||!rustleSource)return;
 if(!leafRustleAudio.hasAttribute('src'))leafRustleAudio.src=rustleSource;
 leafRustleAudio.currentTime=0;
 const playback=leafRustleAudio.play();
 if(playback)playback.catch(()=>{});
}
soundControl.addEventListener('click',()=>{
 if(!canPlayRustle())return;
 processSoundEnabled=!processSoundEnabled;
 syncRustle();
});
const processPanel=$('.process-current'),processBack=$('#process-upcoming'),processDeck=$('.process-deck');
function showCurrent(index){
 const step=processSteps[index];
 $('#process-kicker').textContent=step.kicker;
 $('#process-title').textContent=step.title;
 $('#process-description').textContent=step.description;
}
function showNext(index){
 const next=processSteps[(index+1)%processSteps.length];
 $('#process-next-title').textContent=next.title;
 $('#process-next-description').textContent=next.preview;
 $('#process-upcoming-label').textContent=index===processSteps.length-1?'REVOIR LE DÉROULEMENT':'À SUIVRE';
 $('#process-upcoming').setAttribute('aria-label',(index===processSteps.length-1?'Revenir au début : ':'Afficher l’étape suivante : ')+next.title.toLowerCase());
 $$('[data-step]').forEach(button=>{
  const active=Number(button.dataset.step)===index;
  button.classList.toggle('active',active);
  button.setAttribute('aria-pressed',String(active));
 });
}
let finishTurn=null;
function renderProcess(index){
 const target=(index+processSteps.length)%processSteps.length;
 if(target===processIndex)return;
 if(finishTurn)finishTurn();
 processIndex=target;
 playLeafRustle();
 if(!processPanel.animate||window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  showCurrent(target);showNext(target);return;
 }
 // The front remains solid underneath. The next preview is already in place behind the moving sheet.
 const sheet=processPanel.cloneNode(true);
 sheet.classList.add('process-travelling');sheet.setAttribute('aria-hidden','true');
 sheet.removeAttribute('aria-live');sheet.removeAttribute('aria-atomic');
 sheet.querySelectorAll('[id]').forEach(node=>node.removeAttribute('id'));
 const step=processSteps[target];
 sheet.querySelector('h3').textContent=step.title;
 sheet.querySelector('.process-kicker').textContent=step.kicker;
 sheet.querySelector('p:last-child').textContent=step.description;
 const rect=el=>({left:el.offsetLeft+'px',top:el.offsetTop+'px',width:el.offsetWidth+'px',height:el.offsetHeight+'px'});
 const a=rect(processBack),b=rect(processPanel),backStyle=getComputedStyle(processBack),frontStyle=getComputedStyle(processPanel);
 const from={...a,transform:backStyle.transform,padding:backStyle.padding,backgroundColor:backStyle.backgroundColor};
 const to={...b,transform:'rotate(0deg)',padding:frontStyle.padding,backgroundColor:frontStyle.backgroundColor};
 processDeck.append(sheet);
 showNext(target);
 const anim=sheet.animate([from,to],{duration:480,easing:'cubic-bezier(.27,.75,.19,1)',fill:'both'});
 const articles=processPanel.animate([{transform:'none'},{transform:'translate(-1.3%,2px) rotate(-.8deg)',offset:.52},{transform:'none'}],{duration:480,easing:'ease-in-out'});
 const finish=()=>{if(finishTurn!==finish)return;finishTurn=null;showCurrent(target);sheet.remove();anim.cancel();articles.cancel();};
 finishTurn=finish;anim.finished.then(finish,()=>{});
}
$('#process-upcoming').addEventListener('click',()=>renderProcess(processIndex+1));
$$('[data-step]').forEach(button=>button.addEventListener('click',()=>renderProcess(Number(button.dataset.step))));
$('.process-carousel').addEventListener('keydown',event=>{
 if(event.target!==event.currentTarget)return;
 if(event.key==='ArrowRight'){event.preventDefault();renderProcess(processIndex+1);}
 if(event.key==='ArrowLeft'&&processIndex>0){event.preventDefault();renderProcess(processIndex-1);}
});

// Le lien de la formule garde le choix de prestation dans le formulaire.
$$('[data-demande]').forEach(lien=>lien.addEventListener('click',()=>{$('#prestation').value=lien.dataset.demande;const note=$('#contact-form textarea[name="message"]');if(lien.dataset.formule && (!note.value.trim() || note.value===note.dataset.suggestion)){note.value='Bonjour Virginie, je souhaite des informations sur le '+lien.dataset.formule+'.';note.dataset.suggestion=note.value;}else if(!lien.dataset.formule && note.value===note.dataset.suggestion){note.value='';delete note.dataset.suggestion;}}));

$('#prestation').addEventListener('change',()=>{const note=$('#contact-form textarea[name="message"]');if(note.dataset.suggestion && note.value===note.dataset.suggestion)note.value='';delete note.dataset.suggestion;});

// Une seule fenêtre pour le menu, la carte de contact et le pied de page.
const planning=$('#booking-dialog');
if(planning && typeof planning.showModal==='function'){
 const frame=$('iframe',planning);
 let opener;
 $$('[data-booking]').forEach(link=>{
  link.setAttribute('aria-haspopup','dialog');
  link.setAttribute('aria-controls',planning.id);
  link.addEventListener('click',event=>{
   if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||event.button!==0)return;
   event.preventDefault();
   opener=link;
   frame.src=link.href;
   openDialog(planning);
  });
 });
 planning.addEventListener('close',()=>{
  frame.removeAttribute('src');
  const focusTarget=opener?.getClientRects().length?opener:menuButton;
  focusTarget.focus({preventScroll:true});
 });
}
