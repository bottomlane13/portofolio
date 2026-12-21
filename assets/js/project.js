const PROJECTS = {
  'the-last-offensive': {
    title: 'THE LAST<br>OFFENSIVE.', plainTitle: 'The Last Offensive',
    category: 'ALBUM ARTWORK / DEATH METAL', type: 'Album artwork & release concept', genre: 'Death metal / War-themed', focus: 'Cover art / packaging / campaign',
    image: 'assets/images/art-01.svg', intro: 'A brutal release concept built around mechanized warfare, scorched landscapes and the human cost of conflict.',
    lead: 'The visual direction uses the language of war imagery to create a severe, high-impact identity for an extreme metal release.',
    description: 'The Last Offensive is presented here as an independent portfolio concept. The artwork and sample mockups demonstrate how one central illustration can inform a wider release presentation. Replace this writing with the actual album story, band information and production notes before publishing.',
    approach: 'Apocalyptic / militaristic / cinematic', application: 'Album cover and physical release',
    breakdown: ['Create a dense atmosphere with a clear central focal point and a strong sense of scale.', 'Balance illustrative detail with contrast and hierarchy so the artwork remains legible as a thumbnail and as a printed sleeve.', 'Extend the main visual into a coordinated album presentation, with final formats defined by the band or label.'],
    deliverables: ['Front cover artwork', 'Back cover and tracklist layout', 'CD booklet / digipak layout', 'Disc and label artwork', 'Social media release graphics'],
    mocks: [{kind:'vinyl',title:'Vinyl sleeve presentation',label:'01 / PHYSICAL RELEASE'},{kind:'booklet',title:'CD booklet & inner spread',label:'02 / ALBUM PACKAGING'},{kind:'poster',title:'Release poster',label:'03 / PROMOTION'},{kind:'social',title:'Digital campaign set',label:'04 / SOCIAL ASSETS'}]
  },
  'below-the-skin': {
    title: 'BELOW THE<br>SKIN.', plainTitle: 'Below the Skin',
    category: 'ALBUM ARTWORK / DARK ILLUSTRATION', type: 'Concept album cover', genre: 'Extreme metal / Horror', focus: 'Creature illustration / cover art',
    image: 'assets/images/art-02.svg', intro: 'A visceral horror-inspired visual concept exploring anatomy, transformation and the unease beneath the surface.',
    lead: 'The artwork is driven by organic forms, unsettling anatomy and a restrained palette to create a memorable focal point.',
    description: 'Below the Skin is an independent visual concept for portfolio presentation. Use this section to explain the real lyrical themes, references and artistic decisions behind your final work.',
    approach: 'Grotesque / organic / claustrophobic', application: 'Album cover / digital release',
    breakdown: ['Translate psychological and body-horror themes into a single image with an immediate silhouette.', 'Use layered forms, texture and tonal contrast to guide the viewer without overwhelming the composition.', 'Prepare a flexible cover presentation that can be adapted to the final label specifications.'],
    deliverables: ['Main cover illustration', 'Square digital cover crop', 'Back cover layout concept', 'Promotional artwork crops'],
    mocks: [{kind:'vinyl',title:'Cover artwork presentation',label:'01 / COVER ART'},{kind:'poster',title:'Large-format art print',label:'02 / ART PRINT'},{kind:'social',title:'Single artwork crops',label:'03 / DIGITAL ASSETS'}]
  },
  'rituals-of-decay': {
    title: 'RITUALS OF<br>DECAY.', plainTitle: 'Rituals of Decay',
    category: 'POSTER / EXTREME MUSIC', type: 'Promotional poster concept', genre: 'Extreme metal / Occult horror', focus: 'Poster illustration / typography',
    image: 'assets/images/art-03.svg', intro: 'A dark promotional visual built for an imaginary extreme music event or release announcement.',
    lead: 'A strong poster needs a commanding image, clear information hierarchy and enough atmosphere to stop the scroll.',
    description: 'This is a poster-focused concept rather than a documented client campaign. Replace the example event information and creative notes with accurate project details if you use it as a real case study.',
    approach: 'Occult / ritualistic / high contrast', application: 'Print poster and digital promotion',
    breakdown: ['Build the composition around a dramatic focal image that remains recognizable from a distance.', 'Treat typography as part of the visual system while keeping event or release information readable.', 'Adapt the layout to print and social formats while preserving the key visual hierarchy.'],
    deliverables: ['Main event / release poster', 'Instagram portrait and square versions', 'Story format adaptation', 'Print-ready artwork layout'],
    mocks: [{kind:'poster',title:'Main poster presentation',label:'01 / KEY VISUAL'},{kind:'wall',title:'Street poster mockup',label:'02 / PRINT APPLICATION'},{kind:'social',title:'Social media adaptations',label:'03 / DIGITAL PROMOTION'}]
  },
  'nocturnal-mass': {
    title: 'NOCTURNAL<br>MASS.', plainTitle: 'Nocturnal Mass',
    category: 'MERCHANDISE / APPAREL', type: 'Merchandise graphic concept', genre: 'Black metal / Dark visual', focus: 'Illustration / apparel graphic',
    image: 'assets/images/art-04.svg', intro: 'A merchandise direction designed to carry an intense dark-art identity onto wearable formats.',
    lead: 'Merchandise artwork has to read clearly on fabric, hold its character at different sizes and translate into practical print separations.',
    description: 'Nocturnal Mass is shown as a sample merchandise concept. The apparel mockups are visual presentation pieces only; replace them with actual garment photography and approved artwork files for a completed project.',
    approach: 'Monochrome / occult / screen-print minded', application: 'T-shirt and merchandise graphics',
    breakdown: ['Create a compact illustration or emblem that works as a strong chest or back print.', 'Consider ink count, negative space and line weight for the intended production method.', 'Show the artwork in context and prepare alternate placements when requested.'],
    deliverables: ['Front / back shirt graphic', 'Print placement artwork', 'Alternate colorway concept', 'Merchandise promo graphic'],
    mocks: [{kind:'shirt',title:'T-shirt front print',label:'01 / APPAREL'},{kind:'shirt-back',title:'Back print placement',label:'02 / APPAREL DETAIL'},{kind:'social',title:'Merchandise announcement',label:'03 / PROMOTION'}]
  },
  'carrion-bloom': {
    title: 'CARRION<br>BLOOM.', plainTitle: 'Carrion Bloom',
    category: 'ALBUM ARTWORK / BLACKENED DEATH', type: 'Concept album cover', genre: 'Blackened death metal', focus: 'Dark illustration / cover design',
    image: 'assets/images/art-05.svg', intro: 'A decayed, organic visual world shaped around the contrast between corruption and unnatural growth.',
    lead: 'The visual language combines bleak atmosphere and organic detail to give the release a distinct identity.',
    description: 'Carrion Bloom is an independent portfolio concept. This page provides a structure for documenting the artwork concept, practical decisions and final release formats.',
    approach: 'Rot / organic / bleak atmosphere', application: 'Album cover and promotional assets',
    breakdown: ['Explore contrasts between organic growth, decay and hostile environments.', 'Keep the main subject readable while using supporting textures to build atmosphere.', 'Create a consistent presentation for the cover and selected promotional touchpoints.'],
    deliverables: ['Album cover illustration', 'Digital release artwork', 'Back cover / tracklist layout concept', 'Release announcement graphics'],
    mocks: [{kind:'vinyl',title:'Vinyl cover presentation',label:'01 / COVER ART'},{kind:'booklet',title:'Packaging layout concept',label:'02 / PACKAGING'},{kind:'poster',title:'Promotional art print',label:'03 / PROMOTION'}]
  },
  'static-collapse': {
    title: 'STATIC /<br>COLLAPSE.', plainTitle: 'Static / Collapse',
    category: 'MOTION VISUAL / VISUALIZER', type: 'Motion visual concept', genre: 'Industrial / Extreme music', focus: 'Artwork adaptation / motion design',
    image: 'assets/images/art-06.svg', intro: 'A motion-visual direction that transforms a still artwork into an atmospheric digital release asset.',
    lead: 'The goal is to introduce controlled movement without losing the composition and character of the original illustration.',
    description: 'Static / Collapse is presented as a motion design concept. Add a real video embed, final frame sequence and accurate software or production credits when the finished animation is ready.',
    approach: 'Industrial / rhythmic / atmospheric', application: 'Music visualizer and digital campaign',
    breakdown: ['Identify visual elements that can move independently, such as particles, light, smoke or typography.', 'Use restrained motion and loop timing that supports the music instead of distracting from it.', 'Prepare aspect-ratio variants for streaming, social media and event screens.'],
    deliverables: ['Looping visualizer concept', 'Animated cover / canvas format', 'Social teaser cut', 'Static thumbnail artwork'],
    mocks: [{kind:'screen',title:'Visualizer screen presentation',label:'01 / MOTION VISUAL'},{kind:'social',title:'Digital release assets',label:'02 / SOCIAL CAMPAIGN'},{kind:'poster',title:'Static key visual',label:'03 / KEY ART'}]
  }
};

function buildMockup(kind, image, title) {
  const safeTitle = title.replace(/"/g, '&quot;');
  const imageTag = `<img src="${image}" alt="${safeTitle} mockup artwork">`;
  if (kind === 'vinyl') return `<div class="mockup-stage stage-vinyl"><div class="vinyl-disc"><span></span></div><div class="vinyl-sleeve">${imageTag}</div><div class="mockup-shadow"></div></div>`;
  if (kind === 'booklet') return `<div class="mockup-stage stage-booklet"><div class="booklet-cover">${imageTag}</div><div class="booklet-spread"><div>${imageTag}</div><div class="spread-type"><b>${safeTitle.toUpperCase()}</b><span>ARTWORK / TRACKLIST / CREDITS</span><i></i><i></i><i></i></div></div></div>`;
  if (kind === 'shirt' || kind === 'shirt-back') return `<div class="mockup-stage stage-shirt"><div class="shirt-shape"><div class="shirt-print">${imageTag}</div></div><span class="shirt-caption">${kind === 'shirt-back' ? 'BACK PRINT' : 'FRONT PRINT'}</span></div>`;
  if (kind === 'wall') return `<div class="mockup-stage stage-wall"><div class="wall-poster">${imageTag}<span>${safeTitle.toUpperCase()}</span></div></div>`;
  if (kind === 'screen') return `<div class="mockup-stage stage-screen"><div class="screen-device"><div class="screen-art">${imageTag}<span class="play-mark">▶</span></div><div class="screen-controls"><i></i><i></i><i></i><b>VISUALIZER PREVIEW</b></div></div></div>`;
  if (kind === 'social') return `<div class="mockup-stage stage-social"><div class="social-tile social-one">${imageTag}</div><div class="social-tile social-two">${imageTag}<b>${safeTitle.toUpperCase()}</b></div><div class="social-tile social-three">${imageTag}</div></div>`;
  return `<div class="mockup-stage stage-poster"><div class="poster-sheet">${imageTag}<span>${safeTitle.toUpperCase()}</span><small>OFFICIAL ARTWORK / SIDIQP13</small></div></div>`;
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
  const id = new URLSearchParams(window.location.search).get('id') || 'the-last-offensive';
  const project = PROJECTS[id];
  const notFound = !project;
  const data = project || PROJECTS['the-last-offensive'];

  document.title = `${data.plainTitle} — Project Case Study | SIDIQP13`;
  document.querySelector('meta[name="description"]')?.setAttribute('content', `${data.plainTitle}: ${data.intro} SIDIQP13 project case study.`);
  document.getElementById('breadcrumb-current').textContent = data.plainTitle.toUpperCase();
  document.getElementById('project-category').textContent = data.category;
  document.getElementById('project-title').innerHTML = data.title;
  document.getElementById('project-intro').textContent = notFound ? 'The requested project could not be found. Here is a featured concept project instead.' : data.intro;
  document.getElementById('hero-art-image').src = data.image;
  document.getElementById('hero-art-image').alt = `${data.plainTitle} artwork concept`;
  document.getElementById('fact-type').textContent = data.type;
  document.getElementById('fact-genre').textContent = data.genre;
  document.getElementById('fact-focus').textContent = data.focus;
  document.getElementById('story-lead').textContent = data.lead;
  document.getElementById('story-description').textContent = data.description;
  document.getElementById('visual-approach').textContent = data.approach;
  document.getElementById('primary-application').textContent = data.application;
  document.getElementById('details-intro-copy').textContent = `A closer look at the creative decisions and example components behind ${data.plainTitle}.`;
  document.getElementById('detail-direction').textContent = data.breakdown[0];
  document.getElementById('detail-illustration').textContent = data.breakdown[1];
  document.getElementById('detail-delivery').textContent = data.breakdown[2];
  document.getElementById('deliverables-list').innerHTML = data.deliverables.map((item) => `<li>${item}</li>`).join('');
  document.getElementById('mockup-grid').innerHTML = data.mocks.map((mock, index) => `<article class="mockup-card"><div class="mockup-card-head"><span>${mock.label}</span><b>0${index + 1}</b></div>${buildMockup(mock.kind, data.image, data.plainTitle)}<h3>${mock.title}</h3></article>`).join('');
});
"the-abyssal-form": {
    title: "THE ABYSSAL FORM",
    category: "PRE-MADE 001 / DARK DEATH METAL",
    image: "assets/images/art-07.svg",
    status: "Available for exclusive licensing",
    summary: "Original pre-made cover illustration ready for customization with band logo, typography, and full packaging layout.",
    ctaLabel: "License The Abyssal Form",
    ctaHref: "#contact"
  },
  "altar-of-ash": {
    title: "ALTAR OF ASH",
    category: "PRE-MADE 002 / BLACKENED METAL",
    image: "assets/images/art-08.svg",
    status: "Available for exclusive licensing",
    summary: "Atmospheric pre-made artwork suited for LP, digipak, cassette J-card, and promotional campaign assets.",
    ctaLabel: "License Altar of Ash",
    ctaHref: "#contact"
  }
