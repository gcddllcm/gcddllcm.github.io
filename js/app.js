import {APP_VERSION} from '../config.js?v=3.9.0';
import {$,msg,track,loadAnalytics} from './util.js?v=3.9.0';
import * as resizer from './resizer.js?v=3.9.0';
import * as creator from './creator.js?v=3.9.0';
import * as pagelock from './pagelock.js?v=3.9.0';
import * as topdf from './topdf.js?v=3.9.0';
import * as pdfToJpg from './pdf-to-jpg.js?v=3.9.0';
import * as pdfQrDetector from './pdf-qr-detector.js?v=3.9.0';
import * as jpgMaker from './jpg-maker.js?v=3.9.0';
import * as learncraft from './learncraft.js?v=3.9.0';
import * as golive from './golive.js?v=3.9.0';
import * as timestampMaker from './timestamp-maker.js?v=3.9.0';
import {initNavShrink} from './navshrink.js?v=3.9.0';
import {isMobileOrTabletDevice,isPhoneDevice} from './device-support.js?v=3.9.0';
import {strings,t} from './i18n.js?v=3.9.0';
import {ASSETS} from './assets.js?v=3.9.0';
import './animated-select.js?v=3.9.0';
import {initTheme} from './theme.js?v=3.9.0';

document.querySelector('[data-page="tools"]').textContent=t('nav.tools');
document.querySelector('[data-page="updates"]').textContent=t('nav.updates');
document.querySelector('[data-page="about"]').textContent=t('nav.about');
document.querySelector('.tabs').setAttribute('aria-label',t('nav.main'));
initTheme();

const TOOLS=[
  ['creator',t('tool.creator.short'),t('tool.creator'),t('library.categoryNotebook'),`<svg aria-hidden="true" focusable="false" viewBox="0 0 80 90" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M13 7h35l17 17v54H13V7Z" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/><path d="M48 8v17h16" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/><rect x="22" y="31" width="34" height="24" rx="3" stroke="currentColor" stroke-width="3.5"/><circle cx="46" cy="38" r="3.5" fill="var(--ic-teal)"/><path d="m25 51 9-9 7 7 5-5 7 7" stroke="var(--ic-teal)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M39 62v16m-7-7 7 7 7-7" stroke="var(--ic-teal)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,t('tool.creator.desc'),creator],
  ['topdf',t('tool.topdf.short'),t('tool.topdf'),t('library.categoryNotebook'),`<svg aria-hidden="true" focusable="false" viewBox="0 0 80 90" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 7h35l17 17v54H12V7Z" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/><path d="M47 8v17h16M22 36h22M22 45h18M22 54h13" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="52" cy="62" r="16" fill="var(--ic-chip)" stroke="var(--ic-coral)" stroke-width="4"/><path d="M48 70V54h6a5 5 0 0 1 0 10h-6" stroke="var(--ic-coral)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,t('tool.topdf.desc'),topdf],
  ['pdf-to-jpg',t('tool.pdfToJpg.short'),t('tool.pdfToJpg'),t('library.categoryPdf'),`<svg aria-hidden="true" focusable="false" viewBox="0 0 80 90" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 7h35l17 17v54H12V7Z" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/><path d="M47 8v17h16M22 37h30M22 47h20" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><rect x="29" y="53" width="34" height="23" rx="3" fill="var(--ic-chip)" stroke="var(--ic-teal)" stroke-width="3.5"/><circle cx="52" cy="60" r="3" fill="var(--ic-teal)"/><path d="m32 71 8-8 7 6 5-4 8 6" stroke="var(--ic-teal)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,t('tool.pdfToJpg.desc'),pdfToJpg],
  ['pdf-qr-detector',t('tool.pdfQrDetector.short'),t('tool.pdfQrDetector'),t('library.categoryPdf'),`<svg aria-hidden="true" focusable="false" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"><path d="M4 11V6a2 2 0 0 1 2-2h5M21 4h5a2 2 0 0 1 2 2v5M28 21v5a2 2 0 0 1-2 2h-5M11 28H6a2 2 0 0 1-2-2v-5"/><rect x="10" y="10" width="4.5" height="4.5" rx=".8"/><rect x="17.5" y="10" width="4.5" height="4.5" rx=".8"/><rect x="10" y="17.5" width="4.5" height="4.5" rx=".8"/><path d="M18 18h4v4h-4z"/></svg>`,t('tool.pdfQrDetector.desc'),pdfQrDetector],
  ['jpg-maker',t('tool.jpgMaker.short'),t('tool.jpgMaker'),t('library.categoryNotebook'),`<svg aria-hidden="true" focusable="false" viewBox="0 0 80 90" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 7h35l17 17v54H12V7Z" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/><path d="M47 8v17h16" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/><rect x="21" y="34" width="38" height="28" rx="4" stroke="currentColor" stroke-width="3.5"/><circle cx="49" cy="42" r="4" fill="var(--ic-teal)"/><path d="m24 57 10-10 8 8 6-6 8 8" stroke="var(--ic-teal)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M50 68h14" stroke="var(--ic-coral)" stroke-width="4" stroke-linecap="round"/></svg>`,t('tool.jpgMaker.desc'),jpgMaker],
  ['pagelock',t('tool.pagelock.short'),t('tool.pagelock'),t('library.categoryArchive'),`<svg aria-hidden="true" focusable="false" viewBox="0 0 80 90" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 7h35l17 17v54H12V7Z" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/><path d="M47 8v17h16M22 37h22M22 47h18" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="39" y="52" width="25" height="20" rx="4" fill="var(--ic-chip)" stroke="var(--ic-teal)" stroke-width="3.5"/><path d="M45 52v-5a6.5 6.5 0 0 1 13 0v5" stroke="var(--ic-teal)" stroke-width="3.5" stroke-linecap="round"/><circle cx="51.5" cy="61" r="2.5" fill="var(--ic-teal)"/><path d="M51.5 63v3" stroke="var(--ic-teal)" stroke-width="2.5" stroke-linecap="round"/></svg>`,t('tool.pagelock.desc'),pagelock],
  ['resizer',t('tool.resizer.short'),t('tool.resizer'),t('library.categoryImages'),`<svg aria-hidden="true" focusable="false" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M28 10H12v16m40-16h16v16M12 54v16h16m40-16v16H52" stroke="var(--ic-teal)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><rect x="23" y="24" width="34" height="32" rx="3" stroke="currentColor" stroke-width="3.5"/><circle cx="47" cy="33" r="3.5" fill="var(--ic-teal)"/><path d="m27 51 9-10 7 7 5-5 6 8" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,t('tool.resizer.desc'),resizer],
  ['learncraft',t('tool.learncraft.short'),t('tool.learncraft'),t('library.categoryLearnCraft'),`<svg aria-hidden="true" focusable="false" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="9" y="17" width="62" height="50" rx="5" stroke="currentColor" stroke-width="4"/><path d="M9 29h62M19 17v-5h20v5" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="24" cy="40" r="3.5" fill="var(--ic-teal)"/><path d="M24 44v14h11M24 51h11" stroke="var(--ic-teal)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M42 51h20M42 58h14" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/></svg>`,t('tool.learncraft.desc'),learncraft],
  ['golive',t('tool.golive.short'),t('tool.golive'),t('library.categoryLearnCraft'),`<svg aria-hidden="true" focusable="false" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="40" cy="40" r="28" stroke="currentColor" stroke-width="4"/><path d="M33 27v26l22-13-22-13Z" fill="var(--ic-teal)" stroke="var(--ic-teal)" stroke-width="3" stroke-linejoin="round"/></svg>`,t('tool.golive.desc'),golive],
  ['timestamp-maker',t('tool.timestampMaker.short'),t('tool.timestampMaker'),t('library.categoryLearnCraft'),`<svg aria-hidden="true" focusable="false" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="11" y="13" width="58" height="54" rx="6" stroke="currentColor" stroke-width="4"/><path d="M11 29h58M27 29v38m27-38v38" stroke="currentColor" stroke-width="3.5"/><path d="m35 45 4 4 8-9" stroke="var(--ic-teal)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,t('tool.timestampMaker.desc'),timestampMaker],
];
let hasChosenTool=false;
const landing=$('landing-page');
landing.innerHTML=`<section class="landing-content"><div class="landing-intro"><h1 id="landing-title">${t('landing.title')}</h1><p>${t('landing.sub')}</p></div><div class="landing-tools"></div></section>`;
const landingTools=landing.querySelector('.landing-tools');
const landingCategories=[
  {label:t('library.categoryNotebook'),className:'notebook',keys:['creator','topdf','jpg-maker']},
  {label:t('library.categoryLearnCraft'),className:'learncraft',keys:['learncraft','golive','timestamp-maker']},
  {label:t('landing.categoryMoreTools'),className:'more',keys:['resizer','pdf-to-jpg','pdf-qr-detector']},
];
let landingCardIndex=0;
for(const category of landingCategories){
  const group=document.createElement('section');group.className=`landing-tool-group landing-tool-group-${category.className}`;
  const heading=document.createElement('h2');heading.className='landing-tool-group-title';heading.textContent=category.label;
  const cards=document.createElement('div');cards.className='landing-tool-list';
  group.append(heading,cards);
  for(const [key,shortLabel,label,toolCategory,icon,description] of category.keys.map(key=>TOOLS.find(item=>item[0]===key)).filter(Boolean)){
    const showCategory=category.className==='more';
    const displayCategory=key==='pdf-to-jpg'||key==='pdf-qr-detector'?'I PHILO PDF':toolCategory;
    const cardWrap=document.createElement('div');cardWrap.className='landing-tool-wrap';
    const card=document.createElement('button');card.type='button';card.className='landing-tool';card.dataset.tool=key;card.setAttribute('aria-label',`${showCategory?`${displayCategory}. `:''}${shortLabel}. ${description}`);
    const cardIndex=landingCardIndex++;
    card.style.setProperty('--landing-delay',`${40+cardIndex*40}ms`);
    const categoryLabel=displayCategory;
    card.innerHTML=`<span class="landing-tool-icon${key==='pdf-qr-detector'?' landing-tool-icon-qr':''}" aria-hidden="true">${icon}</span><span class="landing-tool-copy">${showCategory?`<span class="landing-tool-category">${categoryLabel}</span>`:''}<strong>${shortLabel}</strong><span>${description}</span></span><span class="landing-tool-action"><span class="landing-tool-arrow" aria-hidden="true">→</span></span>`;
    card.onclick=()=>{hasChosenTool=true;selectTool(key);showPage('tools')};
    cardWrap.append(card);
    cards.append(cardWrap);
  }
  landingTools.append(group);
}
if(matchMedia('(hover: hover) and (pointer: fine)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  for(const card of landing.querySelectorAll('.landing-tool')){
    card.addEventListener('pointermove',e=>{
      const bounds=card.getBoundingClientRect(),x=(e.clientX-bounds.left)/bounds.width,y=(e.clientY-bounds.top)/bounds.height;
      card.style.setProperty('--tilt-x',`${(x-.5)*8}deg`);
      card.style.setProperty('--tilt-y',`${(.5-y)*8}deg`);
      card.style.setProperty('--pointer-x',`${x*100}%`);
      card.style.setProperty('--pointer-y',`${y*100}%`);
    });
    card.addEventListener('pointerleave',()=>{
      card.style.removeProperty('--tilt-x');card.style.removeProperty('--tilt-y');
      card.style.removeProperty('--pointer-x');card.style.removeProperty('--pointer-y');
    });
  }
}
const main=$('tools'),pageScroller=$('main'),pageScrollPositions=new Map(),navList=$('tool-nav-list'),navActions=$('tool-nav-actions');
const phoneToolCurrent=$('phone-tool-current');
const searchDialog=$('tool-search-dialog'),searchInput=$('tool-search-input'),searchResults=$('tool-search-results');
searchInput.placeholder=t('toolPicker.searchPlaceholder');
$('tool-search-title').textContent=t('toolPicker.search');
$('tool-search-hint-nav').textContent=t('toolPicker.hintNavigate');
$('tool-search-hint-select').textContent=t('toolPicker.hintSelect');
$('tool-search-hint-close').textContent=t('toolPicker.hintClose');
const nextToolButton=document.createElement('button');nextToolButton.type='button';nextToolButton.className='tool-next-shortcut';
nextToolButton.setAttribute('aria-label',t('toolPicker.nextTool'));
nextToolButton.setAttribute('aria-keyshortcuts','Space');
nextToolButton.classList.add('page-shortcut-key');
nextToolButton.textContent='SPACE';
const searchButton=document.createElement('button');searchButton.type='button';searchButton.className='tool-search-open';
searchButton.setAttribute('aria-haspopup','dialog');searchButton.setAttribute('aria-label',t('toolPicker.searchLabel'));
searchButton.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></svg><span>${t('toolPicker.search')}</span><kbd>Ctrl+K</kbd>`;
const guideButton=document.createElement('button');guideButton.type='button';guideButton.className='tool-guide-open';
guideButton.id='tool-guide-open';
guideButton.setAttribute('aria-keyshortcuts','G');
guideButton.title=t('guide.openShortcut');
guideButton.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.7 9a2.35 2.35 0 1 1 4.1 1.55c-1.1 1.08-1.8 1.35-1.8 2.7M12 16.8v.1"/></svg><span>${t('guide.title')}</span><kbd>G</kbd>`;
const howToButton=document.createElement('button');howToButton.type='button';howToButton.className='tool-how-to-use';
howToButton.setAttribute('aria-label',t('toolPicker.howToUse'));
howToButton.setAttribute('aria-keyshortcuts','Y');
howToButton.innerHTML=`<svg viewBox="0 0 24 18" aria-hidden="true"><rect x="1" y="1" width="22" height="16" rx="5" fill="#ff0033"/><path d="m10 5 6 4-6 4z" fill="#fff"/></svg><span>${t('toolPicker.howToUse')}</span><kbd>Y</kbd>`;
const installExtensionButton=document.createElement('button');installExtensionButton.type='button';installExtensionButton.className='tool-how-to-use tool-extension-action';
installExtensionButton.setAttribute('aria-label',t('toolPicker.installExtension'));
installExtensionButton.setAttribute('aria-keyshortcuts','Y');
installExtensionButton.innerHTML=`<svg viewBox="0 0 24 18" aria-hidden="true"><rect x="1" y="1" width="22" height="16" rx="5" fill="#ff0033"/><path d="m10 5 6 4-6 4z" fill="#fff"/></svg><span>${t('toolPicker.installExtension')}</span><kbd>Y</kbd>`;
const updateExtensionButton=document.createElement('button');updateExtensionButton.type='button';updateExtensionButton.className='tool-how-to-use tool-extension-action';
updateExtensionButton.setAttribute('aria-label',t('toolPicker.updateExtension'));
updateExtensionButton.setAttribute('aria-keyshortcuts','Y');
updateExtensionButton.innerHTML=`<svg viewBox="0 0 24 18" aria-hidden="true"><rect x="1" y="1" width="22" height="16" rx="5" fill="#ff0033"/><path d="m10 5 6 4-6 4z" fill="#fff"/></svg><span>${t('toolPicker.updateExtension')}</span><kbd>Y</kbd>`;
navActions.append(searchButton,guideButton,howToButton,installExtensionButton,updateExtensionButton);
const attentionItems=[
  {button:howToButton,dismissed:new Set(),visible:()=>views[TOOLS[activeIndex]?.[0]]?.dataset.extensionUpToDate==='true'},
  {button:installExtensionButton,dismissed:new Set(),visible:()=>views[TOOLS[activeIndex]?.[0]]?.dataset.extensionState==='missing'},
  {button:updateExtensionButton,dismissed:new Set(),visible:()=>views[TOOLS[activeIndex]?.[0]]?.dataset.extensionState==='outdated'},
];
function resetAttention(item){
  clearTimeout(item.timer);
  item.button.classList.remove('is-idle');
  const tool=TOOLS[activeIndex]?.[0];
  if(item.dismissed.has(tool)||item.button.hidden)return;
  item.timer=setTimeout(()=>{if(!item.dismissed.has(tool)&&TOOLS[activeIndex]?.[0]===tool&&!item.button.hidden)item.button.classList.add('is-idle')},3000);
}
function dismissAttention(item,tool=TOOLS[activeIndex]?.[0]){
  item.dismissed.add(tool);clearTimeout(item.timer);item.button.classList.remove('is-idle');
}
howToButton.addEventListener('click',()=>{
  dismissAttention(attentionItems[0]);
  const activeTool=TOOLS[activeIndex]?.[0];
  const howToUrl=activeTool==='learncraft'?'https://youtu.be/_0tsDrqPALg':activeTool==='golive'?'https://youtu.be/wO8VaQBCo4U':activeTool==='timestamp-maker'?'https://youtu.be/6dOhwv1GJ8c':null;
  if(howToUrl)window.open(howToUrl,'_blank','noopener,noreferrer');
});
installExtensionButton.addEventListener('click',()=>{
  dismissAttention(attentionItems[1]);
  window.open('https://youtu.be/gf6kIhidBVo','_blank','noopener,noreferrer');
});
updateExtensionButton.addEventListener('click',()=>{
  dismissAttention(attentionItems[2]);
  window.open('https://youtu.be/8F8IkAqI7QM','_blank','noopener,noreferrer');
});
document.addEventListener('click',()=>{
  for(const item of attentionItems)if(item.button.classList.contains('is-idle'))dismissAttention(item);
},true);
const noteHowToPointerActivity=()=>{for(const item of attentionItems)if(!item.button.classList.contains('is-idle'))resetAttention(item)};
document.addEventListener('pointerdown',noteHowToPointerActivity,{passive:true,capture:true});
document.addEventListener('touchstart',noteHowToPointerActivity,{passive:true,capture:true});
for(const type of ['keydown','wheel','scroll']){
  document.addEventListener(type,()=>{for(const item of attentionItems)if(!item.dismissed.has(TOOLS[activeIndex]?.[0])&&!item.button.hidden)resetAttention(item)},{passive:true,capture:true});
}
const scrollbarTimers=new WeakMap();
document.addEventListener('scroll',event=>{
  const scroller=event.target===document?document.scrollingElement:event.target;
  if(!(scroller instanceof HTMLElement))return;
  if(!scroller.classList.contains('scrollbar-active'))scroller.classList.add('scrollbar-active');   // adding it again would still wake the DOM observers
  clearTimeout(scrollbarTimers.get(scroller));
  scrollbarTimers.set(scroller,setTimeout(()=>{
    scroller.classList.remove('scrollbar-active');
    scrollbarTimers.delete(scroller);
  },750));
},{passive:true,capture:true});
const views={};
const isMobileOrTablet=isMobileOrTabletDevice(navigator);
const isPhone=isPhoneDevice(navigator);
if(isPhone){$('tools-page').classList.add('phone-tool-device');$('tool-picker-row').inert=true;}
const desktopOnlyTools=new Set(['learncraft','golive','timestamp-maker']);
for(const [key,shortLabel,label,category,icon,description,mod] of TOOLS){
  const v=document.createElement('section');v.className='view';v.dataset.tool=key;main.append(v);views[key]=v;
  v.addEventListener('extensionstatechange',updateNavSelection);
  if(isMobileOrTablet&&desktopOnlyTools.has(key)){
    v.innerHTML=`<section class="device-notice" aria-labelledby="device-notice-title"><img class="device-notice-mascot" src="${ASSETS.deviceNoticeMascot}" alt=""><div class="device-notice-copy"><p class="device-notice-eyebrow">${t('device.desktopOnlyEyebrow')}</p><h1 id="device-notice-title">${t('device.desktopOnlyTitle')}</h1><p>${t('device.desktopOnlyDescription')}</p><p class="device-notice-note">${t('device.desktopOnlyOtherTools')}</p><button class="device-notice-back" type="button">${t('device.desktopOnlyBack')}</button></div></section>`;
    v.querySelector('.device-notice-back').onclick=()=>{hasChosenTool=false;showPage('tools')};
  }else if(mod) mod.mount(v); else v.innerHTML=`<div class="center"><h2>${label}</h2><div class="sub">${t('app.transition')}</div></div>`;
}
let activeIndex=-1;
nextToolButton.onclick=selectNextTool;
const categories=[
  {label:t('library.categoryNotebook'),tools:TOOLS.filter(item=>item[3]===t('library.categoryNotebook'))},
  {label:t('library.categoryLearnCraft'),tools:TOOLS.filter(item=>item[3]===t('library.categoryLearnCraft'))},
  {label:t('library.categoryImages'),tools:TOOLS.filter(item=>item[3]===t('library.categoryImages'))},
  {label:t('library.categoryPdf'),tools:TOOLS.filter(item=>item[3]===t('library.categoryPdf'))},
  {label:t('library.categoryArchive'),tools:TOOLS.filter(item=>item[3]===t('library.categoryArchive')),collapsed:true},
];
function setPhoneToolPickerOpen(open,{restoreFocus=false}={}){
  if(!isPhone)return;
  const nav=$('tool-nav'),pickerRow=$('tool-picker-row'),wasOpen=phoneToolCurrent.getAttribute('aria-expanded')==='true';
  if(open===wasOpen){if(restoreFocus)phoneToolCurrent.focus({preventScroll:true});return}
  clearTimeout(phonePickerCloseTimer);
  nav.classList.remove('phone-tool-picker-closing');
  nav.classList.toggle('phone-tool-picker-expanded',open);
  pickerRow.inert=!open;
  phoneToolCurrent.setAttribute('aria-expanded',String(open));
  if(open){
    navList.querySelectorAll('.tool-nav-item').forEach((item,index)=>item.style.setProperty('--option-delay',`${Math.min(index*14,210)}ms`));
  }else if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
    nav.classList.add('phone-tool-picker-closing');
    phonePickerCloseTimer=setTimeout(()=>nav.classList.remove('phone-tool-picker-closing'),200);
  }
  if(restoreFocus)phoneToolCurrent.focus({preventScroll:true});
}
let phonePickerCloseTimer=0;
phoneToolCurrent.addEventListener('click',()=>setPhoneToolPickerOpen(phoneToolCurrent.getAttribute('aria-expanded')!=='true'));
document.addEventListener('keydown',event=>{
  if(isPhone&&event.key==='Escape'&&phoneToolCurrent.getAttribute('aria-expanded')==='true'){
    event.preventDefault();setPhoneToolPickerOpen(false,{restoreFocus:true});
  }
});
document.addEventListener('pointerdown',event=>{
  if(isPhone&&phoneToolCurrent.getAttribute('aria-expanded')==='true'&&!$('tool-nav').contains(event.target))setPhoneToolPickerOpen(false);
},{capture:true});
function updateNavSelection(){
  const active=TOOLS[activeIndex]?.[0];
  for(const button of navList.querySelectorAll('.tool-nav-item')){
    const selected=button.dataset.tool===active;button.classList.toggle('active',selected);
    if(selected)button.setAttribute('aria-current','true');else button.removeAttribute('aria-current');
  }
  const currentToolButton=navList.querySelector('.tool-nav-item.active');
  phoneToolCurrent.querySelector('.phone-tool-current-icon').innerHTML=currentToolButton?.querySelector('.tool-nav-icon')?.innerHTML||'';
  phoneToolCurrent.querySelector('.phone-tool-current-name').textContent=TOOLS[activeIndex]?.[1]||t('toolPicker.search');
  guideButton.disabled=!views[active]?.querySelector('.tool-guide');
  for(const item of attentionItems){
    item.button.hidden=!['learncraft','golive','timestamp-maker'].includes(active)||!item.visible();
    if(item.button.hidden){clearTimeout(item.timer);item.button.classList.remove('is-idle')}
    else resetAttention(item);
  }
}
function toolButton(item,{searchResult=false}={}){
  const [key,shortLabel,, ,icon,description]=item;
  const button=document.createElement('button');button.type='button';button.className='tool-nav-item';button.dataset.tool=key;
  if(searchResult)button.setAttribute('role','option');
  button.setAttribute('aria-label',`${shortLabel}. ${description}`);
  button.innerHTML=`<span class="tool-nav-icon" aria-hidden="true">${icon}</span><span class="tool-nav-copy"><span class="tool-nav-title-row"><span class="tool-nav-name">${shortLabel}</span></span><span class="tool-nav-desc">${description}</span></span>`;
  button.onclick=()=>{hasChosenTool=true;selectTool(key);showPage('tools');if(isPhone)setPhoneToolPickerOpen(false,{restoreFocus:true})};return button;
}
for(const [index,category] of categories.entries()){
  const group=document.createElement('section');group.className='tool-nav-group';
  if(category.collapsed&&!isPhone)group.classList.add('collapsed');
  const headingRow=document.createElement('div');headingRow.className='tool-nav-category-row';
  const heading=document.createElement('button');heading.type='button';heading.className='tool-nav-category';heading.id=`tool-nav-group-${index}`;heading.textContent=category.label;heading.setAttribute('aria-expanded',String(!category.collapsed||isPhone));heading.addEventListener('click',()=>{
    const collapsed=group.classList.toggle('collapsed');
    heading.setAttribute('aria-expanded',String(!collapsed));
    body.inert=collapsed;
  });
  headingRow.append(heading);
  if(index===0)headingRow.append(nextToolButton);
  group.setAttribute('aria-labelledby',heading.id);
  group.append(headingRow);
  const body=document.createElement('div');body.className='tool-nav-group-body';body.inert=Boolean(category.collapsed&&!isPhone);
  const items=document.createElement('div');items.className='tool-nav-group-items';
  for(const item of category.tools)items.append(toolButton(item));
  body.append(items);
  group.append(body);
  navList.append(group);
}
function selectNextTool(){
  const order=[...navList.querySelectorAll('.tool-nav-item')].map(button=>button.dataset.tool);
  if(!order.length)return;
  const current=TOOLS[activeIndex]?.[0],index=order.indexOf(current);
  selectTool(order[(index+1+order.length)%order.length]);
}
function closeToolSearch(){if(searchDialog.open)searchDialog.close();searchInput.value='';searchResults.replaceChildren()}
let searchReturnFocus=null;
function openToolSearch(){
  searchReturnFocus=document.activeElement;
  renderSearchResults('');if(!searchDialog.open)searchDialog.showModal();searchInput.focus();searchInput.select();
}
function renderSearchResults(query){
  const normalized=query.trim().toLocaleLowerCase();searchResults.replaceChildren();let count=0;
  for(const category of categories){
    const matches=category.tools.filter(([key,shortLabel,label,group,,description])=>!normalized||`${key} ${shortLabel} ${label} ${group} ${description}`.toLocaleLowerCase().includes(normalized));
    if(!matches.length)continue;
    const section=document.createElement('section');section.className='tool-search-group';
    const heading=document.createElement('h3');heading.textContent=category.label;section.append(heading);
    for(const item of matches){const option=toolButton(item,{searchResult:true});option.classList.add('tool-search-option');section.append(option);count++}
    searchResults.append(section);
  }
  if(!count){const empty=document.createElement('p');empty.className='tool-search-empty';empty.textContent=t('toolPicker.noResults');searchResults.append(empty)}
}
searchButton.onclick=openToolSearch;searchInput.addEventListener('input',()=>renderSearchResults(searchInput.value));
searchDialog.addEventListener('keydown',event=>{
  if(event.key==='Enter'&&event.target===searchInput){const first=searchResults.querySelector('.tool-search-option');if(first){event.preventDefault();first.click()}return}
  if(!['ArrowDown','ArrowUp'].includes(event.key))return;
  const options=[...searchResults.querySelectorAll('.tool-search-option')];if(!options.length)return;
  event.preventDefault();const index=options.indexOf(document.activeElement);
  if(event.key==='ArrowDown')options[index<0?0:(index+1)%options.length].focus();
  else if(index<=0)searchInput.focus();else options[index-1].focus();
});
searchDialog.querySelector('.tool-search-close').onclick=()=>searchDialog.close();
searchDialog.addEventListener('click',event=>{if(event.target===searchDialog)searchDialog.close()});
searchDialog.addEventListener('close',()=>{
  searchInput.value='';searchResults.replaceChildren();
  const focusTarget=searchReturnFocus?.isConnected&&searchReturnFocus.getClientRects().length?searchReturnFocus:document.getElementById('tools-page').classList.contains('on')?searchButton:null;
  searchReturnFocus=null;focusTarget?.focus();
});
guideButton.onclick=()=>{
  main.querySelector('.view.on .tool-guide')?.openGuide?.();
  if(isPhone)setPhoneToolPickerOpen(false);
};
let toolTransition=0;
function selectTool(key,{log=true}={}){
  const next=views[key],current=main.querySelector('.view.on'),index=TOOLS.findIndex(item=>item[0]===key);
  if(!next||index<0)return;
  closeToolSearch();
  for(const view of main.querySelectorAll('.view'))view.querySelector('.tool-guide')?.closeGuide?.();
  activeIndex=index;updateNavSelection();
  next.scrollTop=0;
  pageScroller.scrollTop=0;
  const token=++toolTransition;
  if(current!==next){
    if(matchMedia('(prefers-reduced-motion: reduce)').matches||!current){if(current)current.classList.remove('on','leaving','entering');next.classList.add('on');next.classList.remove('leaving','entering')}
    else{current.classList.remove('entering');current.classList.add('leaving');setTimeout(()=>{if(token!==toolTransition)return;current.classList.remove('on','leaving');next.classList.add('on','entering');setTimeout(()=>{if(token===toolTransition)next.classList.remove('entering')},260)},145)}
  }else current.classList.remove('leaving');
  if(log)track('open/'+key,'Open '+TOOLS[index][1]);
  if(key==='topdf')topdf.prepare();
  if(key==='learncraft'&&!isMobileOrTablet)learncraft.activate();
  if(key==='golive'&&!isMobileOrTablet)golive.activate();
  if(key==='timestamp-maker'&&!isMobileOrTablet)timestampMaker.activate();
}
selectTool('creator',{log:false});
document.querySelector('.brand').addEventListener('click',event=>{
  event.preventDefault();
  hasChosenTool=false;
  showPage('tools');
});
document.addEventListener('keydown',e=>{
  if(e.key==='Tab')document.body.classList.add('keyboard-tab-nav');
},true);
document.addEventListener('pointerdown',()=>document.body.classList.remove('keyboard-tab-nav'),true);
const isEditingCreatorTitle=target=>target instanceof Element&&target.matches('.lrow-title');
document.addEventListener('keydown',e=>{
  if(isEditingCreatorTitle(e.target)||e.target instanceof Element&&e.target.matches('input,textarea,[contenteditable="true"]'))return;
  if((e.code!=='KeyG'&&e.key?.toLowerCase()!=='g')||e.repeat||e.altKey||e.ctrlKey||e.metaKey||!$('tools-page').classList.contains('on'))return;
  const guide=main.querySelector('.view.on .tool-guide');
  if(!guide?.openGuide)return;
  e.preventDefault();
  e.stopPropagation();
  if(guide.parentElement.classList.contains('guide-open'))guide.closeGuide(true);
  else{guide.openGuide();if(isPhone)setPhoneToolPickerOpen(false)}
},true);
document.addEventListener('keydown',event=>{
  if(isEditingCreatorTitle(event.target))return;
  if((event.code!=='KeyY'&&event.key?.toLowerCase()!=='y')||event.repeat||event.altKey||event.ctrlKey||event.metaKey||!$('tools-page').classList.contains('on')||searchDialog.open||main.querySelector('.view.on .tool-layout.guide-open'))return;
  const target=event.target,typing=target instanceof Element&&target.matches('input,textarea,select,[contenteditable="true"]');
  if(typing)return;
  const activeButton=attentionItems.find(item=>!item.button.hidden)?.button;
  if(!activeButton)return;
  event.preventDefault();activeButton.click();
},true);
document.addEventListener('keydown',e=>{
  if(isEditingCreatorTitle(e.target))return;
  if(document.querySelector('dialog[open]'))return;
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){
    e.preventDefault();openToolSearch();return;
  }
  const target=e.target,typing=target instanceof Element&&target.matches('input,textarea,select,[contenteditable="true"]');
  const shortcut=e.code==='KeyI'||e.key?.toLowerCase()==='i'?'i':null;
  if(typing||e.altKey||e.ctrlKey||e.metaKey)return;
  if(e.code==='Space'&&!e.repeat&&$('tools-page').classList.contains('on')){e.preventDefault();hasChosenTool=true;selectNextTool();showPage('tools');return}
  if(shortcut==='i'){
    const guide=main.querySelector('.view.on .tool-guide');
    if(guide?.toggleDetails){e.preventDefault();guide.openGuide?.();guide.toggleDetails();if(isPhone)setPhoneToolPickerOpen(false)}
  }
});

const pageTabs=[...document.querySelectorAll('.tab')],tabIndicator=document.querySelector('.tab-indicator');
let pageTransition=0,releaseRevealObserver;
function resetReleaseReveal(){
  if(!releaseRevealObserver)return;
  releaseRevealObserver.disconnect();
  for(const release of timeline.querySelectorAll('.release')){
    release.classList.remove('revealed');
    release.classList.add('reveal-pending');
    releaseRevealObserver.observe(release);
  }
}
function syncTabIndicator(){const active=pageTabs.find(b=>b.classList.contains('active'));if(!active||!tabIndicator)return;tabIndicator.style.width=`${active.offsetWidth}px`;tabIndicator.style.transform=`translateX(${active.offsetLeft}px)`}
function showPage(name){
  const pageName=name==='tools'&&!hasChosenTool?'landing':name;
  if(pageName!=='tools'){
    for(const view of main.querySelectorAll('.view'))view.querySelector('.tool-guide')?.closeGuide?.();
    if(searchDialog.open)searchDialog.close();
  }
  const next=document.getElementById(`${pageName}-page`),current=document.querySelector('.page.on');
  if(!next)return;
  pageTabs.forEach(b=>{const current=b.dataset.page===name;b.classList.toggle('active',current);if(current)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});requestAnimationFrame(syncTabIndicator);
  if(name==='updates')resetReleaseReveal();
  if(current===next){current.classList.remove('leaving');if(name==='updates')requestAnimationFrame(fitTimeline);return}
  if(current)pageScrollPositions.set(current.id,pageScroller.scrollTop);
  pageScroller.scrollTop=pageScrollPositions.get(next.id)??0;
  if(name==='about')animateProjectCounts();
  const token=++pageTransition;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||!current){if(current)current.classList.remove('on','leaving','entering');next.classList.add('on');next.classList.remove('leaving','entering');if(name==='updates')requestAnimationFrame(fitTimeline);return}
  current.classList.remove('entering');current.classList.add('leaving');
  setTimeout(()=>{if(token!==pageTransition)return;current.classList.remove('on','leaving');next.classList.add('on','entering');if(name==='updates')requestAnimationFrame(fitTimeline);setTimeout(()=>{if(token===pageTransition)next.classList.remove('entering')},260)},145);
}
pageTabs.forEach(b=>b.onclick=()=>showPage(b.dataset.page));
requestAnimationFrame(syncTabIndicator);addEventListener('resize',syncTabIndicator);
// Release Notes and About Us share the floating header while their long pages are scrolled.
initNavShrink({header:document.getElementById('nav'),scroller:pageScroller,pages:[document.getElementById('updates-page'),document.getElementById('about-page')],onFrame:syncTabIndicator});
// Page hooks for the stylesheet: body.pl-floating while About Us or Release Notes is open, body.pl-about while About Us is open.
// They replace CSS :has(#about-page.on,...) on <body> and #main. A :has() on an element that wraps the whole page makes the browser
// re-scan every descendant each time the pointer hovers something new, which froze scrolling on big Canvas Extractor results.
{
  const aboutPage=document.getElementById('about-page'),updatesPage=document.getElementById('updates-page');
  const syncPageHooks=()=>{
    const aboutOn=aboutPage.classList.contains('on'),updatesOn=updatesPage.classList.contains('on');
    document.body.classList.toggle('pl-floating',aboutOn||updatesOn);
    document.body.classList.toggle('pl-about',aboutOn);
  };
  syncPageHooks();
  const pageHookObserver=new MutationObserver(syncPageHooks);
  for(const page of [aboutPage,updatesPage])pageHookObserver.observe(page,{attributes:true,attributeFilter:['class']});
}
if('ResizeObserver' in window)new ResizeObserver(syncTabIndicator).observe(document.querySelector('.tabs'));
const updates=$('updates-page');
const reduceReleaseMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
updates.innerHTML=`<div class="page-heading"><img class="page-icon" src="${ASSETS.brandLogo}" alt=""><div><h1>${t('updates.title')}</h1><div class="sub">${t('updates.sub')}</div></div></div><div class="timeline">${strings.RELEASES.map((r,i)=>`<article class="release${reduceReleaseMotion?'':' reveal-pending'}" style="--reveal-delay:${Math.min(i,5)*70}ms"><div class="release-date">${r.date}</div><div class="timeline-dot ${i===0?'latest':''}"></div><div class="release-card"><h2>${r.version}${i===0?`<span class="latest-pill">${t('updates.latest')}</span>`:''}</h2>${r.transition?`<div class="platform-transition" aria-label="${t('updates.transition')}"><div class="platform-node"><svg class="platform-icon exe-window" viewBox="0 0 40 36" aria-hidden="true" focusable="false"><rect x="4" y="3" width="32" height="22" rx="2"/><path d="M14 32h12M20 25v7"/></svg><strong>${t('updates.desktop')}</strong><small>.EXE</small></div><span class="transition-arrow" aria-hidden="true">→</span><div class="platform-node"><svg class="platform-icon web-window" viewBox="0 0 40 36" aria-hidden="true" focusable="false"><rect x="4" y="3" width="32" height="28" rx="2"/><path d="M4 10h32M9 6.5h.1M13 6.5h.1M17 6.5h.1"/></svg><strong>${t('updates.web')}</strong><small>${t('updates.browser')}</small></div></div>`:''}${r.sections.map(s=>s.paragraphs?`<div class="release-story">${s.paragraphs.map(p=>`<p>${p}</p>`).join('')}</div>`:`<div class="release-section"><h3>${s.title}</h3><ul>${s.items.map(x=>`<li>${x}</li>`).join('')}</ul>`).join('')}</div></article>`).join('')}<div class="timeline-line" aria-hidden="true"></div></div>`;
function loadReleaseLinkPreview(link){
  if(link.dataset.previewRequested)return;
  const image=link.querySelector('.release-link-preview-image');
  if(!image)return;
  link.dataset.previewRequested='true';
  image.addEventListener('load',()=>link.classList.add('preview-loaded'),{once:true});
  const params=new URLSearchParams({
    url:link.dataset.previewUrl,
    screenshot:'true',
    meta:'false',
    embed:'screenshot.url',
    colorScheme:'dark',
    'viewport.isMobile':'true',
    'viewport.deviceScaleFactor':'1',
    'viewport.width':'600',
    'viewport.height':'375'
  });
  image.src=`https://api.microlink.io/?${params}`;
}
function releasePreviewLink(target){return target instanceof Element?target.closest('.release-link-preview'):null}
for(const container of [updates,landingTools]){
  container.addEventListener('pointerover',event=>{const link=releasePreviewLink(event.target);if(link)loadReleaseLinkPreview(link)});
  container.addEventListener('focusin',event=>{const link=releasePreviewLink(event.target);if(link)loadReleaseLinkPreview(link)});
  container.addEventListener('pointermove',event=>{
    const link=releasePreviewLink(event.target);
    if(!link)return;
    const rect=link.getBoundingClientRect();
    const shift=Math.max(-28,Math.min(28,(event.clientX-rect.left-rect.width/2)/2));
    link.style.setProperty('--release-preview-shift',`${shift}px`);
  });
}
const timeline=updates.querySelector('.timeline'),timelineLine=timeline.querySelector('.timeline-line');
function fitTimeline(){const dots=[...timeline.querySelectorAll('.timeline-dot')];if(dots.length<2)return;const parent=timeline.getBoundingClientRect(),first=dots[0].getBoundingClientRect(),last=dots[dots.length-1].getBoundingClientRect();timelineLine.style.top=`${first.top+first.height/2-parent.top}px`;timelineLine.style.height=`${last.top-first.top-first.height/2}px`}
requestAnimationFrame(fitTimeline);addEventListener('resize',fitTimeline);new ResizeObserver(fitTimeline).observe(timeline);
if(!reduceReleaseMotion){releaseRevealObserver=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.classList.add('revealed');entry.target.classList.remove('reveal-pending');releaseRevealObserver.unobserve(entry.target)}}},{root:document.getElementById('main'),rootMargin:'0px 0px -8% 0px',threshold:.08});timeline.querySelectorAll('.release.reveal-pending').forEach(el=>releaseRevealObserver.observe(el))}
const about=$('about-page');
about.innerHTML=`<div class="about-backdrop" aria-hidden="true">
  <svg viewBox="0 0 1600 1000" fill="none" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <g class="ab-geo-system" stroke="var(--ab-stroke)">
      <!-- Concentric circles — target reticle feel -->
      <circle cx="800" cy="500" r="260" stroke-width="0.8" opacity="0.18" />
      <circle cx="800" cy="500" r="420" stroke-width="0.9" opacity="0.25" />
      <circle class="ab-geo-spin-cw" cx="800" cy="500" r="620" stroke-width="1.05" stroke-dasharray="4 16" opacity="0.45" />
      <circle class="ab-geo-spin-ccw" cx="800" cy="500" r="860" stroke-width="0.9" stroke-dasharray="2 24" opacity="0.34" />

      <!-- Cross-hair axes — full-span, anchors the composition -->
      <g stroke-width="0.95" opacity="0.36">
        <line x1="800" y1="0" x2="800" y2="1000" stroke-dasharray="1 8" />
        <line x1="0" y1="500" x2="1600" y2="500" stroke-dasharray="1 8" />
      </g>

      <!-- Tick marks on inner circle (460 cardinal points) -->
      <g stroke-width="0.9" opacity="0.3">
        <line x1="800" y1="240" x2="800" y2="210" />
        <line x1="800" y1="760" x2="800" y2="790" />
        <line x1="540" y1="500" x2="510" y2="500" />
        <line x1="1060" y1="500" x2="1090" y2="500" />
      </g>

      <!-- Small accent dots at cardinal/diagonal intersections -->
      <g fill="var(--ab-stroke)" opacity="0.25">
        <circle cx="800" cy="240" r="2" />
        <circle cx="800" cy="760" r="2" />
        <circle cx="540" cy="500" r="2" />
        <circle cx="1060" cy="500" r="2" />
      </g>
    </g>
  </svg>
</div>
<div class="about-container">
  <header class="about-hero">
    <h1 class="about-hero-title">
      <span class="hero-line">Well-designed <span class="hero-saas-term" tabindex="0" aria-describedby="about-saas-tip">SaaS<span class="hero-saas-popup" id="about-saas-tip" role="tooltip">Software as a Service</span></span></span>
      <span class="hero-line">that gets your work done faster</span>
    </h1>
    <p class="about-hero-lead">High-performance internal toolkit for A-Team</p>
  </header>
  <div class="about-scroll-hint" aria-hidden="true">
    <span class="about-scroll-text">Let's see why Penguin Logistics exists</span>
    <svg class="about-scroll-arrow" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M10 4v11m-4-4 4 4 4-4"/>
    </svg>
  </div>
</div>
<section class="fc-story" aria-labelledby="fc-title">
  <div class="fc-columns">
    <div class="fc-main-column">
      <header class="fc-intro">
        <h2 id="fc-title" class="fc-title"><span>From images</span><span>to .notebook</span></h2>
        <div class="fc-lead">
          <p>Forget about clicking each image to lock one by one</p>
          <p class="fc-lead-focus">You don't even need to open <span class="fc-smart-name">SMART Notebook</span></p>
          <p>Just drag and drop your images and your .notebook is ready</p>
        </div>
      </header>
      <div class="fc-formats" aria-label="More SMART Notebook tools">
        <h3 class="fc-formats-heading">More SMART Notebook tools</h3>
        <article class="fc-format-card">
          <svg viewBox="0 0 80 90" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 7h35l17 17v54H12V7Z"/><path d="M47 8v17h16M22 36h22M22 45h18M22 54h13"/><circle cx="52" cy="62" r="16" fill="none" stroke-width="4"/><path d="M48 70V54h6a5 5 0 0 1 0 10h-6" stroke-width="3.5"/></svg>
          <div><h3>Convert to PDF</h3><p>Allow you to convert one or more .notebook to PDF all at once</p></div>
        </article>
        <article class="fc-format-card">
          <svg viewBox="0 0 80 90" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 7h35l17 17v54H12V7Z"/><path d="M47 8v17h16"/><rect x="21" y="34" width="38" height="28" rx="4" stroke-width="3.5"/><circle cx="49" cy="42" r="4"/><path d="m24 57 10-10 8 8 6-6 8 8M50 68h14" stroke-width="3.5"/></svg>
          <div><h3>Convert to JPG</h3><p>Let you select notebook pages and export for sharing</p></div>
        </article>
      </div>
    </div>
    <aside class="fc-values" aria-label="SMART Notebook tool benefits">
      <div class="fc-value-fast"><p>Fast</p><small>Optimized to let your CPU show its full power and process files faster</small></div>
      <div><p>High Quality</p><small>High-resolution files that keep even highlighted and crossed-out text easy to read</small>
      </div>
      <div class="fc-value-easy"><p>Easy to use</p><small>Just drag and drop, nothing more than that</small></div>
    </aside>
  </div>
</section>`;

const saasTerm=about.querySelector('.hero-saas-term');
saasTerm?.addEventListener('pointermove',event=>{
  const rect=saasTerm.getBoundingClientRect();
  const tip=saasTerm.querySelector('.hero-saas-popup');
  const tipWidth=tip?.getBoundingClientRect().width||0;
  const pointerX=event.clientX-rect.left;
  const leftEdge=rect.left+pointerX-tipWidth/2;
  const rightEdge=leftEdge+tipWidth;
  const shift=leftEdge<12?12-leftEdge:rightEdge>innerWidth-12?innerWidth-12-rightEdge:0;
  saasTerm.style.setProperty('--hero-saas-x',`${pointerX+shift}px`);
});
saasTerm?.addEventListener('pointerleave',()=>saasTerm.style.removeProperty('--hero-saas-x'));

const aboutMain=document.getElementById('main');
const aboutBackdropSvg=about.querySelector('.about-backdrop svg');
let aboutCircleFrame=0;
function updateAboutCircle(){
  aboutCircleFrame=0;
  const sectionHeight=Math.max(1,about.querySelector('.about-container').getBoundingClientRect().height);
  const progress=Math.max(0,Math.min(1,aboutMain.scrollTop/sectionHeight));
  const scale=matchMedia('(prefers-reduced-motion: reduce)').matches?1:1+2.6*progress;
  aboutBackdropSvg.style.transform=`scale(${scale.toFixed(3)})`;
  aboutBackdropSvg.style.opacity=String(1-progress);
}
const scheduleAboutCircle=()=>{if(!aboutCircleFrame)aboutCircleFrame=requestAnimationFrame(updateAboutCircle)};
aboutMain.addEventListener('scroll',scheduleAboutCircle,{passive:true});
addEventListener('resize',scheduleAboutCircle,{passive:true});
scheduleAboutCircle();

about.insertAdjacentHTML('beforeend',`<section class="fc-quality-section" aria-label="High quality image comparison">
  <figure class="fc-quality-showcase">
    <header class="fc-quality-copy">
      <h2>High Quality</h2>
      <p>High-resolution files that keep even highlighted <br>and crossed-out text easy to read</p>
    </header>
    <section class="lc-entry" aria-labelledby="lc-entry-title">
      <div class="lc-entry-wrap">
        <h2 id="lc-entry-title" class="lc-entry-question">
          <span class="lc-q-lead"><span class="lc-q-fade">Do you find</span> <em class="lc-q-em">Go Live</em> <span class="lc-q-fade">process</span></span>
          <span class="lc-q-tail lc-q-fade">repetitive and time-consuming<em class="lc-q-em">?</em></span>
        </h2>
      </div>
    </section>
    <div class="fc-quality-frame">
    <div class="fc-quality-slider" role="group" aria-label="Compare the same highlighted text in two converted images">
      <img class="fc-quality-slider-after" src="assets/images/notebook-quality-after-wide.jpg" alt="" width="1200" height="545" draggable="false">
      <div class="fc-quality-slider-before"><img src="assets/images/notebook-quality-before-wide.jpg" alt="" width="1200" height="545" draggable="false"></div>
      <div class="fc-quality-slider-divider" aria-hidden="true"><span><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m8 5-5 5 5 5M12 5l5 5-5 5"/></svg></span></div>
      <span class="fc-quality-slider-label fc-quality-slider-label-before"><em>converted by </em>SMART Notebook</span>
      <span class="fc-quality-slider-label fc-quality-slider-label-after"><em>converted by </em>Penguin Logistics</span>
      <input class="fc-quality-slider-range" type="range" min="0" max="100" value="50" aria-label="Reveal more of the image converted by Penguin Logistics">
    </div>
    </div>
    <section class="gl5-section" id="ultimate-go-live" aria-labelledby="gl5-title">
      <div class="gl5-container">
        <div class="gl5-hero">
          <div class="gl5-copy">
            <h2 id="gl5-title" class="gl5-title"><span class="gl5-title-prefix">Ultimate</span> <span class="gl5-title-golive">Go Live</span></h2>
            <p class="gl5-lead">One of our LearnCraft tools that approves <br>the Master Canvas and updates every variant, <br>with a live view of each step</p>
            <div class="gl5-features">
              <div class="gl5-feature">
                <h3><svg class="lc-feature-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M6.5 3.5v12l3.2-2.1 2.4 5.1 2.1-1-2.3-5.2 4.8-.2L6.5 3.5Z"/><path d="m18 3 .6 1.5 1.5.6-1.5.6L18 7.2l-.6-1.5-1.5-.6 1.5-.6L18 3Z"/></svg>One click</h3>
                <p>Just click Go Live <br>and leave the rest to us</p>
              </div>
              <div class="gl5-feature">
                <h3><svg class="lc-feature-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M8 6h11M8 12h11M8 18h11"/><circle cx="4.5" cy="6" r="1.5"/><circle cx="4.5" cy="12" r="1.5"/><circle cx="4.5" cy="18" r="1.5"/></svg>Runs simultaneously</h3>
                <p>Every variant runs at the same time <br>in background tabs</p>
              </div>
            </div>
          </div>
          <div class="gl5-card">
            <div class="gl5-card-head">
              <div>
                <strong class="gl5-card-title">Taking course to Ready</strong>
                <span class="gl5-card-meta">3 variants · 00:33 elapsed</span>
              </div>
              <div class="gl5-card-actions">
                <button type="button" class="gl5-go">Go Live</button>
              </div>
            </div>
            <div class="gl5-row gl5-row-master">
              <svg class="gl5-ico gl5-ico-ok" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="10" r="8"/><path d="m6.8 10.2 2.1 2.1 4.4-4.6"/></svg>
              <div class="gl5-row-body">
                <strong>8306-V15</strong>
                <span>Approved and confirmed</span>
              </div>
              <span class="gl5-pill-ready">Ready</span>
            </div>
            <p class="gl5-variants-label">Variants</p>
            <div class="gl5-variants">
              <div class="gl5-row gl5-variant-row" data-stage="draft">
                <span class="gl5-variant-ico" aria-hidden="true">
                  <svg class="gl5-ico gl5-ico-draft" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="10" r="8"/><circle cx="10" cy="10" r="2.2" fill="currentColor" stroke="none"/></svg>
                  <svg class="gl5-ico gl5-ico-spin" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M10 2.5a7.5 7.5 0 1 0 7.5 7.5"/></svg>
                  <svg class="gl5-ico gl5-ico-ok" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="10" r="8"/><path d="m6.8 10.2 2.1 2.1 4.4-4.6"/></svg>
                </span>
                <div class="gl5-row-body">
                  <strong>8306-V15L</strong>
                </div>
                <span class="gl5-state">Draft</span>
              </div>
              <div class="gl5-row gl5-variant-row" data-stage="draft">
                <span class="gl5-variant-ico" aria-hidden="true">
                  <svg class="gl5-ico gl5-ico-draft" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="10" r="8"/><circle cx="10" cy="10" r="2.2" fill="currentColor" stroke="none"/></svg>
                  <svg class="gl5-ico gl5-ico-spin" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M10 2.5a7.5 7.5 0 1 0 7.5 7.5"/></svg>
                  <svg class="gl5-ico gl5-ico-ok" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="10" r="8"/><path d="m6.8 10.2 2.1 2.1 4.4-4.6"/></svg>
                </span>
                <div class="gl5-row-body">
                  <strong>8306-V15E</strong>
                </div>
                <span class="gl5-state">Draft</span>
              </div>
              <div class="gl5-row gl5-variant-row" data-stage="draft">
                <span class="gl5-variant-ico" aria-hidden="true">
                  <svg class="gl5-ico gl5-ico-draft" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="10" r="8"/><circle cx="10" cy="10" r="2.2" fill="currentColor" stroke="none"/></svg>
                  <svg class="gl5-ico gl5-ico-spin" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M10 2.5a7.5 7.5 0 1 0 7.5 7.5"/></svg>
                  <svg class="gl5-ico gl5-ico-ok" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="10" r="8"/><path d="m6.8 10.2 2.1 2.1 4.4-4.6"/></svg>
                </span>
                <div class="gl5-row-body">
                  <strong>8306-V15D</strong>
                </div>
                <span class="gl5-state">Draft</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </figure>
</section>`);

about.insertAdjacentHTML('beforeend',`<section class="lc-tools-section" aria-label="More LearnCraft tools">
  <div class="lc-tool-band lc-tool-band-extractor" data-band="extractor">
    <div class="lc-tool-panel lc-ex-card" aria-label="Canvas Extractor preview">
      <div class="gl5-card-head">
        <div>
          <strong class="gl5-card-title">Extracting Master Canvas</strong>
          <span class="gl5-card-meta lc-ex-meta">8306-V15 · 4 parts · 18 assets</span>
        </div>
        <div class="gl5-card-actions">
          <button type="button" class="gl5-go lc-ex-go">Extract</button>
        </div>
      </div>
      <div class="lc-ex-levels" aria-hidden="true">
        <span class="lc-ex-chip is-part">Part <b>4</b></span>
        <span class="lc-ex-chip is-section">Section <b>9</b></span>
        <span class="lc-ex-chip is-mission">Mission <b>14</b></span>
        <span class="lc-ex-chip is-sub">Subsection <b>26</b></span>
      </div>
      <div class="lc-ex-tree">
        <div class="gl5-row lc-ex-row" data-stage="idle">
          <span class="lc-lv-badge is-part">PART</span>
          <div class="gl5-row-body"><strong>Part 1 · Applied Math Admissions TCAS Vol.4</strong><span>2 sections · 18:40</span></div>
          <span class="lc-ex-time">18:40</span>
        </div>
        <div class="gl5-row lc-ex-row lc-ex-indent-1" data-stage="idle">
          <span class="lc-lv-badge is-section">SECTION</span>
          <div class="gl5-row-body"><strong>Sequence and Series</strong><span>3 missions · 11:25</span></div>
          <span class="lc-ex-time">11:25</span>
        </div>
        <div class="gl5-row lc-ex-row lc-ex-indent-2" data-stage="idle">
          <span class="lc-lv-badge is-mission">MISSION</span>
          <div class="gl5-row-body"><strong>Sigma Notation</strong><span>4 subsections · 07:15</span></div>
          <span class="lc-ex-time">07:15</span>
        </div>
        <div class="gl5-row lc-ex-row lc-ex-indent-3" data-stage="idle">
          <span class="lc-lv-badge is-subsection">SUBSECTION</span>
          <div class="gl5-row-body"><strong>Sigma Notation</strong><span>1 asset · 07:15</span></div>
          <span class="lc-ex-time">07:15</span>
        </div>
        <div class="gl5-row lc-ex-row lc-ex-indent-4" data-stage="idle">
          <span class="lc-lv-badge is-asset">ASSET</span>
          <div class="gl5-row-body"><strong>APoint III - Sigma Notation</strong><span>Duration captured</span></div>
          <span class="gl5-pill-ready lc-ex-done">Extracted</span>
        </div>
      </div>
    </div>
    <div class="lc-tool-copy">
      <h3 class="lc-tool-title lc-tool-title-extractor">Canvas Extractor</h3>
      <p class="lc-tool-desc">Inspect any Master Canvas structure, including parts, sections, missions, subsections, assets, and their durations, then extract them all in one click</p>
      <div class="lc-tool-features">
        <div class="lc-tool-feature">
          <h4><svg class="lc-feature-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="8.5" y="3" width="7" height="5" rx="1.5"/><path d="M12 8v4m-6 0h12M6 12v3m6-3v3m6-3v3"/><rect x="3.5" y="15" width="5" height="5" rx="1.3"/><rect x="9.5" y="15" width="5" height="5" rx="1.3"/><rect x="15.5" y="15" width="5" height="5" rx="1.3"/></svg>Show through level</h4>
          <p>Drill from Parts down to every Asset<br>We extract them all</p>
        </div>
        <div class="lc-tool-feature">
          <h4><svg class="lc-feature-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M6 3.5h8l4 4V12"/><path d="M14 3.5v4h4M6 3.5v17h7"/><path d="M17 12v7m-3-3 3 3 3-3M15 21h6"/></svg>Export in one click</h4>
          <p><span class="lc-export-line">Copy current view or download as CSV</span><br>No one else needed, just you and data</p>
        </div>
      </div>
    </div>
  </div>
  <div class="lc-tool-band lc-tool-band-timestamp" data-band="timestamp">
    <div class="lc-tool-copy">
      <h3 class="lc-tool-title lc-tool-title-timestamp">Timestamp Maker</h3>
      <p class="lc-tool-desc">Look up videos in Master Canvas by date, enter the Page and Problem numbers, and populate timestamp fields accurately in seconds</p>
      <div class="lc-tool-features">
        <div class="lc-tool-feature">
          <h4><svg class="lc-feature-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M7.5 3v4m9-4v4M3.5 9.5h17M8 13h3m-3 3h6m3-3h.01"/></svg>Filter by recording date</h4>
          <p>Pick a class day to narrow down<br>only the videos you need</p>
        </div>
        <div class="lc-tool-feature">
          <h4><svg class="lc-feature-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3.5" y="4" width="17" height="16" rx="2"/><path d="M7 8h6M7 12h4m-4 4h5M16 8.5v6m-2-2 2 2 2-2"/></svg>Batch auto-fill</h4>
          <p>Enter Page &amp; Problem numbers<br>and apply directly to LearnCraft</p>
        </div>
      </div>
    </div>
    <div class="lc-tool-panel lc-tf-card" aria-label="Timestamp Maker preview">
      <div class="gl5-card-head">
        <div>
          <strong class="gl5-card-title">Filling video timestamps</strong>
          <span class="gl5-card-meta lc-tf-meta">8306-V15 · Sun 10 · 6 videos</span>
        </div>
        <div class="gl5-card-actions">
          <button type="button" class="gl5-go lc-tf-go">Fill</button>
        </div>
      </div>
      <div class="lc-tf-dates" role="group" aria-label="Sample recording dates">
        <button type="button" class="lc-tf-day" data-day="9" aria-pressed="false"><span>Sat</span><strong>9</strong><small>6 videos</small></button>
        <button type="button" class="lc-tf-day is-active" data-day="10" aria-pressed="true"><span>Sun</span><strong>10</strong><small>6 videos</small></button>
        <button type="button" class="lc-tf-day" data-day="16" aria-pressed="false"><span>Sat</span><strong>16</strong><small>6 videos</small></button>
      </div>
      <div class="lc-tf-rows">
        <div class="gl5-row lc-tf-row" data-filled="false">
          <span class="lc-lv-badge is-asset">ASSET</span>
          <div class="gl5-row-body"><strong class="lc-tf-name">Limits and Continuity</strong><span class="lc-tf-sub">Sun 10 · Video overlay</span></div>
          <div class="lc-tf-inputs">
            <span class="lc-tf-chip"><b>PAGE</b><em class="lc-tf-val">04</em></span>
            <span class="lc-tf-chip"><b>PB</b><em class="lc-tf-val">02</em></span>
          </div>
          <span class="gl5-state lc-tf-state">Ready</span>
        </div>
        <div class="gl5-row lc-tf-row" data-filled="false">
          <span class="lc-lv-badge is-asset">ASSET</span>
          <div class="gl5-row-body"><strong class="lc-tf-name">Derivative Basics</strong><span class="lc-tf-sub">Sun 10 · Video overlay</span></div>
          <div class="lc-tf-inputs">
            <span class="lc-tf-chip"><b>PAGE</b><em class="lc-tf-val">06</em></span>
            <span class="lc-tf-chip"><b>PB</b><em class="lc-tf-val">01</em></span>
          </div>
          <span class="gl5-state lc-tf-state">Ready</span>
        </div>
        <div class="gl5-row lc-tf-row" data-filled="false">
          <span class="lc-lv-badge is-asset">ASSET</span>
          <div class="gl5-row-body"><strong class="lc-tf-name">Power Rule</strong><span class="lc-tf-sub">Sun 10 · Video overlay</span></div>
          <div class="lc-tf-inputs"><span class="lc-tf-chip"><b>PAGE</b><em class="lc-tf-val">08</em></span><span class="lc-tf-chip"><b>PB</b><em class="lc-tf-val">02</em></span></div>
          <span class="gl5-state lc-tf-state">Ready</span>
        </div>
        <div class="gl5-row lc-tf-row" data-filled="false">
          <span class="lc-lv-badge is-asset">ASSET</span>
          <div class="gl5-row-body"><strong class="lc-tf-name">Product Rule</strong><span class="lc-tf-sub">Sun 10 · Video overlay</span></div>
          <div class="lc-tf-inputs"><span class="lc-tf-chip"><b>PAGE</b><em class="lc-tf-val">10</em></span><span class="lc-tf-chip"><b>PB</b><em class="lc-tf-val">01</em></span></div>
          <span class="gl5-state lc-tf-state">Ready</span>
        </div>
        <div class="gl5-row lc-tf-row" data-filled="false">
          <span class="lc-lv-badge is-asset">ASSET</span>
          <div class="gl5-row-body"><strong class="lc-tf-name">Chain Rule</strong><span class="lc-tf-sub">Sun 10 · Video overlay</span></div>
          <div class="lc-tf-inputs"><span class="lc-tf-chip"><b>PAGE</b><em class="lc-tf-val">12</em></span><span class="lc-tf-chip"><b>PB</b><em class="lc-tf-val">03</em></span></div>
          <span class="gl5-state lc-tf-state">Ready</span>
        </div>
        <div class="gl5-row lc-tf-row" data-filled="false">
          <span class="lc-lv-badge is-asset">ASSET</span>
          <div class="gl5-row-body"><strong class="lc-tf-name">Implicit Diff.</strong><span class="lc-tf-sub">Sun 10 · Video overlay</span></div>
          <div class="lc-tf-inputs"><span class="lc-tf-chip"><b>PAGE</b><em class="lc-tf-val">14</em></span><span class="lc-tf-chip"><b>PB</b><em class="lc-tf-val">02</em></span></div>
          <span class="gl5-state lc-tf-state">Ready</span>
        </div>
      </div>
    </div>
  </div>
</section>`);

// A slow double marquee of the remaining tools. Display only; icons come from the TOOLS list.
const MORE_TOOLS=[
  ['creator','Turn a folder of images into a SMART Notebook, one image per page'],
  ['pagelock','Lock or unlock every image on every page in one go'],
  ['resizer','Resize images in bulk and truly set the DPI'],
  ['pdf-to-jpg','Preview PDF pages, export the ones you pick, or pull out embedded images'],
  ['jpg-maker','Preview every notebook page and export just the ones you need as JPG'],
  ['pdf-qr-detector','Find QR codes hiding inside PDF images and list their pages']
];
const moreToolCard=([key,text])=>{
  const tool=TOOLS.find(item=>item[0]===key);
  return tool?`<li class="more-card"><span class="more-card-icon${key==='pdf-qr-detector'?' is-qr':''}" aria-hidden="true">${tool[4]}</span><span class="more-card-copy">${tool[2].includes(' : ')?`<em>${tool[2].split(' : ')[0]}</em>`:''}<strong>${tool[1]}</strong><span>${text}</span></span></li>`:'';
};
const moreToolRow=(items,reverse)=>{
  const group=hidden=>`<ul class="more-group"${hidden?' aria-hidden="true"':''}>${items.map(moreToolCard).join('')}</ul>`;
  return `<div class="more-row${reverse?' is-reverse':''}"><div class="more-track">${group(false)}${group(true)}</div></div>`;
};
about.insertAdjacentHTML('beforeend',`<section class="more-section" aria-labelledby="more-title">
  <div class="more-head">
    <h2 class="more-title" id="more-title">And plenty more</h2>
    <p class="more-lead">We never stop improving<br>We're always seeking useful tools that can make your work easier</p>
  </div>
  <div class="more-marquee">
    ${moreToolRow(MORE_TOOLS,false)}
    ${moreToolRow([...MORE_TOOLS].reverse(),true)}
  </div>
</section>`);
const moreSection=about.querySelector('.more-section');
if(moreSection){
  if('IntersectionObserver' in window){
    const moreObserver=new IntersectionObserver(entries=>{
      if(entries.some(entry=>entry.isIntersecting)){moreSection.classList.add('is-visible');moreObserver.disconnect()}
    },{root:document.getElementById('main'),threshold:.15});
    moreObserver.observe(moreSection);
  }else moreSection.classList.add('is-visible');
}

// The AI pair programmers behind the project, orbiting Ai — display only.
about.insertAdjacentHTML('beforeend',`<section class="ai-orbit-section" aria-labelledby="ai-orbit-title">
  <svg class="ai-orbit-defs" aria-hidden="true" focusable="false">
    <defs>
      <symbol id="ai-orbit-i-claude" viewBox="0 0 24 24"><path fill="#D97757" d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z"/></symbol>
      <symbol id="ai-orbit-i-openai" viewBox="0 0 24 24"><path fill="currentColor" d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"/></symbol>
      <symbol id="ai-orbit-i-copilot" viewBox="0 0 24 24"><path fill="currentColor" d="M23.922 16.997C23.061 18.492 18.063 22.02 12 22.02 5.937 22.02.939 18.492.078 16.997A.641.641 0 0 1 0 16.741v-2.869a.883.883 0 0 1 .053-.22c.372-.935 1.347-2.292 2.605-2.656.167-.429.414-1.055.644-1.517a10.098 10.098 0 0 1-.052-1.086c0-1.331.282-2.499 1.132-3.368.397-.406.89-.717 1.474-.952C7.255 2.937 9.248 1.98 11.978 1.98c2.731 0 4.767.957 6.166 2.093.584.235 1.077.546 1.474.952.85.869 1.132 2.037 1.132 3.368 0 .368-.014.733-.052 1.086.23.462.477 1.088.644 1.517 1.258.364 2.233 1.721 2.605 2.656a.841.841 0 0 1 .053.22v2.869a.641.641 0 0 1-.078.256Zm-11.75-5.992h-.344a4.359 4.359 0 0 1-.355.508c-.77.947-1.918 1.492-3.508 1.492-1.725 0-2.989-.359-3.782-1.259a2.137 2.137 0 0 1-.085-.104L4 11.746v6.585c1.435.779 4.514 2.179 8 2.179 3.486 0 6.565-1.4 8-2.179v-6.585l-.098-.104s-.033.045-.085.104c-.793.9-2.057 1.259-3.782 1.259-1.59 0-2.738-.545-3.508-1.492a4.359 4.359 0 0 1-.355-.508Zm2.328 3.25c.549 0 1 .451 1 1v2c0 .549-.451 1-1 1-.549 0-1-.451-1-1v-2c0-.549.451-1 1-1Zm-5 0c.549 0 1 .451 1 1v2c0 .549-.451 1-1 1-.549 0-1-.451-1-1v-2c0-.549.451-1 1-1Zm3.313-6.185c.136 1.057.403 1.913.878 2.497.442.544 1.134.938 2.344.938 1.573 0 2.292-.337 2.657-.751.384-.435.558-1.15.558-2.361 0-1.14-.243-1.847-.705-2.319-.477-.488-1.319-.862-2.824-1.025-1.487-.161-2.192.138-2.533.529-.269.307-.437.808-.438 1.578v.021c0 .265.021.562.063.893Zm-1.626 0c.042-.331.063-.628.063-.894v-.02c-.001-.77-.169-1.271-.438-1.578-.341-.391-1.046-.69-2.533-.529-1.505.163-2.347.537-2.824 1.025-.462.472-.705 1.179-.705 2.319 0 1.211.175 1.926.558 2.361.365.414 1.084.751 2.657.751 1.21 0 1.902-.394 2.344-.938.475-.584.742-1.44.878-2.497Z"/></symbol>
      <symbol id="ai-orbit-i-cursor" viewBox="0 0 24 24"><path fill="currentColor" d="M11.503.131 1.891 5.678a.84.84 0 0 0-.42.726v11.188c0 .3.162.575.42.724l9.609 5.55a1 1 0 0 0 .998 0l9.61-5.55a.84.84 0 0 0 .42-.724V6.404a.84.84 0 0 0-.42-.726L12.497.131a1.01 1.01 0 0 0-.996 0M2.657 6.338h18.55c.263 0 .43.287.297.515L12.23 22.918c-.062.107-.229.064-.229-.06V12.335a.59.59 0 0 0-.295-.51l-9.11-5.257c-.109-.063-.064-.23.061-.23"/></symbol>
    </defs>
  </svg>
  <div class="ai-orbit-stage">
    <svg class="ai-orbit-art" viewBox="0 0 560 560" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="ai-orbit-triangle-wash" cx="50%" cy="46%" r="62%">
          <stop offset="0" stop-color="currentColor" stop-opacity=".05"/>
          <stop offset=".4" stop-color="currentColor" stop-opacity=".11"/>
          <stop offset=".75" stop-color="currentColor" stop-opacity=".04"/>
          <stop offset="1" stop-color="currentColor" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="ai-orbit-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" class="ai-orbit-glow-a" stop-opacity=".9"/>
          <stop offset=".38" class="ai-orbit-glow-a" stop-opacity=".34"/>
          <stop offset=".7" class="ai-orbit-glow-b" stop-opacity=".12"/>
          <stop offset="1" class="ai-orbit-glow-b" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="ai-orbit-fade-grad" cx="50%" cy="52%" r="52%">
          <stop offset="0" stop-color="#fff"/>
          <stop offset=".62" stop-color="#fff" stop-opacity=".85"/>
          <stop offset="1" stop-color="#fff" stop-opacity="0"/>
        </radialGradient>
        <mask id="ai-orbit-fade" maskUnits="userSpaceOnUse" x="0" y="0" width="560" height="560"><circle cx="280" cy="280" r="276" fill="url(#ai-orbit-fade-grad)"/></mask>
        <linearGradient id="ai-orbit-edge" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" class="ai-orbit-glow-a"/>
          <stop offset=".55" class="ai-orbit-glow-b"/>
          <stop offset="1" class="ai-orbit-glow-b" stop-opacity="0"/>
        </linearGradient>
        <filter id="ai-orbit-soft" x="-30%" y="-300%" width="160%" height="700%"><feGaussianBlur stdDeviation="7"/></filter>
        <pattern id="ai-orbit-tri-pat" width="32" height="28" patternUnits="userSpaceOnUse">
          <path d="M11 9h10l-5 8.6Z"/>
        </pattern>
      </defs>
      <g mask="url(#ai-orbit-fade)">
        <rect class="ai-orbit-pattern" x="0" y="0" width="560" height="560" fill="url(#ai-orbit-tri-pat)"/>
      </g>
      <circle class="ai-orbit-glow" cx="280" cy="286" r="196" fill="url(#ai-orbit-glow)"/>
      <path class="ai-orbit-triangle-band" fill-rule="evenodd" d="M70 116 490 116 280 496Z M114 140 446 140 280 448Z"/>
      <path class="ai-orbit-triangle" d="M70 116 490 116 280 496Z"/>
      <path class="ai-orbit-triangle ai-orbit-triangle-inner" d="M114 140 446 140 280 448Z"/>
      <path class="ai-orbit-triangle ai-orbit-triangle-core" d="M160 166 400 166 280 392Z"/>
      <path class="ai-orbit-triangle-edge" d="M70 116 490 116 280 496Z"/>
      <circle class="ai-orbit-dot-orbit" cx="280" cy="280" r="272"/>
      <circle class="ai-orbit-thin-orbit" cx="280" cy="280" r="236"/>
      <g class="ai-orbit-marks">
        <path class="ai-orbit-mark" d="M350.4 10.3 356.7 22.2 344.1 22.2Z"/>
        <path class="ai-orbit-mark" d="M538.7 209.6H546.7M542.7 205.6V213.6"/>
        <path class="ai-orbit-mark" d="M466.9 468.1 477.7 468.1 472.3 478.3Z"/>
        <circle class="ai-orbit-mark-dot" cx="209.6" cy="542.7" r="2.6"/>
        <path class="ai-orbit-mark" d="M17.3 344.9 22.2 354.2 12.3 354.2Z"/>
        <path class="ai-orbit-mark" d="M84.2 87.7H91.2M87.7 84.2V91.2"/>
        <circle class="ai-orbit-mark-dot" cx="150" cy="168" r="1.8"/>
        <circle class="ai-orbit-mark-dot" cx="418" cy="204" r="1.6"/>
        <circle class="ai-orbit-mark-dot" cx="398" cy="392" r="1.8"/>
        <circle class="ai-orbit-mark-dot" cx="168" cy="368" r="1.5"/>
        <circle class="ai-orbit-mark-dot" cx="236" cy="98" r="1.4"/>
        <circle class="ai-orbit-mark-dot" cx="330" cy="478" r="1.5"/>
      </g>
      <ellipse class="ai-orbit-ground" cx="280" cy="398" rx="92" ry="11" filter="url(#ai-orbit-soft)"/>
    </svg>
    <div class="ai-orbit-ring" aria-hidden="true">
      <div class="ai-orbit-slot" style="--a:45deg"><span class="ai-orbit-chip" data-name="Claude"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#ai-orbit-i-claude"/></svg></span></div>
      <div class="ai-orbit-slot" style="--a:105deg"><span class="ai-orbit-chip" data-name="Codex"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#ai-orbit-i-openai"/></svg></span></div>
      <div class="ai-orbit-slot" style="--a:165deg"><span class="ai-orbit-chip" data-name="GitHub Copilot"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#ai-orbit-i-copilot"/></svg></span></div>
      <div class="ai-orbit-slot" style="--a:225deg"><span class="ai-orbit-chip" data-name="Antigravity"><img src="assets/images/antigravity-logo.svg" alt="" aria-hidden="true" draggable="false"></span></div>
      <div class="ai-orbit-slot" style="--a:285deg"><span class="ai-orbit-chip" data-name="ZCode"><img src="assets/images/zcode-icon.png" alt="" aria-hidden="true" draggable="false"></span></div>
      <div class="ai-orbit-slot" style="--a:345deg"><span class="ai-orbit-chip" data-name="Cursor"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#ai-orbit-i-cursor"/></svg></span></div>
    </div>
    <img class="ai-orbit-center" src="assets/images/penguin-christmas.png" alt="Penguin Logistics" draggable="false">
  </div>
  <div class="ai-orbit-copy">
    <h2 class="ai-orbit-title" id="ai-orbit-title">Penguin Logistics</h2>
    <p class="ai-orbit-lead">Designed by 165147<br>and developed with tons of AI coding assistants</p>
  </div>
</section>`);
const aiOrbitSection=about.querySelector('.ai-orbit-section');
if(aiOrbitSection){
  if('IntersectionObserver' in window){
    const aiOrbitObserver=new IntersectionObserver(entries=>{
      if(entries.some(entry=>entry.isIntersecting)){aiOrbitSection.classList.add('is-visible');aiOrbitObserver.disconnect()}
    },{root:document.getElementById('main'),threshold:.2});
    aiOrbitObserver.observe(aiOrbitSection);
  }else aiOrbitSection.classList.add('is-visible');
}

// The AI crew roster — same six assistants, now with honest one-line reviews.
about.insertAdjacentHTML('beforeend',`<section class="ai-team-section" aria-label="AI crew">
  <div class="ai-team-rows">
    <div class="ai-team-row" style="--i:0">
      <div class="ai-team-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#ai-orbit-i-claude"/></svg><span class="ai-team-cost">Cost 0฿</span></div>
      <div class="ai-team-copy">
        <h3 class="ai-team-name">Claude</h3>
        <p class="ai-team-desc">The one I summon when creating new features <br>or squashing a very tough bug.</p>
      </div>
    </div>
    <div class="ai-team-row" style="--i:1">
      <div class="ai-team-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#ai-orbit-i-openai"/></svg><span class="ai-team-cost">Cost 0฿</span></div>
      <div class="ai-team-copy">
        <h3 class="ai-team-name">Codex</h3>
        <p class="ai-team-desc">The general-purpose slave. Toss it anything, everyday fixes done like a breeze, and it somehow generates gorgeous images on the side.</p>
      </div>
    </div>
    <div class="ai-team-row" style="--i:2">
      <div class="ai-team-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#ai-orbit-i-copilot"/></svg><span class="ai-team-cost">Cost 0฿</span></div>
      <div class="ai-team-copy">
        <h3 class="ai-team-name">GitHub Copilot</h3>
        <p class="ai-team-desc">Basically Codex with a hoodie</p>
      </div>
    </div>
    <div class="ai-team-row" style="--i:3">
      <div class="ai-team-icon"><img src="assets/images/antigravity-logo.svg" alt="" aria-hidden="true" draggable="false"><span class="ai-team-cost">Cost 0฿</span></div>
      <div class="ai-team-copy">
        <h3 class="ai-team-name">Antigravity</h3>
        <p class="ai-team-desc">Select Opus exactly once and your limit is maxed out instantly. <br>Still impressive, honestly.</p>
      </div>
    </div>
    <div class="ai-team-row" style="--i:4">
      <div class="ai-team-icon"><img src="assets/images/zcode-icon.png" alt="" aria-hidden="true" draggable="false"><span class="ai-team-cost">Cost 0฿</span></div>
      <div class="ai-team-copy">
        <h3 class="ai-team-name">ZCode</h3>
        <p class="ai-team-desc">Free-token day? Drop everything and spam it like there's no tomorrow.</p>
      </div>
    </div>
    <div class="ai-team-row" style="--i:5">
      <div class="ai-team-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#ai-orbit-i-cursor"/></svg><span class="ai-team-cost">Cost 0฿</span></div>
      <div class="ai-team-copy">
        <h3 class="ai-team-name">Cursor</h3>
        <p class="ai-team-desc">…wait, who even are you again? ToT</p>
      </div>
    </div>
    <a class="ai-team-row ai-team-row-link" style="--i:6" href="https://www.larksuite.com/invitation/page/add_contact/?token=e39p7e0c-09b3-49b3-b59f-e9e497v47fle" target="_blank" rel="noopener noreferrer">
      <div class="ai-team-icon"><img class="ai-avatar" src="assets/images/haibara.jpg" alt="Haibara" draggable="false"></div>
      <div class="ai-team-copy">
        <h3 class="ai-team-name">Designer, Maintainer, Token Spammer</h3>
        <p class="ai-team-desc">To report a bug, suggestion, etc., please reach out to me via Lark.</p>
      </div>
    </a>
  </div>
</section>`);
const aiTeamSection=about.querySelector('.ai-team-section');
if(aiTeamSection){
  if('IntersectionObserver' in window){
    const aiTeamObserver=new IntersectionObserver(entries=>{
      if(entries.some(entry=>entry.isIntersecting)){aiTeamSection.classList.add('is-visible');aiTeamObserver.disconnect()}
    },{root:document.getElementById('main'),rootMargin:'0px 0px -18% 0px',threshold:.45});
    aiTeamObserver.observe(aiTeamSection);
  }else aiTeamSection.classList.add('is-visible');
}

const lcToolsSection=about.querySelector('.lc-tools-section');

const animateProjectCounts=()=>{};
const qualitySlider=about.querySelector('.fc-quality-slider');
const qualityFrame=about.querySelector('.fc-quality-frame');
const qualitySliderRange=qualitySlider.querySelector('.fc-quality-slider-range');
let qualityIntroFrame=0;
function setQualityPosition(value){
  const position=Math.max(0,Math.min(100,value));
  qualitySlider.style.setProperty('--quality-position',`${position}%`);
  qualitySliderRange.value=String(Math.round(position));
  qualitySlider.classList.toggle('hide-before',position<26);
  qualitySlider.classList.toggle('hide-after',position>74);
}
function stopQualityIntro(){
  if(qualityIntroFrame){cancelAnimationFrame(qualityIntroFrame);qualityIntroFrame=0}
}
function qualityPositionFromPointer(event){const bounds=qualitySlider.getBoundingClientRect();return(event.clientX-bounds.left)/bounds.width*100}
qualitySlider.addEventListener('pointerdown',event=>{
  if(event.pointerType==='mouse'&&event.button!==0)return;
  stopQualityIntro();
  qualitySlider.setPointerCapture(event.pointerId);
  qualitySlider.classList.add('is-dragging');
  if(event.pointerType==='mouse')setQualityPosition(qualityPositionFromPointer(event));
});
qualitySlider.addEventListener('pointermove',event=>{if(qualitySlider.classList.contains('is-dragging'))setQualityPosition(qualityPositionFromPointer(event))});
for(const type of['pointerup','pointercancel','lostpointercapture'])qualitySlider.addEventListener(type,()=>qualitySlider.classList.remove('is-dragging'));
qualitySliderRange.addEventListener('input',()=>{stopQualityIntro();setQualityPosition(Number(qualitySliderRange.value))});
setQualityPosition(50);
const qualitySection=about.querySelector('.fc-quality-section');
const qualityShowcase=qualitySection.querySelector('.fc-quality-showcase');
const learnCraftEntry=qualitySection.querySelector('.lc-entry');
const lcEntryWrap=learnCraftEntry.querySelector('.lc-entry-wrap');
const qualityCopy=qualitySection.querySelector('.fc-quality-copy');
const qualitySource=about.querySelector('.fc-values>div:nth-child(2)');
const qualitySourceTitle=qualitySource.querySelector('p');
const qualityTitle=qualityCopy.querySelector('h2');
const qualityDesc=qualityCopy.querySelector('p');
function playQualityIntro(){
  const start=performance.now(),duration=1900;
  const step=now=>{
    const t=Math.min(1,(now-start)/duration);
    setQualityPosition(50+24*Math.sin(t*Math.PI*2)*(1-t));
    if(t<1)qualityIntroFrame=requestAnimationFrame(step);
    else qualityIntroFrame=0;
  };
  qualityIntroFrame=requestAnimationFrame(step);
}
// The "High Quality" title travels from section 2 to section 3 as two stacked layers:
// "from" matches the small grey title, "to" matches the final gradient heading. Cross-fading them avoids any pop.
const qualityHandoff=document.createElement('div');
qualityHandoff.className='fc-quality-handoff';
qualityHandoff.setAttribute('aria-hidden','true');
const handoffFrom=document.createElement('p'),handoffTo=document.createElement('p');
handoffFrom.className='fc-qh-from';handoffTo.className='fc-qh-to';
handoffFrom.textContent=handoffTo.textContent=qualityTitle.textContent;
qualityHandoff.append(handoffFrom,handoffTo);
document.body.append(qualityHandoff);
const handoffRange=document.createRange();
const textRect=element=>{handoffRange.selectNodeContents(element);return handoffRange.getBoundingClientRect()};
const storySection=about.querySelector('.fc-story');
const storyRest=[...storySection.querySelectorAll('.fc-kicker,.fc-title span,.fc-lead p,.fc-formats-heading,.fc-format-card,.fc-values>div:not(:nth-child(2)),.fc-values>div:nth-child(2) small')];
const storyRevealObserver=new IntersectionObserver(entries=>{
  for(const entry of entries){
    if(entry.isIntersecting){
      entry.target.classList.add('is-visible');
      storyRevealObserver.unobserve(entry.target);
    }
  }
},{root:document.getElementById('main'),rootMargin:'0px 0px -35% 0px',threshold:.18});
storyRevealObserver.observe(storySection);
const gl5Hero=about.querySelector('.gl5-hero');
const exBand=lcToolsSection?.querySelector('.lc-tool-band-extractor');
const tfBand=lcToolsSection?.querySelector('.lc-tool-band-timestamp');
const exRows=exBand?[...exBand.querySelectorAll('.lc-ex-row')]:[];
const exBtn=exBand?.querySelector('.lc-ex-go');
const exMeta=exBand?.querySelector('.lc-ex-meta');
const tfRows=tfBand?[...tfBand.querySelectorAll('.lc-tf-row')]:[];
const tfBtn=tfBand?.querySelector('.lc-tf-go');
const tfMeta=tfBand?.querySelector('.lc-tf-meta');
const tfDays=tfBand?[...tfBand.querySelectorAll('.lc-tf-day')]:[];
const tfByDay={
  '9':[
    {name:'Limits and Continuity',sub:'Sat 9 · Video overlay',page:'02',pb:'01'},
    {name:'One-Sided Limits',sub:'Sat 9 · Video overlay',page:'04',pb:'02'},
    {name:'Limit Laws',sub:'Sat 9 · Video overlay',page:'06',pb:'01'},
    {name:'Squeeze Theorem',sub:'Sat 9 · Video overlay',page:'08',pb:'03'},
    {name:'Infinite Limits',sub:'Sat 9 · Video overlay',page:'10',pb:'02'},
    {name:'Point Continuity',sub:'Sat 9 · Video overlay',page:'12',pb:'01'}
  ],
  '10':[
    {name:'Limits and Continuity',sub:'Sun 10 · Video overlay',page:'04',pb:'02'},
    {name:'Derivative Basics',sub:'Sun 10 · Video overlay',page:'06',pb:'01'},
    {name:'Power Rule',sub:'Sun 10 · Video overlay',page:'08',pb:'02'},
    {name:'Product Rule',sub:'Sun 10 · Video overlay',page:'10',pb:'01'},
    {name:'Chain Rule',sub:'Sun 10 · Video overlay',page:'12',pb:'03'},
    {name:'Implicit Diff.',sub:'Sun 10 · Video overlay',page:'14',pb:'02'}
  ],
  '16':[
    {name:'Riemann Sums',sub:'Sat 16 · Video overlay',page:'03',pb:'01'},
    {name:'Definite Integrals',sub:'Sat 16 · Video overlay',page:'05',pb:'02'},
    {name:'Fundamental Theorem',sub:'Sat 16 · Video overlay',page:'07',pb:'01'},
    {name:'U-Substitution',sub:'Sat 16 · Video overlay',page:'09',pb:'03'},
    {name:'Area Between Curves',sub:'Sat 16 · Video overlay',page:'11',pb:'02'},
    {name:'Average Value',sub:'Sat 16 · Video overlay',page:'13',pb:'01'}
  ]
};
const tfDayLabels={'9':'Sat 9','10':'Sun 10','16':'Sat 16'};
let exAutoPlayed=false,tfAutoPlayed=false,exTimers=[],tfTimers=[];
const clearTimers=list=>{for(const id of list)clearTimeout(id);list.length=0};
function playExtractorDemo(force){
  if(exAutoPlayed&&!force)return;
  exAutoPlayed=true;
  clearTimers(exTimers);
  for(const row of exRows)row.dataset.stage='idle';
  if(exMeta)exMeta.textContent='8306-V15 · Scanning structure…';
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){
    for(const row of exRows)row.dataset.stage='done';
    if(exMeta)exMeta.textContent='8306-V15 · 4 parts · 18 assets · 42:18';
    return;
  }
  exRows.forEach((row,index)=>{
    exTimers.push(setTimeout(()=>{
      row.dataset.stage='scan';
      exTimers.push(setTimeout(()=>{
        row.dataset.stage='done';
        if(index===exRows.length-1&&exMeta)exMeta.textContent='8306-V15 · 4 parts · 18 assets · 42:18';
      },240));
    },90+index*210));
  });
}
function renderTimestampDay(dayKey){
  const items=tfByDay[dayKey]||tfByDay['10'];
  for(const btn of tfDays){
    const active=btn.dataset.day===dayKey;
    btn.classList.toggle('is-active',active);
    btn.setAttribute('aria-pressed',String(active));
  }
  if(tfMeta)tfMeta.textContent=`8306-V15 · ${tfDayLabels[dayKey]||tfDayLabels['10']} · ${items.length} video${items.length===1?'':'s'}`;
  tfRows.forEach((row,index)=>{
    const item=items[index];
    row.hidden=!item;
    if(!item)return;
    row.querySelector('.lc-tf-name').textContent=item.name;
    row.querySelector('.lc-tf-sub').textContent=item.sub;
    const vals=row.querySelectorAll('.lc-tf-val');
    if(vals[0])vals[0].textContent=item.page;
    if(vals[1])vals[1].textContent=item.pb;
  });
}
function playTimestampDemo(force){
  if(tfAutoPlayed&&!force)return;
  tfAutoPlayed=true;
  clearTimers(tfTimers);
  const visibleRows=tfRows.filter(row=>!row.hidden);
  for(const row of visibleRows){
    row.dataset.filled='false';
    const state=row.querySelector('.lc-tf-state');
    if(state)state.textContent='Ready';
  }
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){
    for(const row of visibleRows){
      row.dataset.filled='true';
      const state=row.querySelector('.lc-tf-state');
      if(state)state.textContent='Filled';
    }
    return;
  }
  visibleRows.forEach((row,index)=>{
    tfTimers.push(setTimeout(()=>{
      row.dataset.filled='filling';
      const state=row.querySelector('.lc-tf-state');
      if(state)state.textContent='Filling…';
      tfTimers.push(setTimeout(()=>{
        row.dataset.filled='true';
        if(state){state.textContent='Filled';state.classList.remove('is-tick');void state.offsetWidth;state.classList.add('is-tick')}
      },360));
    },110+index*260));
  });
}
exBtn?.addEventListener('click',()=>playExtractorDemo(true));
tfBtn?.addEventListener('click',()=>playTimestampDemo(true));
for(const btn of tfDays){
  btn.addEventListener('click',()=>{
    renderTimestampDay(btn.dataset.day);
    playTimestampDemo(true);
  });
}
if(matchMedia('(prefers-reduced-motion: reduce)').matches){
  lcToolsSection?.classList.add('is-visible');
  playExtractorDemo(true);
  playTimestampDemo(true);
}
const gl5Section=about.querySelector('.gl5-section');
const gl5Title=gl5Section.querySelector('.gl5-title');
const gl5TitlePrefix=gl5Section.querySelector('.gl5-title-prefix');
const gl5TitleGoLive=gl5Section.querySelector('.gl5-title-golive');
const lcGoLive=learnCraftEntry.querySelector('.lc-q-em');
const lcFadeEls=[...learnCraftEntry.querySelectorAll('.lc-q-fade')];
const gl5GoLiveHandoff=document.createElement('div');
gl5GoLiveHandoff.className='gl5-golive-handoff';
gl5GoLiveHandoff.setAttribute('aria-hidden','true');
const gl5HandoffFrom=document.createElement('p'),gl5HandoffTo=document.createElement('p');
gl5HandoffFrom.className='gl5-gh-from';gl5HandoffTo.className='gl5-gh-to';
gl5HandoffFrom.textContent=gl5HandoffTo.textContent=gl5TitleGoLive.textContent;
gl5GoLiveHandoff.append(gl5HandoffFrom,gl5HandoffTo);
document.body.append(gl5GoLiveHandoff);
const gl5VariantRows=[...gl5Section.querySelectorAll('.gl5-variant-row')];
const gl5Stages=[
  {stage:'draft',label:'Draft',ms:850},
  {stage:'submit',label:'Submit as Ready',ms:1250},
  {stage:'update',label:'Update',ms:1350},
  {stage:'ready',label:'Ready',ms:0}
];
let gl5StageDone=false,gl5AnimDone=false,gl5Timers=[],gl5AutoStartTimer=0;
function clearGl5Timers(){
  for(const id of gl5Timers)clearTimeout(id);
  gl5Timers=[];
}
function setGl5RowStage(row,index){
  const item=gl5Stages[index];
  row.dataset.stage=item.stage;
  const state=row.querySelector('.gl5-state');
  state.textContent=item.label;
  state.classList.remove('is-tick');
  void state.offsetWidth;
  state.classList.add('is-tick');
}
function applyGl5Stage(index){
  for(const row of gl5VariantRows)setGl5RowStage(row,index);
}
function startGl5VariantLoop(force){
  if(gl5StageDone&&!force)return;
  if(gl5AutoStartTimer){clearTimeout(gl5AutoStartTimer);gl5AutoStartTimer=0}
  clearGl5Timers();
  gl5StageDone=true;
  gl5AnimDone=false;
  let pending=gl5VariantRows.length;
  for(const row of gl5VariantRows){
    let idx=0;
    setGl5RowStage(row,0);
    const step=()=>{
      idx+=1;
      setGl5RowStage(row,idx);
      if(idx<gl5Stages.length-1){
        const jitter=gl5Stages[idx].ms*(.6+Math.random()*.8);
        gl5Timers.push(setTimeout(step,jitter));
      }else if(--pending<=0){
        gl5AnimDone=true;
      }
    };
    gl5Timers.push(setTimeout(step,gl5Stages[0].ms*(.5+Math.random()*1.05)));
  }
}
const gl5GoBtn=gl5Section.querySelector('.gl5-go');
if(gl5GoBtn){
  gl5GoBtn.addEventListener('click',()=>{
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)startGl5VariantLoop(true);
  });
}
if(gl5Section&&matchMedia('(prefers-reduced-motion: reduce)').matches){
  gl5Section.classList.add('is-visible');
  applyGl5Stage(gl5Stages.length-1);
}
// The comparison starts after the preceding content has left the viewport, then reveals as the user scrolls.
const qualityMain=document.getElementById('main');
if(matchMedia('(prefers-reduced-motion: reduce)').matches)qualitySection.classList.add('is-static');
else{
  const lerp=(a,b,t)=>a+(b-a)*t;
  const clamp01=v=>Math.max(0,Math.min(1,v));
  const smooth=v=>{v=clamp01(v);return v*v*(3-2*v)};
  qualityCopy.style.opacity='1';qualityTitle.style.opacity='0';qualityDesc.style.opacity='0';
  let geo=null,gl5Geo=null,frame=0,introArmed=true;
  function measureQuality(){
    const cs=getComputedStyle(qualityMain);
    const padT=parseFloat(cs.paddingTop)||0,padL=parseFloat(cs.paddingLeft)||0,padB=parseFloat(cs.paddingBottom)||0;
    const stageW=qualityMain.clientWidth,stageH=Math.max(320,qualityMain.clientHeight);
    const phone=matchMedia('(max-width:760px)').matches;
    const endW=Math.min(stageW*.84,1100),endH=Math.min(stageH*.62,endW/(phone?1.4:1.9));
    const gl5GradientWidth=gl5Title.clientWidth;
    for(const part of[gl5TitlePrefix,gl5TitleGoLive]){
      part.style.setProperty('--gl5-gradient-size',`${gl5GradientWidth}px`);
      part.style.setProperty('--gl5-gradient-offset',`${-part.offsetLeft}px`);
    }
    const sourceStyle=getComputedStyle(qualitySourceTitle),titleStyle=getComputedStyle(qualityTitle);
    for(const layer of[handoffFrom,handoffTo]){layer.style.transform='none';layer.style.fontFamily=titleStyle.fontFamily}
    handoffFrom.style.fontSize=sourceStyle.fontSize;
    handoffTo.style.fontSize=titleStyle.fontSize;
    handoffTo.style.width=`${qualityTitle.getBoundingClientRect().width}px`;
    const layerMetrics=layer=>{const text=textRect(layer),box=layer.getBoundingClientRect();return{w:text.width,dx:text.left-box.left,dy:text.top+text.height/2-box.top}};
    const sourceText=textRect(qualitySourceTitle);
    // Only morph when the small title sits on one line (it can wrap in the narrow phone columns).
    const morph=!!sourceText.width&&sourceText.height<parseFloat(sourceStyle.fontSize)*1.9;
    geo={stageH,endW,endH,phone,morph,padT,padB,from:layerMetrics(handoffFrom),to:layerMetrics(handoffTo)};
    const lcGoLiveStyle=getComputedStyle(lcGoLive),gl5GoLiveStyle=getComputedStyle(gl5TitleGoLive);
    gl5HandoffFrom.style.transform='none';gl5HandoffTo.style.transform='none';
    gl5HandoffFrom.style.fontFamily=lcGoLiveStyle.fontFamily;gl5HandoffTo.style.fontFamily=gl5GoLiveStyle.fontFamily;
    gl5HandoffFrom.style.fontSize=lcGoLiveStyle.fontSize;gl5HandoffTo.style.fontSize=gl5GoLiveStyle.fontSize;
    gl5Geo={from:layerMetrics(gl5HandoffFrom),to:layerMetrics(gl5HandoffTo)};
    const s=qualitySection.style;
    s.setProperty('--q-bleed-w',`${stageW}px`);
    s.setProperty('--q-bleed-ml',`${-padL}px`);
    s.setProperty('--q-top',`${-padT}px`);
    s.setProperty('--q-stage-h',`${stageH}px`);
    s.setProperty('--q-track-h',`${Math.round(stageH*4)}px`);
    const bandGap=Math.round(Math.max(72,Math.min(128,stageH*.14)));
    const gl5BottomSpace=gl5Hero?Math.max(0,(stageH-gl5Hero.offsetHeight)/2):0;
    if(lcToolsSection){
      lcToolsSection.style.setProperty('--lc-band-gap',`${bandGap}px`);
      lcToolsSection.style.setProperty('--lc-tools-mt',`${Math.round(bandGap-gl5BottomSpace)}px`);
    }
  }
  function updateQuality(){
    frame=0;
    if(!geo||!qualitySection.offsetParent){qualityHandoff.style.visibility='hidden';gl5GoLiveHandoff.style.visibility='hidden';return}
    const top=qualitySection.getBoundingClientRect().top-qualityMain.getBoundingClientRect().top;
    const storyHeight=storySection.getBoundingClientRect().height;
    const handoffProgress=clamp01(1-top/storyHeight);
    if(top>0&&top<storyHeight){
      const progress=smooth(handoffProgress);
      const fading=geo.morph?storyRest:[...storyRest,qualitySourceTitle];
      for(const element of fading){
        element.style.transition='none';
        element.style.opacity=String(1-clamp01(progress*2));
      }
      if(geo.morph){
        const stageRect=qualityShowcase.getBoundingClientRect();
        const mainRect=qualityMain.getBoundingClientRect();
        const from=textRect(qualitySourceTitle),to=textRect(qualityTitle);
        // Where the heading will sit once the section is pinned.
        const toLeft=to.left,toCenter=to.top+to.height/2-stageRect.top+mainRect.top;
        const width=lerp(from.width,to.width,progress);
        const left=lerp(from.left,toLeft,progress),center=lerp(from.top+from.height/2,toCenter,progress);
        const place=(layer,metrics)=>{
          const scale=width/metrics.w;
          layer.style.transform=`translate3d(${(left-metrics.dx*scale).toFixed(2)}px,${(center-metrics.dy*scale).toFixed(2)}px,0) scale(${scale.toFixed(4)})`;
        };
        place(handoffFrom,geo.from);place(handoffTo,geo.to);
        handoffTo.style.opacity=smooth((progress-.3)/.55).toFixed(3);
        handoffFrom.style.opacity=(1-smooth((progress-.5)/.4)).toFixed(3);
        qualityHandoff.style.visibility='visible';
        qualitySourceTitle.style.opacity='0';
        qualityTitle.style.opacity='0';
      }else{
        qualityHandoff.style.visibility='hidden';
        qualityTitle.style.opacity=String(smooth((progress-.5)/.5));
      }
      qualityDesc.style.opacity=String(smooth((progress-.55)/.45));
    }else{
      // Pinned: the real heading sits exactly where the traveling title landed, so the swap is invisible.
      qualityHandoff.style.visibility='hidden';
      qualitySourceTitle.style.opacity='';
      for(const element of storyRest){
        element.style.opacity='';
        element.style.transition='';
      }
      const pinned=top<=0?'1':'0';
      qualityTitle.style.opacity=pinned;
      qualityDesc.style.opacity=pinned;
    }
    // Reveal the image over 0.55 viewport-heights, then clear it to expose the next section.
    const from=geo.stageH*.55;
    const p=clamp01(-top/from);
    const e=1-Math.pow(1-p,2.4);
    const revealP=clamp01((-top-from)/(geo.stageH*1.2));
    const reveal=smooth(revealP);
    const frameStyle=qualityFrame.style;
    const st=qualitySlider.style;
    frameStyle.setProperty('--q-w',`${geo.endW.toFixed(1)}px`);
    frameStyle.setProperty('--q-h',`${geo.endH.toFixed(1)}px`);
    st.setProperty('--qp',e.toFixed(3));
    frameStyle.opacity=clamp01(p*1.6).toFixed(3);
    learnCraftEntry.style.opacity=reveal.toFixed(3);
    learnCraftEntry.style.translate=`0 ${lerp(24,0,reveal).toFixed(1)}px`;
    if(p>=.995){
      frameStyle.transform='none';
      if(introArmed){
        introArmed=false;
        if(!qualitySlider.classList.contains('is-dragging'))playQualityIntro();
      }
    }else{
      const y=lerp(Math.min(geo.stageH*.42,240),0,e);
      const rot=lerp(geo.phone?13:17,0,e);
      const scale=lerp(.88,1,e);
      frameStyle.transform=`translate3d(0,${y.toFixed(1)}px,0) rotateX(${rot.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
      if(p<.3)introArmed=true;
    }
    if(revealP>0){
      const preLiftP=clamp01(revealP/.24);
      const preLift=.12*smooth(preLiftP);
      const floatP=clamp01((revealP-.24)/.76);
      const exitDistance=Math.max(.9*geo.stageH,qualityFrame.offsetTop+qualityFrame.offsetHeight-geo.padT+Math.max(geo.stageH*.08,qualityFrame.offsetWidth*.06));
      const exitLift=exitDistance/geo.stageH*Math.pow(floatP,1.2);
      const lift=geo.stageH*(preLift+exitLift);
      const drift=geo.stageH*.04*floatP,tilt=-3.2*floatP;
      const depth=90*smooth(preLiftP)*(1-.35*floatP);
      const pitch=-3.2*smooth(preLiftP)*(1-floatP),yaw=1.4*smooth(preLiftP)*(1-floatP);
      const scale=1+.075*smooth(preLiftP)-.08*floatP;
      const qualityFade=smooth(clamp01((lift/geo.stageH-.10)/.18));
      qualityTitle.style.opacity=String(1-qualityFade);
      qualityDesc.style.opacity=String(1-qualityFade);
      frameStyle.transform=`translate3d(${drift.toFixed(1)}px,${(-lift).toFixed(1)}px,${depth.toFixed(1)}px) rotateX(${pitch.toFixed(2)}deg) rotateY(${yaw.toFixed(2)}deg) rotateZ(${tilt.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
    }
    const gl5From=geo.stageH*1.95;
    const gl5Progress=clamp01((-top-gl5From)/(geo.stageH*1.05));
    const lcFade=gl5Progress>0?String(1-smooth(gl5Progress/.42)):'1';
    for(const el of lcFadeEls)el.style.opacity=lcFade;
    learnCraftEntry.style.setProperty('--lc-grid-opacity',lcFade);
    gl5Section.classList.toggle('is-visible',gl5Progress>=.22);
    gl5Section.classList.toggle('is-live-ready',gl5Progress>=1);
    gl5Section.style.pointerEvents=gl5Progress>=1?'auto':'none';
    if(gl5Progress>=1&&!gl5StageDone&&!gl5AutoStartTimer){
      gl5AutoStartTimer=setTimeout(()=>{gl5AutoStartTimer=0;startGl5VariantLoop(false)},350);
    }
    if(gl5Progress>0&&gl5Progress<1&&gl5Geo){
      const p45=smooth(gl5Progress);
      const from=textRect(lcGoLive),to=textRect(gl5TitleGoLive);
      if(from.width>0&&to.width>0){
        const width=lerp(from.width,to.width,p45);
        const left=lerp(from.left,to.left,p45),center=lerp(from.top+from.height/2,to.top+to.height/2,p45);
        const placeGoLive=(layer,metrics)=>{
          const scale=width/metrics.w;
          layer.style.transform=`translate3d(${(left-metrics.dx*scale).toFixed(2)}px,${(center-metrics.dy*scale).toFixed(2)}px,0) scale(${scale.toFixed(4)})`;
        };
        placeGoLive(gl5HandoffFrom,gl5Geo.from);placeGoLive(gl5HandoffTo,gl5Geo.to);
        gl5HandoffTo.style.opacity=smooth((p45-.2)/.6).toFixed(3);
        gl5HandoffFrom.style.opacity=(1-smooth((p45-.35)/.5)).toFixed(3);
        gl5GoLiveHandoff.style.visibility='visible';
        lcGoLive.style.opacity='0';
        gl5TitleGoLive.style.opacity='0';
      }
    }else{
      gl5GoLiveHandoff.style.visibility='hidden';
      lcGoLive.style.opacity=gl5Progress>=1?'0':'';
      gl5TitleGoLive.style.opacity=gl5Progress>=1?'1':'0';
    }
    const mainTop=qualityMain.getBoundingClientRect().top;
    const scrollBottom=qualityMain.scrollHeight-qualityMain.clientHeight-qualityMain.scrollTop;
    for(const band of[exBand,tfBand]){
      if(!band)continue;
      const bandTop=band.getBoundingClientRect().top-mainTop;
      const rawP=clamp01((geo.stageH*.96-bandTop)/(geo.stageH*.52));
      const easeP=band===tfBand&&scrollBottom<=8?1:1-Math.pow(1-rawP,2.5);
      band.style.setProperty('--band-p',easeP.toFixed(3));
      if(band===exBand&&easeP>=.82&&!exAutoPlayed)playExtractorDemo(false);
      if(band===tfBand&&easeP>=.82&&!tfAutoPlayed)playTimestampDemo(false);
    }
  }
  const scheduleQuality=()=>{if(!frame)frame=requestAnimationFrame(updateQuality)};
  function getQualityLockNegTop(){
    if(!geo||!qualitySection.offsetParent)return null;
    if(introArmed||qualityIntroFrame)return Math.ceil(geo.stageH*.55);
    if(!gl5AnimDone)return Math.ceil(geo.stageH*3)+1;
    return null;
  }
  function clampQualityScroll(){
    const lockNegTop=getQualityLockNegTop();
    if(lockNegTop===null)return false;
    const top=qualitySection.getBoundingClientRect().top-qualityMain.getBoundingClientRect().top;
    const negTop=-top;
    if(negTop>lockNegTop){
      qualityMain.scrollTop=Math.max(0,qualityMain.scrollTop-(negTop-lockNegTop));
      return true;
    }
    return false;
  }
  qualityMain.addEventListener('wheel',event=>{
    if(event.deltaY<=0)return;
    const lockNegTop=getQualityLockNegTop();
    if(lockNegTop===null)return;
    const top=qualitySection.getBoundingClientRect().top-qualityMain.getBoundingClientRect().top;
    const negTop=-top;
    const dy=event.deltaMode===1?event.deltaY*16:event.deltaMode===2?event.deltaY*geo.stageH:event.deltaY;
    if(negTop>=lockNegTop-.5){
      event.preventDefault();
      if(negTop>lockNegTop){
        qualityMain.scrollTop=Math.max(0,qualityMain.scrollTop-(negTop-lockNegTop));
        updateQuality();
      }
    }else if(negTop+dy>lockNegTop){
      event.preventDefault();
      qualityMain.scrollTop+=lockNegTop-negTop;
      updateQuality();
    }
  },{passive:false});
  qualityMain.addEventListener('scroll',()=>{
    if(clampQualityScroll())updateQuality();
    else scheduleQuality();
  },{passive:true});
  const remeasure=()=>{measureQuality();scheduleQuality()};
  addEventListener('resize',remeasure,{passive:true});
  if('ResizeObserver' in window)new ResizeObserver(remeasure).observe(qualityMain);
  new MutationObserver(remeasure).observe(about,{attributes:true,attributeFilter:['class']});
  remeasure();
}
const scrollHint=document.getElementById('scroll-hint');
let scrollHintFrame=0,scrollHintBest=null;
// The boxes that can scroll sit right at the top of the page structure, so they are picked directly. A document-wide querySelectorAll here
// walked every node of a big Canvas Extractor result (about 20 ms) on every scroll frame.
function scrollHintCandidates(){
  const list=[document.scrollingElement,pageScroller];
  for(const page of pageScroller.children)if(page.classList.contains('page')&&page.classList.contains('on'))list.push(page);
  for(const view of main.children){
    if(!view.classList.contains('view')||!view.classList.contains('on'))continue;
    list.push(view);
    for(const layout of view.children)if(layout.classList.contains('tool-layout'))for(const part of layout.children)if(part.classList.contains('tool')||part.classList.contains('tool-guide'))list.push(part);
  }
  list.push(document.getElementById('tool-nav'),navList);
  return list;
}
function updateScrollHint(){
  scrollHintFrame=0;
  const elements=scrollHintCandidates();
  let best=null,bestArea=0;
  for(const element of elements){
    if(!(element instanceof HTMLElement)||element.clientHeight<80||element.scrollHeight-element.clientHeight<24)continue;
    const bounds=element.getBoundingClientRect();
    if(bounds.bottom<=0||bounds.top>=innerHeight||bounds.right<=0||bounds.left>=innerWidth)continue;
    const style=getComputedStyle(element);
    if(element!==document.scrollingElement&&!['auto','scroll'].includes(style.overflowY))continue;
    const area=Math.min(bounds.width,innerWidth)*Math.min(bounds.height,innerHeight);
    if(area>=bestArea){best=element;bestArea=area}
  }
  scrollHintBest=best;
  if(!best||best.scrollTop>6){scrollHint.classList.remove('visible');return}
  const bounds=best.getBoundingClientRect();
  const left=Math.max(100,Math.min(innerWidth-100,bounds.left+bounds.width/2));
  const top=Math.max(12,Math.min(innerHeight-36,bounds.bottom-36));
  scrollHint.style.left=`${left}px`;
  scrollHint.style.top=`${top}px`;
  scrollHint.classList.add('visible');
}
function scheduleScrollHint(){
  if(!scrollHintFrame)scrollHintFrame=requestAnimationFrame(updateScrollHint);
}
document.addEventListener('scroll',event=>{
  const target=event.target===document?document.scrollingElement:event.target;
  if(scrollHintBest){
    if(target!==scrollHintBest)return;   // another box scrolled: that cannot change which box is the main scroller
    if(scrollHintBest.scrollTop>6){if(scrollHint.classList.contains('visible'))scrollHint.classList.remove('visible');return}
  }
  scheduleScrollHint();
},{passive:true,capture:true});
addEventListener('resize',scheduleScrollHint,{passive:true});
new MutationObserver(scheduleScrollHint).observe(document.getElementById('main'),{subtree:true,childList:true,attributes:true,attributeFilter:['class','hidden','open']});
scheduleScrollHint();

loadAnalytics(); track('app/start','App start');
if(typeof requestIdleCallback!=='undefined'){requestIdleCallback(()=>topdf.prepare(),{timeout:2500})}else{setTimeout(()=>topdf.prepare(),1200)}
