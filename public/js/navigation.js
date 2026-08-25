/* ======================================================
   PAGE NAVIGATION & MODES
====================================================== */

function showPage(name){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById('page-'+name).classList.add('active');
  if(name==='subjects') renderSubjects();
  if(name==='dashboard') renderDashboard();
  if(name==='settings') syncSettings();
  const lessonActive = name==='lesson';
  document.getElementById('ttsBar').style.display = (lessonActive && state.ttsEnabled) ? 'flex' : 'none';
}

function setActive(btn){
  document.querySelectorAll('.nav-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
}

function applyMode(mode){
  const body = document.body;
  body.className = body.className.replace(/mode-\S+/g,'').trim();
  if(mode && mode!=='default') body.classList.add('mode-'+mode);
  state.currentMode = mode;
  const ms = document.getElementById('modeSelect');
  if(ms) ms.value = mode;
  saveState();
}

function applyFontSize(sz){
  document.body.classList.remove('font-large','font-xlarge');
  if(sz) document.body.classList.add(sz);
}

function selectComfort(card){
  document.querySelectorAll('.comfort-card').forEach(c=>c.classList.remove('selected'));
  card.classList.add('selected');
  state._pendingMode = card.dataset.mode;
}

function applyComfort(){
  const mode = state._pendingMode || 'default';
  applyMode(mode);
  showPage('subjects');
  setActive(document.querySelectorAll('.nav-btn')[1]);
  showReward('🎉','Mode Applied!',`${mode.charAt(0).toUpperCase()+mode.slice(1)} mode is now active`);
}
