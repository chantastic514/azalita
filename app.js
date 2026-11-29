const services = [
 ['metabolic-health','Metabolic Health & Body Transformation','Build routines you can take home.','spa','Nutrition education|Guided everyday movement|A practical routine for home'],
 ['longevity','Longevity & Biohacking','Explore habits that support healthy aging.','interior','Sleep and circadian routines|Recovery practices|Questions to discuss with a licensed clinician'],
 ['womens-midlife','Women’s Midlife Wellness','Give yourself space through a changing season.','spa','Rest and body literacy|Strength at a comfortable pace|Time for reflection'],
 ['executive-reset','Executive Reset','Make room for rest and clear thinking.','hero','Protected downtime|Low-pressure movement|A plan for returning to work'],
 ['fitness-performance','Fitness & Performance','Train with purpose and recover well.','coast','Goal-led training|Mobility and technique|Recovery between sessions'],
 ['thai-healing','Holistic Thai Healing','Discover Thailand’s living wellness traditions.','spa','Thai bodywork where appropriate|Herbal traditions|Mindful movement and quiet time'],
 ['seasonal-living','Seasonal Wellness Living','Settle into a slower rhythm for longer.','coast','A longer-stay base|Markets and local food|A flexible weekly rhythm'],
 ['senior-living','Premium Senior Living','Explore a longer stay with comfort and independence in mind.','interior','Accessibility and transport priorities|Daily routines and social connection|Questions for prospective residences'],
 ['family-wellness','Family Wellness & Digital Detox','Make time to play, slow down and build healthy habits together.','hero','Everyday habits for children|Emotional wellbeing|Screen-free time together'],
 ['gastronomy','Thai Gastronomy','Taste your way from northern markets to southern kitchens.','spa','Northern markets and Lanna cooking|Central Thai tables|Southern coastal cooking']
];
const travelSupport = [
 ['transport','Airport Transfers & Local Transport','Discuss airport pickup, private drivers and transport between destinations.','Arrange a Ride'],
 ['insurance','Travel Insurance Referrals','Ask for a referral to a licensed insurance provider who can explain coverage and exclusions.','Request a Referral'],
 ['visa','Visa & Entry Guidance','Request a referral to an appropriately licensed adviser for entry requirements or longer stays.','Get Visa Guidance'],
 ['stay','Accommodation & Longer Stays','Discuss where to stay, how long to base yourself there and what amenities you need.','Find a Stay'],
 ['access','Accessibility & Travel Companions','Plan for step-free access, suitable vehicles and the needs of anyone travelling with you.','Plan Accessible Travel']
];
const plans = [
 ['short-reset','The Reset','1,450','3–5 nights','One wellness focus','Stay shortlist and a simple itinerary','Plan The Reset'],
 ['signature-journey','The Renewal','2,950','6–10 nights','A mix of wellness activities and downtime','Personal itinerary and transfer planning','Plan The Renewal'],
 ['extended-stay','The Immersion','5,950','11–21 nights','A flexible weekly wellness routine','Longer-stay shortlist and itinerary check-in','Plan The Immersion']
];
const partnerExamples = [
 ['Forest retreat','Chiang Mai','A quiet stay, nature walks and unhurried mornings.','Gives families and executive reset guests space for screen-free time and a gentler daily routine.','hero','family-wellness'],
 ['Movement studio','Bangkok','Coached strength, mobility and technique sessions adapted to your starting point.','Supports fitness and performance guests who want to practise techniques they can use at home.','service-5','fitness-performance'],
 ['Thai wellness practice','Chiang Mai or Bangkok','Traditional bodywork and an introduction to Thai herbal practices, where appropriate.','Helps holistic healing guests explore local traditions with a qualified practitioner.','spa','thai-healing'],
 ['Long-stay residence','Andaman coast','A longer-stay base with a kitchen, access to outdoor space and practical transport options.','Supports seasonal and senior living guests who value independence and familiar daily routines.','interior','senior-living']
];
function partners(){
 return `<section class="hero detail">${image('interior','',true)}<div class="hero-content"><a class="text-link" href="#home">Home</a><span class="eyebrow">Prospective partners · Thailand</span><h1>Partner Collection</h1><p>See how different providers could shape your wellness stay.</p></div></section><section class="section"><div class="intro"><h2>Who could be part of your stay?</h2><p>These examples illustrate the types of providers AZALITA is exploring. Your concierge can confirm suitable providers and availability as part of planning.</p></div><div class="partner-grid">${partnerExamples.map(([title,region,offer,benefit,photo,service])=>`<article class="partner-card">${image(photo)}<div><span class="eyebrow">${region}</span><h3>${title}</h3><dl><dt>What they could offer</dt><dd>${offer}</dd><dt>How it could help</dt><dd>${benefit}</dd></dl><div class="actions">${button('service/'+service,'Explore the Experience','outline')}</div></div></article>`).join('')}</div><div class="actions">${button('concierge','Ask the Concierge')}</div></section>`;
}
const descriptions = [
 ['Explore approaches to meal planning and food routines that fit your everyday life.','Try walkable outings or approachable strength sessions, with breaks built in.','Leave with a few habits you can adapt to your schedule and preferences.'],
 ['Make time to look at light exposure, wind-down routines and the timing of rest.','Explore gentle mobility, rest days and ways to track how a routine feels.','Bring your questions about tests, treatments or devices to a qualified professional.'],
 ['Build in time for sleep, quiet and conversations about changing routines.','Explore adaptable strength and mobility sessions with time to recover.','Make space for a journal, slow walks or time alone between activities.'],
 ['Set aside uninterrupted time for sleep, reading or a change of scene.','Choose walks, stretching or a comfortable training session on your terms.','Think through what you want to keep when meetings and travel resume.'],
 ['Discuss your training background and what you would like to practice during the stay.','Make room to work on movement patterns at a pace that suits you.','Keep recovery time open and adjust the schedule as you go.'],
 ['Ask which bodywork traditions and licensed practitioners may be suitable for you.','Explore the cultural context of Thai herbal compresses and how practitioners use them.','Set aside time for gentle stretching, breathing or a slow walk.'],
 ['Compare a connected city neighbourhood with quieter northern or coastal settings.','Leave time to get to know nearby markets, cafés and the rhythms of daily life.','Build a week with familiar activities, open days and room for visitors.'],
 ['Discuss step-free access, transfer times and how you prefer to get around.','Consider access to outdoor space, local amenities and opportunities to meet people.','Prepare questions about residence amenities, staffing and access to local services.'],
 ['Try outdoor play, shared meal preparation and bedtime routines that suit your children’s ages. Pick one small habit to take home together.','Make space for age-appropriate activities such as naming feelings, quiet breathing and family check-ins. These activities support everyday wellbeing.','Agree on screen-free windows as a family. Fill them with a nature walk, Thai crafts, games or shared meals, while keeping devices available for safety and accessibility.'],
 ['Browse a morning market and discover northern favourites such as khao soi and seasonal herbs.','Share dishes at a neighbourhood table or explore a chef-led menu in Bangkok. Michelin-recognised restaurants are one option, subject to availability.','Discover coastal ingredients, southern curries and local seafood. Tell your concierge about dietary needs when planning.']
];
const main = document.querySelector('main');
const nav = document.querySelector('nav');
const dialog = document.querySelector('#flow-dialog');
const flowContent = document.querySelector('#flow-content');
let pageHash = '#home';
let opener;
const menu = document.querySelector('.menu');
const state = {};
let step = 0;
let preferredTopic = '';
const image = (name, alt='', eager=false) => `<img src="assets/${name}.webp" alt="${alt}"${eager?'':' loading="lazy"'}>`;
const button = (href,label,variant='') => `<a class="button ${variant}" href="#${href}">${label}</a>`;
const actions = (dark=false) => `<div class="actions">${button('journey','Design My Journey',dark?'gold':'')}${button('concierge','Private Concierge','outline')}</div>`;
function home(){
 return `<section class="hero">${image('hero','',true)}<div class="hero-content"><h1>${language==='th'?'เติมพลังให้ชีวิต<br>ใน<span class="hero-location">ประเทศไทย</span>':language==='fr'?'Ressourcez-vous<br>en <span class="hero-location">Thaïlande</span>':'Make <span class="hero-location">Thailand</span><br>your wellness reset.'}</h1><p>Plan a private wellness stay in Thailand with AZALITA, your concierge for a journey at your pace.</p>${actions(true)}</div></section>
 <section class="section" id="experiences"><div class="intro"><div><h2>Find your experience</h2></div><p>Choose what you want to focus on. Your concierge can help shape the setting and pace.</p></div><div class="cards">${services.map(([id,title],i)=>`<a class="card" href="#service/${id}">${image('service-'+(i+1))}<h3>${title}</h3></a>`).join('')}</div></section>
 <section class="photo-band section" id="destinations">${image('coast')}<div><span class="eyebrow">The destinations</span><h2>Begin in Thailand</h2><p>Northern hills, Bangkok’s urban energy and the quiet of the Andaman coast offer different ways to spend your time.</p></div></section>
 <section class="section split collection"><figure class="collection-map"><img src="assets/thailand-map${language==='th'?'-th':''}.svg" alt="Thailand map with Chiang Mai in the north, Bangkok in central Thailand and Phuket in the south" loading="lazy"></figure><div class="prose"><span class="eyebrow">The Thailand collection</span><h2>From the northern hills to the Andaman coast</h2><dl class="location-list"><div><dt>Chiang Mai</dt><dd>Green hills, forest retreats and a slower pace.</dd></div><div><dt>Bangkok</dt><dd>A city base for a shorter stay and easy connections.</dd></div><div><dt>Phuket &amp; the Andaman coast</dt><dd>Coastal stays with room for downtime by the water.</dd></div></dl></div></section>
 <section class="section dark split" id="partners">${image('spa','Herbal compress, ceramics and linen')}<div><span class="eyebrow">In development</span><h2>The partner collection</h2><p>AZALITA is exploring relationships with retreat properties, wellness practitioners, movement studios and long-stay residences. The collection is prospective and availability will be confirmed individually.</p><div class="actions">${button('partners','Explore the Collection','gold')}</div></div></section>
 <section class="section" id="travel-support"><div class="intro"><div><span class="eyebrow">Private Concierge</span><h2>Travel &amp; stay support</h2></div><p>Ask your concierge about the practical details of a Thailand stay. Arrangements depend on availability. Insurance and visa enquiries are referred to appropriately licensed providers where available.</p></div><div class="support-grid">${travelSupport.map(([id,title,copy,cta])=>`<article class="support-card"><h3>${title}</h3><p>${copy}</p>${button('concierge/'+id,cta,'outline')}</article>`).join('')}</div></section>
 <section class="section pricing" id="pricing"><div class="intro"><div><span class="eyebrow">Private wellness in Thailand</span><h2>Find your plan</h2></div><p>Compare starting budgets for a short reset, a signature journey or a longer stay.</p></div><div class="pricing-grid">${plans.map(([id,title,price,duration,focus,support,cta])=>`<article class="price-card"><h3>${title}</h3><p class="price">From <strong>USD ${price}</strong><span> per person</span></p><dl><div><dt>Length</dt><dd>${duration}</dd></div><div><dt>Wellness focus</dt><dd>${focus}</dd></div><div><dt>Concierge support</dt><dd>${support}</dd></div></dl>${button('concierge/'+id,cta)}</article>`).join('')}</div><p class="fine price-note">Indicative trip budgets assume two guests sharing a room and cover accommodation and selected wellness activities. International flights, insurance, visa fees and optional extras are separate. Dates, accommodation and activities determine your final quote.</p></section>
 <section class="section split" id="membership"><div class="prose"><span class="eyebrow">Membership concept</span><h2>Seasonal membership</h2><p>For guests who want to return, AZALITA is exploring a private membership with seasonal planning, continuity across stays and a dedicated concierge relationship.</p><div class="actions"><a class="button" href="#concierge/membership">Register Membership Interest</a></div></div>${image('hero','A forest retreat and reflecting pool')}</section>
 <section class="section dark split" id="story"><div><span class="eyebrow">Our story</span><h2>The AZALITA name</h2></div><div><p>AZALITA takes inspiration from <em>Lalita</em>, a name with Sanskrit roots that evokes grace and playfulness. Grace is in the way we care for the details. Playfulness is in the room we leave for curiosity, discovery and joy.</p><p>That spirit shapes our approach to wellness in Thailand. We start with what matters to you, then help you plan a stay with space for rest, movement and discovery at your own pace.</p>${actions(true)}</div></section>`;
}
function detail([id,title,tag,photo,ideas]){
 const index=services.findIndex(item=>item[0]===id);
 const [visual,partner,context,benefit]=experienceExtras[id];
 return `<section class="hero detail">${image('service-'+(index+1),'',true)}<div class="hero-content"><a class="text-link" href="#experiences">All experiences</a><span class="eyebrow">Private wellness in Thailand</span><h1>${title}</h1><p>${tag}</p><div class="actions">${button('journey/'+id,'Design My Journey','gold')}${button('concierge/'+id,'Private Concierge','outline')}</div></div></section><section class="section prose"><span class="eyebrow">A possible focus</span><h2>Shape your stay.</h2><div class="detail-grid">${ideas.split('|').map((idea,i)=>`<article><h3>${idea}</h3><p>${descriptions[index][i]}</p></article>`).join('')}</div><p class="fine">Illustrative wellness programming. Any clinical services require a separate discussion with an appropriately licensed provider.</p></section><section class="section split experience-context">${image(visual)}<div class="prose"><h2>Why choose this stay?</h2><p>${context}</p><dl class="location-list"><div><dt>Prospective partner example</dt><dd><strong>${partner}</strong></dd><dd>${benefit}</dd></div></dl><div class="actions">${button('partners','Explore the Collection','outline')}</div></div></section><section class="section dark"><span class="eyebrow">Explore another experience</span><h2>${services[(index+1)%services.length][1]}</h2><div class="actions">${button('service/'+services[(index+1)%services.length][0],'Explore the Experience','gold')}</div></section>`;
}
const questions = [
 ['goal','What would you like to focus on?',services.map(([id,title])=>[id,title])],
 ['duration','How much time can you set aside?',[['short','3–5 nights'],['week','6–10 nights'],['extended','11–21 nights'],['long','One month or longer']]],
 ['destination','Where would you like to be?',[['open','Help me choose'],['north','Chiang Mai'],['city','Bangkok'],['coast','Andaman coast']]],
 ['budget','What is your planning budget per person?',[['lean','Under USD 2,500'],['balanced','USD 2,500–5,000'],['premium','USD 5,000–10,000'],['bespoke','USD 10,000+'],['open','Help me choose']]],
 ['preferences','What would make the stay feel right?',[['Quiet and privacy','Quiet and privacy'],['Guided movement','Guided movement'],['Thai traditions','Thai traditions'],['Flexible scheduling','Flexible scheduling'],['Accessibility planning','Accessibility planning'],['Travelling with someone','Travelling with someone'],['Screen-free time','Screen-free time']]]
];
const escapeHtml = value => String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function flow(title, caption, body){
 return `<section class="section flow"><span class="eyebrow">AZALITA · Private wellness</span><h1 id="flow-title" tabindex="-1">${title}</h1><p>${caption}</p><div class="panel">${body}</div></section>`;
}
function journey(){
 if(step===6) return result();
 const q=questions[step];
 const preferences = q?.[0]==='preferences';
 const selected = q ? state[q[0]] : null;
 const fields = q ? `<div class="opts">${q[2].map(([key,label])=>`<label class="option"><input type="${preferences?'checkbox':'radio'}" name="${q[0]}" value="${key}" ${(preferences?selected?.includes(key):selected===key)?'checked':''} ${preferences?'':'required'}> ${label}</label>`).join('')}</div>` : `<p class="fine">Your email can be included in your downloadable brief. This prototype does not transmit it.</p><label class="field">Email (optional)<input name="email" type="email" autocomplete="email" value="${escapeHtml(state.email)}"></label>`;
 return flow('Design My Journey','Find a starting point for your private wellness stay.',`<p class="eyebrow">${language==='fr'?'Étape '+(step+1)+' sur 6':language==='th'?'ขั้นตอนที่ '+(step+1)+' จาก 6':'Step '+(step+1)+' of 6'}</p><progress aria-label="Questionnaire progress" value="${step+1}" max="6"></progress><form id="journey-form"><fieldset><legend>${q?.[1]??'Would you like to add contact details?'}</legend>${fields}</fieldset><div class="actions">${step?'<button class="button outline" type="button" id="back">Back</button>':''}<button class="button" type="submit">${step===5?'See My Journey':'Continue'}</button></div></form>`);
}
function recommend(s){
 const service=services.find(item=>item[0]===s.goal);
 const prefs=s.preferences??[];
 const suggested = prefs.includes('Accessibility planning') ? 'city' : prefs.includes('Quiet and privacy') ? 'north' : ['fitness-performance','seasonal-living'].includes(s.goal) ? 'coast' : ['executive-reset','longevity'].includes(s.goal) ? 'city' : 'north';
 const place = s.destination==='open'?suggested:s.destination;
 const locations={north:['Chiang Mai','Consider a quiet base with easy access to the activities you choose.'],city:['Bangkok','Consider a city base with short transfers and flexible daily scheduling.'],coast:['Andaman coast','Consider a coastal base with room for downtime between activities.']};
 const rhythm={short:'Choose one focus and leave room for arrival and rest.',week:'Alternate guided sessions with unstructured time.',extended:'Build in easy days and a chance to review the plan halfway through.',long:'Start with a short orientation before settling into a flexible weekly routine.'};
 const budget={lean:'Prioritize the stay and one or two guided experiences.',balanced:'Compare a comfortable base with a small set of guided sessions.',premium:'Explore more private sessions and flexible transfers within the budget.',bespoke:'Ask about a tailored stay with dedicated scheduling and additional privacy.',open:'Ask for two spending scenarios before making decisions.'};
 const preferenceNotes={'Quiet and privacy':'Ask about a quieter room or private sessions.','Guided movement':'Make time for coached movement at your preferred pace.','Thai traditions':'Ask about practitioner-led Thai traditions.','Flexible scheduling':'Keep some days free of fixed appointments.','Accessibility planning':'Confirm step-free access, transport and room details in advance.','Travelling with someone':'Discuss shared and separate activities for each guest.','Screen-free time':'Choose manageable device-free blocks and activities everyone can enjoy.'};
 return {service,place:locations[place],rhythm:rhythm[s.duration],budget:budget[s.budget],notes:[...(s.goal==='family-wellness'?['Build the stay around age-appropriate play, family check-ins and short screen-free blocks. Leave room for rest and flexible meal times.']:[]),...prefs.map(p=>preferenceNotes[p])]};
}
const tr=value=>language==='en'?value:translate(value);
const journeyHeading=r=>language==='th'?tr(r.service[1])+' ที่'+tr(r.place[0]):tr(r.service[1])+(language==='fr'?' à ':' in ')+tr(r.place[0]);
function result(){
 const r=recommend(state);
 const list=r.notes.length?`<ul>${r.notes.map(n=>'<li>'+n+'</li>').join('')}</ul>`:'';
 return flow('Your Journey Direction','An illustrative, nonclinical starting point for a concierge conversation.',`<h3>${journeyHeading(r)}</h3><p>${tr(r.place[1])} ${tr(r.rhythm)}</p><p>${r.budget}</p>${list}<p class="fine">Planning budgets are indicative. Your concierge can clarify availability and costs.</p><div class="actions">${button('concierge/'+r.service[0],'Continue to Private Concierge')}<button class="button outline" type="button" id="download-journey">Download Journey Brief</button><button class="button outline" type="button" id="back">Edit Answers</button></div>`);
}
function concierge(topic){
 const options=services.map(([id,title])=>[id,title]).concat(travelSupport.map(([id,title])=>[id,title]),plans.map(([id,title])=>[id,title]),[['membership','Membership'],['general','General consultation']]);
 return flow('Private Concierge','Tell us what you would like help arranging.',`<form id="concierge-form"><p class="fine">This prototype prepares a consultation request you can download. It does not send it to a concierge.</p><label class="field">Name<input name="name" required autocomplete="name"></label><label class="field">Email<input name="email" type="email" required autocomplete="email" value="${escapeHtml(state.email)}"></label><label class="field">I’m interested in<select name="topic" required>${options.map(([id,title])=>`<option value="${escapeHtml(title)}" ${id===(topic||'general')?'selected':''}>${title}</option>`).join('')}</select></label><label class="field">Preferred travel window (optional)<input name="window" placeholder="For example, February or March"></label><label class="field">What would make this stay work for you? (optional)<textarea name="message" rows="4" maxlength="1500" placeholder="${topic==='family-wellness'?'Share age ranges, favourite activities and any screen-free goals. Please omit names and medical details for children.':'Share travel preferences and practical needs. Please leave out medical information.'}"></textarea></label><button class="button" type="submit">Prepare Consultation Request</button></form>`);
}
function download(filename, content){
 const url=URL.createObjectURL(new Blob([content],{type:'text/plain;charset=utf-8'}));
 const a=document.createElement('a');
 a.href=url;
 a.download=filename;
 a.click();
 setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function journeyBrief(includeEmail=true){
 const r=recommend(state);
 const answers=questions.map(([key,label,options])=>{
  const values=Array.isArray(state[key])?state[key]:[state[key]];
  return tr(label)+' '+(values.map(value=>tr(options.find(([id])=>id===value)?.[1])).filter(Boolean).join(', ')||tr('No preference selected'));
 });
 return [tr('AZALITA | Journey Brief'),journeyHeading(r),tr(r.place[1]),tr(r.rhythm),tr(r.budget),...r.notes.map(tr),'',...answers,includeEmail&&state.email?tr('Email')+': '+state.email:''].join('\n');
}
function showDialog(html){
 flowContent.innerHTML=html;
 localize(flowContent);
 if(!dialog.open){
  opener=document.activeElement;
  dialog.showModal();
 }
 dialog.scrollTop=0;
 flowContent.querySelector('#flow-title').focus({preventScroll:true});
}
dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>{
 if(/^#(?:journey|concierge)(?:\/|$)/.test(location.hash)){
  history.replaceState(null,'',pageHash);
  document.title='AZALITA';
 }
 if(opener?.isConnected) opener.focus({preventScroll:true});
});
function showFlow(html){
 main.innerHTML=html;
 localize(main);
 main.focus({preventScroll:true});
 window.scrollTo(0,0);
}
function saveStep(){
 const form=document.querySelector('#journey-form');
 const data=new FormData(form);
 const key=questions[step]?.[0]??'email';
 state[key]=key==='preferences'?data.getAll(key):data.get(key);
}
function render(){
 const [page,arg]=location.hash.slice(1).split('/');
 if(page==='main') return;
 const service=services.find(item=>item[0]===arg);
 nav.classList.remove('open');
 menu.setAttribute('aria-expanded','false');
 const title=page==='service'&&service?service[1]:{journey:'Design My Journey',concierge:'Private Concierge',partners:'Partner Collection',pricing:'Pricing'}[page];
 document.title=title?tr(title)+' | AZALITA':'AZALITA';
 if(page==='journey'||page==='concierge'){
  if(!main.firstElementChild) showHome();
 }else{
  pageHash=location.hash||'#home';
  if(dialog.open) dialog.close();
 }
 if(page==='journey'){
  if(service&&preferredTopic!==arg){state.goal=arg;step=0;preferredTopic=arg;}
  if(!arg) preferredTopic='';
  showDialog(journey());
 }else if(page==='concierge') showDialog(concierge(arg));
 else if(page==='service'&&service) showFlow(detail(service));
 else if(page==='partners') showFlow(partners());
 else{
  showHome();
  const anchor=['experiences','destinations','membership','story','travel-support','pricing'].includes(page)?document.getElementById(page):null;
  if(anchor){anchor.tabIndex=-1;anchor.focus({preventScroll:true});anchor.scrollIntoView();}
  else{main.focus({preventScroll:true});window.scrollTo(0,0);}
 }
}
menu.addEventListener('click',()=>{
 const open=nav.classList.toggle('open');
 menu.setAttribute('aria-expanded',String(open));
});
dialog.addEventListener('submit',event=>{
 event.preventDefault();
 if(event.target.id==='journey-form'){
  saveStep();
  step++;
  showDialog(journey());
 }
 if(event.target.id==='concierge-form'){
  const data=new FormData(event.target);
  const fields=[['Name','name'],['Email','email'],['Interest','topic'],['Travel window','window'],['Notes','message']];
  const includeBrief=step===6&&services.find(item=>item[0]===state.goal)?.[1]===data.get('topic');
  const summary=tr('AZALITA | Consultation Request')+'\n'+fields.map(([label,key])=>tr(label)+': '+(key==='topic'?tr(data.get(key)):data.get(key)||'—')).join('\n')+(includeBrief?'\n\n'+journeyBrief(false):'');
  showDialog(flow('Your Request Is Ready','Download a copy of your consultation request.',`<dl>${fields.map(([label,key])=>`<dt>${label}</dt><dd data-user-text>${escapeHtml(key==='topic'?tr(data.get(key)):data.get(key)||'—')}</dd>`).join('')}</dl>${includeBrief?'<p>Your journey brief is included in the download.</p>':''}<p class="fine">This prototype has not sent your request.</p><div class="actions"><button class="button" id="download-request" type="button">Download Consultation Request</button>${button('home','Return to AZALITA','outline')}</div>`));
  document.querySelector('#download-request').onclick=()=>download('azalita-consultation-request.txt',summary);
 }
});
dialog.addEventListener('click',event=>{
 if(event.target.id==='back'){if(step<6)saveStep();step--;showDialog(journey());}
 if(event.target.id==='download-journey')download('azalita-journey-brief.txt',journeyBrief());
});
const languagePicker=document.querySelector('#language');
let language=new URLSearchParams(location.search).get('lang');
if(!['en','fr','th'].includes(language)) language='en';
const translate=(value)=>value ? (translations.get(value)?.[language==='fr'?0:1] || value) : value;
function localize(root){
 if(language==='en') return;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{
  acceptNode:node=>node.parentElement.closest('script,style,#language,[data-user-text]') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
 });
 while(walker.nextNode()){
  const node=walker.currentNode;
  const source=node.nodeValue.trim();
  if(source) node.nodeValue=node.nodeValue.replace(source,translate(source));
 }
 for(const el of root.querySelectorAll('[alt],[placeholder],[aria-label]')){
  for(const attr of ['alt','placeholder','aria-label']){
   if(el.hasAttribute(attr)) el.setAttribute(attr,translate(el.getAttribute(attr)));
  }
 }
}
function showHome(){
 main.innerHTML=home();
 localize(main);
}
const chrome=[document.querySelector('.header'),document.querySelector('footer'),document.querySelector('.skip'),dialog.querySelector('.dialog-close')];
const chromeText=chrome.map(el=>el.innerHTML);
const closeLabel=chrome[3].getAttribute('aria-label');
const chromeLabels=[...document.querySelectorAll('.header [aria-label]')].map(el=>[el,el.getAttribute('aria-label')]);
function updateChrome(){
 document.documentElement.lang=language;
 for(let i=0;i<chrome.length;i++){
  const root=chrome[i];
  const copy=document.createElement('div');
  copy.innerHTML=chromeText[i];
  const original=document.createTreeWalker(copy,NodeFilter.SHOW_TEXT);
  const current=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  while(original.nextNode()&&current.nextNode()) current.currentNode.nodeValue=original.currentNode.nodeValue;
  localize(root);
 }
 chrome[3].setAttribute('aria-label',tr(closeLabel));
 for(const [el,label] of chromeLabels) el.setAttribute('aria-label',tr(label));
 languagePicker.value=language;
}
languagePicker.addEventListener('change',()=>{
 language=languagePicker.value;
 const url=new URL(location.href);
 if(language==='en') url.searchParams.delete('lang'); else url.searchParams.set('lang',language);
 history.replaceState(null,'',url);
 updateChrome();
 if(dialog.open){
  const [base,arg]=pageHash.slice(1).split('/');
  const service=services.find(item=>item[0]===arg);
  if(base==='service'&&service){ main.innerHTML=detail(service); localize(main); }
  else if(base==='partners'){ main.innerHTML=partners(); localize(main); }
  else showHome();
 }
 render();
});
window.addEventListener('hashchange',render);
updateChrome();
render();
