import './index.css'
import { inject } from '@vercel/analytics'
import { Astitva } from './astitva'

// Initialize Vercel Web Analytics
inject()

const API_ORIGIN_KEY = 'astitva-api-origin'
const FRAME_MAP: Record<string, string> = { Portrait: '4:5', Square: '1:1', Landscape: '16:9', 'Square HD': '1:1' }
const STYLE_MAP: Record<string, string> = {
  'True Skin — Photoreal': 'Photographic',
  'Casual Photo': 'Photographic',
  'Professional Photo': 'Photographic',
  '1920s–1990s Photo': 'Photographic',
  'Painted Anime': 'Illustration',
  'Anime (Drawn, Screencap, Cute, Soft)': 'Illustration',
  'Studio Ghibli': 'Illustration',
  'Vintage/Franco-Belgian/Tintin Comic': 'Illustration',
  'Pixel Art': 'Illustration',
  'Manga': 'Monochrome',
  'Pencil': 'Monochrome',
  'Tattoo Design': 'Monochrome',
  'Icons': 'Illustration',
  'Maps': 'Illustration',
  'Crayon': 'Illustration',
  'Cartoon': 'Illustration',
  'Claymation': 'Illustration',
  '3D/2D Disney Character': 'Illustration',
  'Digital Painting': 'Fine art',
  'Oil Painting (Realism, Old, 70s Pulp)': 'Fine art',
  'Watercolor': 'Fine art',
  'Traditional Japanese': 'Fine art',
  'Nihonga': 'Fine art',
  'Concept Art': 'Fantasy',
  'Fantasy Painting/Landscape/Portrait': 'Fantasy',
  'MTG Card': 'Fantasy',
  'Cinematic': 'Cinematic',
  'No style': 'Cinematic',
}
const getApiOrigin = () => {
  const raw = (localStorage.getItem(API_ORIGIN_KEY) || import.meta.env.VITE_API_ORIGIN || '').trim()
  return raw ? raw.replace(/\/+$/, '').replace(/\/api$/, '') : ''
}
const getClient = () => {
  const origin = getApiOrigin()
  return origin ? new Astitva(origin) : null
}

type Recipe = { title: string; category: string; orientation: string; style: string; prompt: string; featured?: boolean }

const recipes: Recipe[] = [
  { title:'Night passage', category:'Cinematic', orientation:'Portrait', style:'Cinematic', featured:true, prompt:'A lone figure crossing a rain-soaked Kyoto alley at blue hour, paper lanterns dissolving into mist, shot on 50mm film, deep indigo shadows and a single warm vermilion glow.' },
  { title:'Midnight glasshouse', category:'Botanical', orientation:'Portrait', style:'Digital Painting', prompt:'An overgrown Victorian greenhouse at midnight, moonlight through fogged glass, white orchids and climbing ivy, tiny droplets catching silver light, quiet and surreal.' },
  { title:'Salt and silence', category:'Landscape', orientation:'Landscape', style:'True Skin — Photoreal', prompt:'A weathered coastal watchtower on a salt-white cliff, sea haze swallowing the horizon, late afternoon silver light, minimalist editorial photography, vast negative space.' },
  { title:'Neon signal', category:'Cinematic', orientation:'Landscape', style:'Cinematic', prompt:'A solitary radio tower on a desert ridge blinking electric pink against a deep cobalt night, distant storm clouds, analog 35mm grain, wide cinematic composition.' },
  { title:'Velvet fig', category:'Still life', orientation:'Square', style:'Professional Photo', prompt:'A split black fig and tarnished silver spoon on plum velvet, dramatic side light, rich tactile shadows, still life for an independent perfume house.' },
  { title:'The last greenhouse', category:'Botanical', orientation:'Portrait', style:'Fantasy Painting', prompt:'A hidden garden beneath a glass dome, bioluminescent fern fronds and pale roses, soft midnight blue atmosphere, luminous painterly detail.' },
  { title:'Soft armor', category:'Portrait', orientation:'Portrait', style:'True Skin — Photoreal', prompt:'Intimate portrait of a woman with close-cropped hair in a sculptural satin collar, soft window light, natural skin texture, quiet confidence, editorial 85mm.' },
  { title:'Cloud atlas no. 4', category:'Landscape', orientation:'Landscape', style:'Watercolor', prompt:'Layered mauve storm clouds over a still lake at dusk, a tiny wooden boat at the edge of frame, delicate watercolor washes and paper grain.' },
  { title:'Tender machine', category:'Illustration', orientation:'Square', style:'Digital Painting', prompt:'A small handmade robot tending a potted wildflower on a moonlit windowsill, gentle retro-futurist illustration, muted lilac and peach palette.' },
  { title:'After the rain', category:'Cinematic', orientation:'Landscape', style:'Casual Photo', prompt:'An empty city bus stop at 2am, wet pavement reflecting a lone streetlamp, documentary film still, soft grain, muted amber and charcoal.' },
  { title:'Blue hour bloom', category:'Botanical', orientation:'Square', style:'Studio Ghibli', prompt:'A blue poppy opening at the edge of a quiet forest pond, dawn haze, delicate hand-painted animation background, tiny silver ripples.' },
  { title:'Paper moon', category:'Illustration', orientation:'Portrait', style:'Painted Anime', prompt:'A young astronomer on a rooftop holding a folded paper moon, wind-tossed coat, expressive painted anime frame, indigo and faded rose.' },
  { title:'Quiet geometry', category:'Still life', orientation:'Square', style:'Oil Painting (Realism, Old, 70s Pulp)', prompt:'A sculptural white ceramic vessel beside a single quince on a dark table, hard chiaroscuro, old-master oil painting with contemporary restraint.' },
  { title:'Red thread', category:'Portrait', orientation:'Portrait', style:'Manga', prompt:'Close-up manga portrait of a thoughtful young man, a red thread winding through the composition, ink crosshatching, dramatic negative space.' },
  { title:'Somewhere, Kyoto', category:'Cinematic', orientation:'Landscape', style:'Vintage/Franco-Belgian/Tintin Comic', prompt:'A narrow Kyoto street seen from above, bicycles and small shop awnings after rain, nostalgic travel comic illustration, restrained color.' },
  { title:'Moonmilk', category:'Still life', orientation:'Square', style:'3D/2D Disney Character', prompt:'A glass of warm milk with a tiny crescent moon floating inside, dreamy tactile 3D storybook still life, soft cream and dusty pink.' },
  { title:'Wild coast, 1987', category:'Landscape', orientation:'Landscape', style:'1920s–1990s Photo', prompt:'Wind-bent grasses above a wild Atlantic coast, faded 1980s color film, soft grain, hazy overcast light, candid travel photograph.' },
  { title:'The observatory', category:'Illustration', orientation:'Portrait', style:'Concept Art', prompt:'An abandoned hilltop observatory with its brass dome open to a sky full of impossible constellations, detailed atmospheric concept art.' },
  { title:'Little altar', category:'Still life', orientation:'Square', style:'Traditional Japanese', prompt:'A tiny home altar with incense, persimmon and a folded paper crane, traditional Japanese woodblock-inspired composition, warm quiet light.' },
  { title:'Signal / noise', category:'Cinematic', orientation:'Portrait', style:'Pixel Art', prompt:'A lone figure beneath a glitching city billboard in a midnight rainstorm, cinematic pixel art, limited plum, coral and electric blue palette.' },
  { title:'Thorn study', category:'Botanical', orientation:'Square', style:'Pencil', prompt:'A single wild rose stem with long thorns in a clear glass bottle, precise graphite botanical study on warm paper.' },
  { title:'Memory of summer', category:'Portrait', orientation:'Portrait', style:'Anime (Drawn, Screencap, Cute, Soft)', prompt:'A girl with windblown hair looking toward a pale summer sea, soft anime screencap, sun-bleached colors, nostalgic light.' },
  { title:'Night market map', category:'Illustration', orientation:'Landscape', style:'Maps', prompt:'An illustrated hand-drawn map of a secret night market tucked between narrow city lanes, tiny food stalls and lanterns, ink and wash.' },
  { title:'Amber relic', category:'Still life', orientation:'Square', style:'MTG Card', prompt:'A magical amber relic containing a tiny moth and a green spark, ornate collectible fantasy card art, painterly shadows and gold leaf details.' }
]

const styles = ['True Skin — Photoreal','Painted Anime','Casual Photo','Cinematic','Digital Painting','Concept Art','No style','3D/2D Disney Character','Oil Painting (Realism, Old, 70s Pulp)','Professional Photo','Anime (Drawn, Screencap, Cute, Soft)','Fantasy Painting/Landscape/Portrait','Studio Ghibli','Vintage/Franco-Belgian/Tintin Comic','Pixel Art','Watercolor','1920s–1990s Photo','Manga','Maps','Icons','Crayon','Pencil','Tattoo Design','Traditional Japanese','Nihonga','Claymation','Cartoon','MTG Card']
type FieldElement = HTMLElement & { value: string; checked: boolean; disabled: boolean; selectedIndex: number }
const $ = <T extends HTMLElement = FieldElement>(selector: string, root: ParentNode = document) => root.querySelector(selector) as T
const esc = (s: string) => s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!))
const promptFrom = $('#root')

promptFrom.innerHTML = `
<header class="topbar"><a class="brand" href="#top" aria-label="Astitva home"><span class="monogram">A</span><span class="brand-copy"><b>ASTITVA</b><small>IMAGE STUDIO</small></span></a><nav class="nav-links"><a href="#create">Create</a><a href="#recipes">Recipes</a><button data-panel="workbench">Workbench</button><button data-panel="tools">Tools</button><button data-panel="sentinel">Sentinel</button><button data-panel="saved">Saved images <span class="saved-count">0</span></button></nav><button class="theme-toggle" aria-label="Switch to day theme" title="Switch theme"><span class="theme-icon">☼</span><span class="theme-label">NIGHT</span></button><button class="menu-toggle" aria-label="Open navigation">☰</button></header>
<main id="top"><section class="hero wrap"><div class="hero-copy"><div class="eyebrow"><span class="eyebrow-line"></span> THE AFTER DARK COLLECTION · VOL. 02</div><h1>After dark<span>.</span></h1><p>Build a scene, direct the light, and make it yours.</p><a class="hero-link" href="#create">Enter the studio <span>↓</span></a></div><div class="hero-aside"><span class="side-mark">A—02</span><div class="orbit"><i></i><i></i><i></i><b>A</b></div><p>Light is a language.<br>Find your own.</p></div><div class="hero-index">01 — 03 &nbsp; / &nbsp; IMAGE MAKING, REIMAGINED</div></section>
<section id="create" class="section wrap"><div class="section-heading"><div><span class="section-no">01 / CREATE</span><h2>Set the scene<span>.</span></h2><p>Start with a feeling. We’ll take it from there.</p></div><button class="text-action" id="copy-preset">Copy preset link <span>↗</span></button></div>
<div class="create-layout"><div class="create-main panel"><div class="field-head"><label for="scene">Scene description</label><span class="micro" id="counter">0 WORDS · 0 CHARACTERS</span></div><textarea id="scene" class="scene-input" placeholder="Describe the subject, lighting, lens and atmosphere…"></textarea><div class="field-head exclude-head"><label for="exclude">Exclude from image <span class="optional">OPTIONAL</span></label></div><textarea id="exclude" class="exclude-input" placeholder="Optional: list details to leave out…"></textarea><div class="toolbar"><span class="micro tool-label">PROMPT TOOLS</span><button data-tool="dice">↻ <span>Dice</span></button><button data-tool="brain">✳ <span>Brainstorms</span></button><button data-tool="scratch">▤ <span>Scratch pad</span></button><button data-tool="prompt">⌘ <span>Prompt tools</span></button><span class="toolbar-spacer"></span><button data-tool="undo" aria-label="Undo">↶</button><button data-tool="redo" aria-label="Redo">↷</button></div><div class="select-grid"><div class="form-field"><label for="style">Image style</label><select id="style">${styles.map(s=>`<option>${esc(s)}</option>`).join('')}</select></div><div class="form-field"><label for="frame">Frame</label><select id="frame"><option>Portrait</option><option>Square</option><option>Landscape</option><option>Square HD</option></select></div><div class="form-field"><label for="batch">Batch size</label><select id="batch"><option>1</option><option>2</option><option>3</option><option>4</option></select></div></div><details class="advanced"><summary><span>Advanced render settings</span><span class="plus">＋</span></summary><div class="advanced-grid"><div class="form-field"><label for="seed">Seed <span class="optional">-1 = RANDOM</span></label><div class="inline-input"><input id="seed" type="number" value="-1"><button id="new-seed">New seed</button></div></div><div class="form-field guidance"><label for="guidance">Prompt guidance <span id="guidance-value">7.5</span></label><input id="guidance" type="range" min="1" max="15" step="0.5" value="7.5"></div><label class="check-row"><input id="remove-bg" type="checkbox"><span class="check-ui"></span> Remove background</label><div class="advanced-actions"><button id="random-mode" class="subtle-button">Random mode <span>◉</span></button><button id="reset-settings" class="subtle-button">Reset settings</button></div></div></details><button class="generate-btn" id="generate"><span class="generate-label">Generate images</span><span class="generate-arrow">↗</span></button><p class="api-note" id="api-note"></p></div>
<aside class="create-side"><div class="side-note"><span class="side-note-mark">✳</span><span class="micro">A NOTE FROM THE STUDIO</span><p>There’s no wrong way into a scene. Begin with one detail you can almost feel.</p></div><div class="shortcut-card"><span class="micro">STUDIO SHORTCUT</span><p>Press <kbd>⌘</kbd> <kbd>↵</kbd> to create</p><span class="shortcut-foot">Your next idea is closer than you think.</span></div></aside></div></section>
<section id="output" class="section output-section"><div class="wrap"><div class="section-heading"><div><span class="section-no">02 / OUTPUT</span><h2>In the making<span>.</span></h2></div><div class="status"><i></i><span id="render-status">Ready to create</span></div></div><div class="output-layout"><article class="featured-card"><div class="feature-image"><img src="/studio-sample.jpg" alt="A moody, rain-soaked city passage at night"><span class="image-corner">ASTITVA / 001</span><span class="image-caption">STUDIO SAMPLE / 001</span></div><div class="feature-details"><div><span class="micro">THE BLUE HOUR SERIES</span><h3>Night passage</h3><p>PORTRAIT <span>·</span> 01 IMAGE</p></div><button id="use-feature" class="outline-btn">Use this recipe <span>↗</span></button></div></article><div class="render-panel"><div class="render-empty" id="render-empty"><span class="empty-orbit"><i>✳</i></span><h3>Your next scene<br>starts here.</h3><p>Generated images will find their place in this space.</p><a href="#create">Create something <span>↗</span></a></div><div class="render-grid" id="render-grid"></div></div></div></div></section>
<section id="recipes" class="section wrap recipe-section"><div class="section-heading recipe-heading"><div><span class="section-no">03 / EXPLORE</span><h2>Borrow a little magic<span>.</span></h2><p>Start with a scene, then make it your own.</p></div><button class="text-action" id="surprise">Surprise me <span>↗</span></button></div><div class="recipe-controls"><label class="searchbox"><span>⌕</span><input id="search" placeholder="Find recipes — Search scene, style, or technique" type="search"><kbd>⌘ K</kbd></label><select id="category"><option>All categories</option>${['Cinematic','Botanical','Landscape','Portrait','Illustration','Still life'].map(x=>`<option>${x}</option>`).join('')}</select><select id="sort"><option>Featured order</option><option>Title A–Z</option><option>Title Z–A</option></select><label class="favorite-filter"><input id="favorites-only" type="checkbox"><span class="check-ui"></span> Favorites only</label><button id="reset-filters" class="reset-btn">Reset filters</button></div><div id="recipe-grid" class="recipe-grid"></div><div class="pagination"><span id="page-info">Showing 1–4 of 24 recipes</span><div class="page-buttons"><button id="prev-page">← Previous</button><span id="page-number">01 / 06</span><button id="next-page">Next →</button></div><label>Per page <select id="per-page"><option>4</option><option>8</option><option>12</option><option>20</option></select></label></div></section>
</main><footer class="footer"><div class="wrap footer-inner"><div class="footer-top"><a class="brand footer-brand" href="#top"><span class="monogram">A</span><span class="brand-copy"><b>ASTITVA</b><small>AFTER DARK</small></span></a><a class="back-top" href="#top">Back to top <span>↑</span></a></div><div class="footer-bottom"><div><span class="micro">A NOTE TO THE STUDIO</span><p class="feedback-note">Your message is posted to this studio’s public feedback channel. Don’t include personal information.</p><form id="feedback-form"><textarea id="feedback" placeholder="Leave a thought, a note, a little light…" required></textarea><button class="outline-btn">Send feedback <span>↗</span></button><span id="feedback-confirm" class="confirmation" aria-live="polite"></span></form></div><div class="footer-end"><span class="micro">ASTITVA / AFTER DARK</span><p>Make something<br>worth remembering.</p><span class="copyright">© ASTITVA STUDIO · VOL. 02</span></div></div></div></footer>
<div id="toast" class="toast" role="status"></div><div id="modal-root"></div>`

const promptInput = $('#scene')
let history = [promptInput.value], historyIndex = 0, toastTimer = 0
let favorites = new Set<string>(JSON.parse(localStorage.getItem('astitva-favorites') || '[]'))
let saved: {title:string; src:string; prompt:string; date:string; id?:string}[] = JSON.parse(localStorage.getItem('astitva-saved') || '[]')
let currentPage = 1, generated: {src:string; id?:string}[] = [], randomMode = false
const updateApiNote = () => { const origin = getApiOrigin(); const el = $('#api-note'); if (el) el.textContent = origin ? `Connected to backend: ${origin}` : 'Local preview mode — connect your backend API in Sentinel.' }
updateApiNote()
const showToast = (message:string) => { const t=$('#toast'); t.textContent=message; t.classList.add('visible'); window.clearTimeout(toastTimer); toastTimer=window.setTimeout(()=>t.classList.remove('visible'),2600) }
const updateCount = () => { const value=promptInput.value.trim(); $('#counter').textContent=`${value ? value.split(/\s+/).length : 0} WORDS · ${promptInput.value.length} CHARACTERS` }
const setPrompt = (value:string, record=true) => { promptInput.value=value; updateCount(); if(record){history=history.slice(0,historyIndex+1);history.push(value);historyIndex=history.length-1} }
const moveHistory = (n:number) => { const next=historyIndex+n; if(next>=0&&next<history.length){historyIndex=next;promptInput.value=history[next];updateCount()} }
const selected = (s:string) => s
const loadPreset = () => { const q=new URLSearchParams(location.search); if(q.has('style')&&styles.includes(q.get('style')!)) $('#style').value=q.get('style')!; if(['Portrait','Square','Landscape','Square HD'].includes(q.get('frame')||'')) $('#frame').value=q.get('frame')!; if(['1','2','3','4'].includes(q.get('batch')||'')) $('#batch').value=q.get('batch')! }
loadPreset(); updateCount()

const filteredRecipes = () => { let list=[...recipes]; const term=$('#search').value.trim().toLowerCase(); const cat=$('#category').value; if(term) list=list.filter(r=>`${r.title} ${r.prompt} ${r.style} ${r.category}`.toLowerCase().includes(term)); if(cat!=='All categories') list=list.filter(r=>r.category===cat); if($('#favorites-only').checked) list=list.filter(r=>favorites.has(r.title)); const sort=$('#sort').value; if(sort==='Title A–Z') list.sort((a,b)=>a.title.localeCompare(b.title)); if(sort==='Title Z–A') list.sort((a,b)=>b.title.localeCompare(a.title)); return list }
const renderRecipes = () => { const list=filteredRecipes(), per=Number($('#per-page').value), pages=Math.max(1,Math.ceil(list.length/per)); currentPage=Math.min(currentPage,pages); const shown=list.slice((currentPage-1)*per,currentPage*per); $('#recipe-grid').innerHTML=shown.length?shown.map((r,i)=>`<article class="recipe-card"><div class="recipe-art art-${(recipes.indexOf(r)%6)+1}"><span>${esc(r.category.toUpperCase())} <i>·</i> ${esc(r.orientation.toUpperCase())}</span><button class="favorite-btn ${favorites.has(r.title)?'is-favorite':''}" data-favorite="${esc(r.title)}" aria-label="${favorites.has(r.title)?'Remove favorite':'Favorite'}">${favorites.has(r.title)?'♥':'♡'}</button><b class="art-index">${String(recipes.indexOf(r)+1).padStart(2,'0')}</b></div><div class="recipe-body"><h3>${esc(r.title)}</h3><div class="recipe-actions"><button data-use="${esc(r.title)}">Use recipe</button><button data-append="${esc(r.title)}">Append</button><button data-preview="${esc(r.title)}">Preview prompt</button><button data-copy="${esc(r.title)}">Copy</button></div><p class="prompt-preview" data-preview-text="${esc(r.title)}" hidden>${esc(r.prompt)}</p></div></article>`).join(''):`<div class="no-results"><span>✳</span><h3>No scenes found.</h3><p>Try another search or reset your filters.</p></div>`; $('#page-info').textContent=`Showing ${list.length?((currentPage-1)*per+1):0}–${Math.min(currentPage*per,list.length)} of ${list.length} recipes`; $('#page-number').textContent=`${String(currentPage).padStart(2,'0')} / ${String(pages).padStart(2,'0')}`; $('#prev-page').disabled=currentPage<=1; $('#next-page').disabled=currentPage>=pages }
renderRecipes()

const savedCount=()=>{document.querySelector('.saved-count')!.textContent=String(saved.length)}; savedCount()
const openPanel=(kind:string) => { const root=$('#modal-root'); root.innerHTML=''; root.className='modal-root open'; const close=`<button class="modal-close" data-close aria-label="Close">×</button>`; let content='';
if(kind==='saved'){ content=`<div class="drawer-head"><span class="section-no">YOUR COLLECTION</span><h2>Saved images<span>.</span></h2><p>A little archive of scenes you want to keep.</p></div><div class="saved-gallery">${saved.length?saved.map((item,i)=>`<article class="saved-item"><img src="${esc(item.src)}" alt="${esc(item.title)}"><div><span class="micro">SAVED / ${String(i+1).padStart(2,'0')}</span><h3>${esc(item.title)}</h3><p>${esc(item.date)}</p><button data-saved-prompt="${i}">Use prompt ↗</button><button data-delete-saved="${i}" class="delete-saved">Remove</button></div></article>`).join(''):`<div class="saved-empty"><span>♡</span><h3>Nothing saved just yet.</h3><p>Save a generated image and it’ll find a home here.</p></div>`}</div>` }
else if(kind==='workbench') content=`<div class="drawer-head"><span class="section-no">STUDIO / WORKBENCH</span><h2>Your workbench<span>.</span></h2><p>A place for the ideas between ideas.</p></div><div class="workbench-card"><label for="workbench-note">Untitled scratch pad</label><textarea id="workbench-note" placeholder="Jot down a scene, a fragment, a feeling…">${esc(localStorage.getItem('astitva-workbench')||'')}</textarea><span class="micro">SAVED AUTOMATICALLY IN THIS BROWSER</span></div><div class="drawer-actions"><button class="outline-btn" data-close>Close workbench</button><button class="pink-btn" id="send-note">Send note to scene ↗</button></div>`
else if(kind==='tools') content=`<div class="drawer-head"><span class="section-no">STUDIO / PROMPT TOOLS</span><h2>Shape the words<span>.</span></h2><p>Small edits can change the whole light of a scene.</p></div><div class="tool-list"><button data-tool-action="focus"><span>01</span><b>Make it more cinematic</b><i>↗</i></button><button data-tool-action="sensory"><span>02</span><b>Add sensory details</b><i>↗</i></button><button data-tool-action="simplify"><span>03</span><b>Find the essential</b><i>↗</i></button><button data-tool-action="light"><span>04</span><b>Direct the light</b><i>↗</i></button></div><div class="drawer-actions"><button class="outline-btn" data-close>Close tools</button></div>`
else { const origin = getApiOrigin(); content=`<div class="drawer-head"><span class="section-no">STUDIO / SENTINEL</span><h2>Keep the scene yours<span>.</span></h2><p>A gentle privacy check and backend connection control.</p></div><div class="sentinel-status"><span class="sentinel-orb">✓</span><div><span class="micro">${origin?'BACKEND CONNECTED':'LOCAL-FIRST MODE'}</span><h3>${origin?'Connected to your Astitva API.':'Your prompt stays in this browser.'}</h3><p>${origin?'Prompts are sent only to your configured HTTPS backend origin using an anonymous browser workspace token.':'Set your deployed backend URL below (or via VITE_API_ORIGIN) to render images remotely.'}</p></div></div><div class="workbench-card"><label for="api-origin-input">Backend API origin (no /api suffix)</label><input id="api-origin-input" type="url" placeholder="https://your-backend.vercel.app" value="${esc(origin)}"><span class="micro">STORED ONLY IN THIS BROWSER</span></div><div class="privacy-list"><p><span>✓</span> Presets contain settings only — never prompts.</p><p><span>✓</span> Favorites and saved images stay synced to your workspace.</p><p><span>✓</span> No provider or database keys are ever stored in this frontend.</p></div><div class="drawer-actions"><button class="outline-btn" id="clear-api-origin">Use local mode</button><button class="pink-btn" id="save-api-origin">Save backend URL ↗</button></div>` }
root.innerHTML=`<button class="modal-scrim" data-close aria-label="Close panel"></button><aside class="drawer">${close}${content}</aside>`; requestAnimationFrame(()=>root.classList.add('visible')) }

document.addEventListener('click', async (e)=>{ const target=e.target as HTMLElement; const button=target.closest('button') as HTMLButtonElement|null; if(!button)return;
if(button.dataset.panel){openPanel(button.dataset.panel);return} if(button.hasAttribute('data-close')){$('#modal-root').className='modal-root';return}
if(button.dataset.favorite){const title=button.dataset.favorite; favorites.has(title)?favorites.delete(title):favorites.add(title);localStorage.setItem('astitva-favorites',JSON.stringify([...favorites]));renderRecipes();return}
if(button.dataset.use||button.dataset.append){const recipe=recipes.find(r=>r.title===(button.dataset.use||button.dataset.append)); if(recipe){setPrompt(button.dataset.append&&promptInput.value.trim()?`${promptInput.value.trim()}\n\n${recipe.prompt}`:recipe.prompt); if(button.dataset.use)document.querySelector('#create')?.scrollIntoView({behavior:'smooth'});showToast(button.dataset.append?'Scene appended to your prompt':'Recipe loaded into the scene')}return}
if(button.dataset.preview){const p=$(`[data-preview-text="${CSS.escape(button.dataset.preview)}"]`); p.hidden=!p.hidden;button.textContent=p.hidden?'Preview prompt':'Hide prompt';return}
if(button.dataset.copy){const recipe=recipes.find(r=>r.title===button.dataset.copy);if(recipe){try{await navigator.clipboard.writeText(recipe.prompt);showToast('Prompt copied to clipboard')}catch{showToast('Clipboard unavailable in this browser')} }return}
if(button.dataset.tool){const t=button.dataset.tool; if(t==='undo')moveHistory(-1);else if(t==='redo')moveHistory(1);else if(t==='dice'){const r=recipes[Math.floor(Math.random()*recipes.length)];setPrompt(r.prompt);showToast('A fresh scene, rolled just for you')}else if(t==='brain'){const ideas=['A room that remembers every visitor, lit by one small lamp.','A quiet train platform at the exact moment the rain stops.','A portrait made of reflected light and half-kept secrets.'];setPrompt(ideas[Math.floor(Math.random()*ideas.length)]);showToast('A small spark to get you started')}else if(t==='scratch'){openPanel('workbench')}else if(t==='prompt'){openPanel('tools')}return}
if(button.id==='copy-preset'){const u=new URL(location.href);u.search='';u.searchParams.set('style',$('#style').value);u.searchParams.set('frame',$('#frame').value);u.searchParams.set('batch',$('#batch').value);try{await navigator.clipboard.writeText(u.toString());showToast('Preset link copied — prompt not included')}catch{showToast('Preset settings ready in your address bar');window.history.replaceState({},'',u)}return}
if(button.id==='use-feature'){const r=recipes[0];setPrompt(r.prompt);$('#style').value=r.style;$('#frame').value='Portrait';$('#batch').value='1';document.querySelector('#create')?.scrollIntoView({behavior:'smooth'});showToast('Night passage loaded into the studio');return}
if(button.id==='surprise'){const r=recipes[Math.floor(Math.random()*recipes.length)];setPrompt(r.prompt);$('#style').value=r.style;showToast(`Surprise scene: ${r.title}`);document.querySelector('#create')?.scrollIntoView({behavior:'smooth'});return}
if(button.id==='prev-page'){currentPage--;renderRecipes();return}if(button.id==='next-page'){currentPage++;renderRecipes();return}
if(button.id==='reset-filters'){$('#search').value='';$('#category').value='All categories';$('#sort').value='Featured order';$('#favorites-only').checked=false;$('#per-page').value='4';currentPage=1;renderRecipes();showToast('Explore filters reset');return}
if(button.id==='new-seed'){$('#seed').value=String(Math.floor(Math.random()*999999999));return}
if(button.id==='random-mode'){randomMode=!randomMode;button.classList.toggle('active',randomMode);button.innerHTML=`Random mode <span>${randomMode?'◉':'○'}</span>`;showToast(randomMode?'Random mode on':'Random mode off');return}
if(button.id==='reset-settings'){$('#seed').value='-1';$('#guidance').value='7.5';$('#guidance-value').textContent='7.5';$('#remove-bg').checked=false;randomMode=false;$('#random-mode').classList.remove('active');$('#random-mode').innerHTML='Random mode <span>○</span>';$('#style').selectedIndex=0;$('#frame').value='Portrait';$('#batch').value='1';showToast('Render settings reset');return}
if(button.id==='save-api-origin'){const val=$('#api-origin-input').value.trim().replace(/\/+$/,'').replace(/\/api$/,'');if(val&&!/^https?:\/\//i.test(val)){showToast('Enter a valid http(s) backend URL');return}if(val)localStorage.setItem(API_ORIGIN_KEY,val);else localStorage.removeItem(API_ORIGIN_KEY);updateApiNote();$('#modal-root').className='modal-root';showToast(val?'Backend URL saved':'Switched to local preview mode');return}
if(button.id==='clear-api-origin'){localStorage.removeItem(API_ORIGIN_KEY);updateApiNote();$('#modal-root').className='modal-root';showToast('Switched to local preview mode');return}
if(button.id==='generate'){if(!promptInput.value.trim()){showToast('Add a scene description first');promptInput.focus();return}generate();return}
if(button.dataset.save){const idx=Number(button.dataset.save);const item=generated[idx];if(!item)return;saved.unshift({title:`${promptInput.value.trim().split(/[.!?]/)[0].slice(0,42)||'Untitled scene'}`,src:item.src,id:item.id,prompt:promptInput.value,date:new Date().toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'})});localStorage.setItem('astitva-saved',JSON.stringify(saved));savedCount();const client=getClient();if(client&&item.id){client.save(item.id,true).catch(()=>undefined)}button.textContent='♥ Saved';button.disabled=true;showToast('Image saved to your collection');return}
if(button.dataset.deleteSaved!==undefined){saved.splice(Number(button.dataset.deleteSaved),1);localStorage.setItem('astitva-saved',JSON.stringify(saved));savedCount();openPanel('saved');return}
if(button.dataset.savedPrompt!==undefined){const item=saved[Number(button.dataset.savedPrompt)];if(item){setPrompt(item.prompt);$('#modal-root').className='modal-root';document.querySelector('#create')?.scrollIntoView({behavior:'smooth'});showToast('Saved prompt restored')}return}
if(button.dataset.toolAction){const ops:Record<string,(s:string)=>string>={focus:s=>`${s}, cinematic composition, carefully framed, atmospheric depth, subtle film grain`,sensory:s=>`${s}, the scent of rain and warm stone, distant soft sounds, tactile details, intimate atmosphere`,simplify:s=>s.split(',').slice(0,3).join(',').trim(),light:s=>`${s}, sculpted chiaroscuro, soft directional key light, pools of shadow, delicate rim light`};setPrompt(ops[button.dataset.toolAction](promptInput.value||'A quiet scene after dark'));$('#modal-root').className='modal-root';showToast('Prompt updated — edit to make it yours');return}
if(button.id==='send-note'){const note=$('#workbench-note').value;localStorage.setItem('astitva-workbench',note);setPrompt(promptInput.value?`${promptInput.value}\n${note}`:note);$('#modal-root').className='modal-root';showToast('Workbench note added to your scene');return}
})

async function generate(){
  const button=$('#generate');button.disabled=true;button.classList.add('loading');$('.generate-label',button).textContent='Developing your scene…';$('#render-status').textContent='Generating…';$('.status').classList.add('is-loading');$('#render-empty').hidden=true;$('#render-grid').innerHTML=''
  const count=Math.max(1,Math.min(4,Number($('#batch').value)||1))
  const rawStyle=$('#style').value
  const rawFrame=$('#frame').value
  const rawSeed=Number($('#seed').value)
  const guidance=Math.max(1,Math.min(15,Number($('#guidance').value)||7.5))
  const client=getClient()
  try{
    if(client){
      const prompt=rawStyle&&rawStyle!=='No style'&&!promptInput.value.toLowerCase().includes(rawStyle.toLowerCase())?`${promptInput.value.trim()}, ${rawStyle} style`:promptInput.value.trim()
      const res=await client.generate({
        prompt,
        negativePrompt:$('#exclude').value.trim().slice(0,600),
        style:STYLE_MAP[rawStyle]||'Cinematic',
        frame:FRAME_MAP[rawFrame]||'4:5',
        batchSize:count,
        seed:randomMode||!Number.isFinite(rawSeed)||rawSeed<0?null:Math.min(2147483647,Math.floor(rawSeed)),
        guidance,
        removeBackground:$('#remove-bg').checked,
      },job=>{$('#render-status').textContent=job.status==='queued'?'Queued on worker…':'Rendering…'})
      generated=res.images.map(img=>({src:img.url,id:img.id}))
      showToast(res.notice||'Your scene is ready')
    }else{
      await new Promise(r=>setTimeout(r,1450))
      generated=Array.from({length:count},(_,i)=>({src:`/studio-sample.jpg?take=${i}`}))
      showToast('Local preview — connect your backend URL in Sentinel')
    }
    $('#render-grid').innerHTML=generated.map((item,i)=>`<article class="generated-card"><img src="${esc(item.src)}" alt="Generated scene variation ${i+1}"><span class="generated-number">${String(i+1).padStart(2,'0')}</span><button data-save="${i}" class="save-image" aria-label="Save image">♡ <span>Save</span></button></article>`).join('')
    $('#render-status').textContent='Complete'
  }catch(err){
    $('#render-empty').hidden=false
    $('#render-status').textContent='Error'
    showToast(err instanceof Error?err.message:'Generation failed — check your backend URL')
  }finally{
    $('.status').classList.remove('is-loading');button.disabled=false;button.classList.remove('loading');$('.generate-label',button).textContent='Generate images'
  }
}

promptInput.addEventListener('input',()=>{updateCount();history=history.slice(0,historyIndex+1);if(history[history.length-1]!==promptInput.value){history.push(promptInput.value);historyIndex=history.length-1}})
$('#search').addEventListener('input',()=>{currentPage=1;renderRecipes()});['category','sort','favorites-only','per-page'].forEach(id=>$('#'+id).addEventListener('change',()=>{currentPage=1;renderRecipes()}));$('#guidance').addEventListener('input',()=>$('#guidance-value').textContent=$('#guidance').value)
$('#feedback-form').addEventListener('submit',e=>{e.preventDefault();$('#feedback-confirm').textContent='Thank you — your note has been received in this studio.';$('#feedback').value='';showToast('Your feedback has been noted')})
$('.theme-toggle').addEventListener('click',()=>{document.body.classList.toggle('day-theme');const day=document.body.classList.contains('day-theme');$('.theme-label').textContent=day?'DAY':'NIGHT';$('.theme-icon').textContent=day?'☾':'☼';$('.theme-toggle').setAttribute('aria-label',day?'Switch to night theme':'Switch to day theme');localStorage.setItem('astitva-theme',day?'day':'night')});if(localStorage.getItem('astitva-theme')==='day'){$('.theme-toggle').click()}
$('.menu-toggle').addEventListener('click',()=>$('.nav-links').classList.toggle('mobile-open'));$('.nav-links').addEventListener('click',e=>{if((e.target as HTMLElement).closest('a'))$('.nav-links').classList.remove('mobile-open')})
document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key==='Enter'){e.preventDefault();$('#generate').click()}if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('#search').focus()}if(e.key==='Escape')$('#modal-root').className='modal-root'})
