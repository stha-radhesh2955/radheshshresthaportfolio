// Radhesh Shrestha - portfolio scripts
(() => {
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const jobs = [
  {when:'Feb 2023 — Present', firm:'Aron Engineering Pvt. Ltd.', pos:'Team Manager · Structural Design Engineer', now:true,
   steps:[['Structural Engineering Intern','Feb–Apr 2023'],['Structural Engineer I','May 2023–Dec 2024'],['Team Manager / Structural Design Engineer','Dec 2024–Present']],
   pts:['Structural design and drafting of residential houses, additions and alterations, garages, ADUs, pole barns and retaining walls for permit and construction.',
        'Risk assessment and coordination with the US design team and clients.',
        'Mentoring team members and running knowledge-sharing sessions, webinars and software training.']},
  {when:'May 2022 — Feb 2023', firm:'Grid Consults Pvt. Ltd.', pos:'Urban Planning Engineer',
   pts:['Road networks, drainage, water supply and fire-fighting systems for municipal and government projects (SW Road, EPANET).',
        'Quantity and cost estimates and technical reports for detailed project reports and urban development plans.',
        'Ward-level workshops and field surveys with local representatives and sectoral experts.']},
  {when:'Jan 2022 — Feb 2022', firm:'Shrestha Consultants Pvt. Ltd.', pos:'Intern',
   pts:['Data entry and analysis of the project questionnaire for the DPR of the Special Economic Zone, Bardiya.']}
];
document.getElementById('jobs').innerHTML = jobs.map(j => `
  <div class="job${j.now?' now':''}">
    <div class="when">${esc(j.when)}</div>
    <h3>${esc(j.firm)}</h3>
    <div class="pos">${esc(j.pos)}</div>
    ${j.steps ? `<div class="steps">${j.steps.map((s,i)=>`<span class="${i===j.steps.length-1?'cur':''}" title="${esc(s[1])}">${esc(s[0])} · ${esc(s[1])}</span>`).join('')}</div>` : ''}
    <ul>${j.pts.map(p=>`<li>${esc(p)}</li>`).join('')}</ul>
  </div>`).join('');

const projects = [
  {r:'us', y:2026, t:'Kriya Yoga House, Temple of Peace', loc:'Lakewood, CO', c:'Trio Construction', d:'Structural design, calculations and stamped structural drawings for permit and construction.'},
  {r:'us', y:2026, t:'MegaSlam basketball system & light pole footings', loc:'Beverly Hills, CA', c:'Picture Build', d:'Structural system and footing design for a basketball system and light poles, with stamped calculations and drawings.'},
  {r:'us', y:2026, t:'Hartsel mountain home', loc:'Colorado', c:'303 Decks', d:'Structural design and drawings for a mountain home, prepared for permit and construction.'},
  {r:'us', y:2026, t:'Pool house, retaining walls & gazebo', loc:'Longmont, CO', c:'Archadeck of Northern Colorado', d:'Structural analysis and drafting for a pool house, new retaining walls and a gazebo.'},
  {r:'us', y:2025, t:"9' concrete cantilever retaining wall", loc:'Colorado Springs, CO', c:'Denver Patio Masters', d:'Cantilever retaining wall calculations and stamped drawings for permit and construction.'},
  {r:'us', y:2025, t:'Detached garage, over 600 sq ft', loc:'Denver, CO', c:'S&R Eagle Services', d:'Detailed structural calculations and quality control of the structural drawing set.'},
  {r:'us', y:2025, t:'Basement walkout door & backyard remodel', loc:'Arvada, CO', c:'Trio Construction', d:'Structural design, QC and stamped drawings for the walkout opening and remodel.'},
  {r:'us', y:2024, t:'Pole barn, about 4,000 sq ft', loc:'Missouri', c:'Graber Custom Structures', d:'Lateral design — roof diaphragm, shear truss, cross bracing and footings — and QC of the stamped set.'},
  {r:'np', y:2023, t:'District Headquarter, Kawasoti', loc:'Nawalpur, Nepal', c:'DUDBC, Government of Nepal', d:'Water supply and fire-fighting design in EPANET, traffic islands, cost estimates and the technical report.'},
  {r:'np', y:2022, t:'Integrated Urban Development Plan, Itahari', loc:'Itahari, Nepal', c:'Itahari Sub-Metropolitan City', d:'Study of existing roads, bridges, water supply and waste systems, ward workshops and the infrastructure report.'},
  {r:'np', y:2022, t:'Bhaktaraj Kandangwa Memorial Cricket Stadium', loc:'Dharan, Nepal', c:'Dharan Sub-Metropolitan City', d:'Surface and subsurface drainage network design, with quantity and cost estimates.'},
  {r:'np', y:2022, t:'Slaughter House DPR', loc:'Itahari, Nepal', c:'Itahari Sub-Metropolitan City', d:'Internal roads in SW Road, river training works, and water supply and fire-fighting systems in EPANET.'}
];
const cards = document.getElementById('cards');
const draw = f => {
  cards.innerHTML = projects.filter(p => f==='all' || p.r===f).map(p => `
    <article class="card">
      <div class="meta"><span>${esc(p.loc)}</span><span>${esc(p.y)}</span></div>
      <h3>${esc(p.t)}</h3>
      <p>${esc(p.d)}</p>
      <div class="who">Client · <b>${esc(p.c)}</b></div>
    </article>`).join('');
};
let filt = 'all';
try { filt = localStorage.getItem('rs-filter') || 'all'; } catch(e) {}
const btns = [...document.querySelectorAll('.filters button')];
const setF = f => {
  filt = f;
  btns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.f===f)));
  draw(f);
  try { localStorage.setItem('rs-filter', f); } catch(e) {}
};
btns.forEach(b => b.addEventListener('click', () => setF(b.dataset.f)));
setF(btns.some(b=>b.dataset.f===filt) ? filt : 'all');

const edu = [
  ['2026','Master of Science in Earthquake Engineering','Institute of Engineering, Thapathali Campus · Tribhuvan University'],
  ['2022','Bachelor of Civil Engineering','Advanced College of Engineering & Management · Tribhuvan University'],
  ['2017','+2 Science','National Secondary School · HSEB'],
  ['2015','School Leaving Certificate','Gyan Niketan Higher Secondary School']
];
document.getElementById('edu').innerHTML = edu.map(e => `<div><span class="y">${esc(e[0])}</span><b>${esc(e[1])}</b><span>${esc(e[2])}</span></div>`).join('');

const kit = [
  ['Analysis & design', ['SAP2000','ETABS','RISA-3D','ENERCALC']],
  ['Drafting & review', ['AutoCAD','Civil 3D','Bluebeam Revu']],
  ['Civil & water', ['EPANET','HEC-RAS','SW Road','ArcGIS','Surfer']],
  ['Programming & office', ['Python','MATLAB','C','MS Office']]
];
document.getElementById('kit').innerHTML = kit.map(k => `<div><h3>${esc(k[0])}</h3><div class="chips">${k[1].map(s=>`<span>${esc(s)}</span>`).join('')}</div></div>`).join('');

const train = [
  ['SET Conference 2021 — presenter','Advanced College of Engineering & Management','2021'],
  ['Advanced AutoCAD training','4G Engineering Solutions','2021'],
  ['Using Python for Research','HarvardX, edX','2021'],
  ['Online SAP2000 workshop','Leo Club of Kathmandu University','2020'],
  ['Executive member, CESS-ACEM','Seminars and software training for civil students','2019–20']
];
document.getElementById('train').innerHTML = train.map(t => `<li>${esc(t[0])}<i>${esc(t[2])}</i><span>${esc(t[1])}</span></li>`).join('');

const lang = [['Nepali',100,'Excellent'],['English',100,'Excellent'],['Hindi',72,'Good']];
document.getElementById('lang').innerHTML = lang.map(l => `<div>${esc(l[0])}<div class="bar"><i style="width:${l[1]}%"></i></div><span>${esc(l[2])}</span></div>`).join('');

document.querySelectorAll('.copy').forEach(b => b.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = 'Copied'; }
  catch(e) { b.textContent = 'Select text'; }
  setTimeout(() => b.textContent = 'Copy', 1600);
}));

const rv = document.querySelectorAll('.rv');
if ('IntersectionObserver' in window) {
  const revealObs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); revealObs.unobserve(e.target); } }), {threshold:.08});
  rv.forEach(el => revealObs.observe(el));
} else rv.forEach(el => el.classList.add('in'));

const links = [...document.querySelectorAll('nav.side a, .topnav a')];
const secObs = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
}), {rootMargin:'-40% 0px -55% 0px'});
document.querySelectorAll('main section').forEach(s => secObs.observe(s));
})();
