/* ======================================================
   ACCESSIBILITY TOOLS & UTILITIES
   (TTS, Pomodoro, Reading Ruler, Word Defs, Settings, Infographic, Sandbox)
====================================================== */

// Word definition tooltip
document.body.addEventListener('click', e=>{
  if(!state.wordDefEnabled) return;
  const el = e.target.closest('.key-word'); if(!el) return;
  const def = el.dataset.def; if(!def) return;
  const tt = document.getElementById('wordTooltip');
  tt.textContent = def; tt.style.left = (e.clientX+14)+'px'; tt.style.top = Math.max(10, e.clientY-50)+'px';
  tt.classList.add('show'); clearTimeout(tt._timer); tt._timer = setTimeout(()=>tt.classList.remove('show'), 3500);
});

// Text to Speech
function voiceGuide(text){ if(!window.speechSynthesis) return; window.speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.rate = 0.88; u.pitch = 1; window.speechSynthesis.speak(u); }
function toggleTTS(toggle){ toggle.classList.toggle('on'); state.ttsEnabled = toggle.classList.contains('on'); document.getElementById('ttsBar').style.display=(state.ttsEnabled && document.getElementById('page-lesson').classList.contains('active'))?'flex':'none'; saveState(); }
function toggleTTSRead(){ if(state.isSpeaking){ ttsStop(); } else { ttsReadPage(); } }

function ttsReadPage(){
  if(!window.speechSynthesis){ alert('Text-to-speech not supported.'); return; }
  window.speechSynthesis.cancel();
  const paragraphs = Array.from(document.querySelectorAll('#chunkArea p'));
  if(!paragraphs.length) return;
  let idx = 0;
  function readNext(){
    if(idx >= paragraphs.length){ state.isSpeaking=false; return; }
    const para = paragraphs[idx];
    if(state.wordHighlight !== false){ para.style.background='color-mix(in srgb, var(--warning) 20%, transparent)'; para.style.borderRadius='6px'; para.style.padding='2px 4px'; }
    const u = new SpeechSynthesisUtterance(para.innerText); u.rate = 0.85; u.pitch = 1;
    u.onend = ()=>{ if(state.wordHighlight !== false){ para.style.background=''; para.style.padding=''; } idx++; readNext(); };
    window.speechSynthesis.speak(u);
  }
  state.isSpeaking = true; document.getElementById('ttsStatus').textContent = 'Reading...'; readNext();
}

function ttsPause(){ if(window.speechSynthesis.paused){ window.speechSynthesis.resume(); document.getElementById('ttsPauseBtn').textContent='⏸ Pause'; } else { window.speechSynthesis.pause(); document.getElementById('ttsPauseBtn').textContent='▶ Resume'; } }
function ttsStop(){ window.speechSynthesis.cancel(); state.isSpeaking=false; document.getElementById('ttsStatus').textContent=''; }

// Pomodoro
function setPomoDuration(mins){ state.pomoDuration=mins; if(!state.pomoRunning) state.pomoSecondsLeft=mins*60; renderPomoTime(); saveState(); }

function pomoToggle(){
  if(state.pomoRunning){ clearInterval(state.pomoTimerID); state.pomoTimerID=null; state.pomoRunning=false; document.getElementById('pomoBtnStart').textContent='▶ Resume'; }
  else {
    state.pomoRunning=true; document.getElementById('pomoBtnStart').textContent='⏸ Pause';
    state.pomoTimerID = setInterval(()=>{
      state.pomoSecondsLeft--; renderPomoTime();
      if(state.pomoSecondsLeft<=0){ clearInterval(state.pomoTimerID); state.pomoTimerID=null; state.pomoRunning=false; state.pomoSessions++; document.getElementById('pomoBtnStart').textContent='▶ Start'; showReward('⏰','Session Done!','Take a 5 min break!'); pomoReset(true); }
    },1000);
  }
}

function pomoReset(keepSessions){ clearInterval(state.pomoTimerID); state.pomoTimerID=null; state.pomoRunning=false; state.pomoSecondsLeft=state.pomoDuration*60; if(!keepSessions) state.pomoSessions=0; document.getElementById('pomoBtnStart').textContent='▶ Start'; renderPomoTime(); renderPomoDots(); }

function renderPomoTime(){
  const m=Math.floor(state.pomoSecondsLeft/60); const s=state.pomoSecondsLeft%60;
  const el=document.getElementById('pomodoroTime'); if(el) el.textContent=`${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  const total=state.pomoDuration*60; const prog=(total-state.pomoSecondsLeft)/total; const circ=2*Math.PI*57;
  const ring=document.getElementById('ringProgress'); if(ring) ring.style.strokeDashoffset=circ*(1-prog);
}

function renderPomoDots(){ const el=document.getElementById('pomoDots'); if(!el) return; el.innerHTML=[0,1,2].map(i=>`<div class="pomo-dot ${i<(state.pomoSessions%3)?'done':''}"></div>`).join(''); }

// Reading ruler
let rulerY=200;
document.addEventListener('mousemove',e=>{ if(document.body.classList.contains('reading-ruler-on')){ rulerY=e.clientY; const ruler=document.getElementById('readingRuler'); if(ruler) ruler.style.top=(rulerY-18)+'px'; } });
function toggleReadingRuler(toggle){ toggle.classList.toggle('on'); document.body.classList.toggle('reading-ruler-on',toggle.classList.contains('on')); }

// Settings helpers
function applyBrightness(val){ document.documentElement.style.setProperty('--brightness',val/100); state.brightness=val; }
function applyContrast(val){ document.documentElement.style.setProperty('--contrast',val/100); state.contrast=val; }
function applyLineSpacing(cls){ document.body.classList.remove('ls-relaxed','ls-wide'); if(cls) document.body.classList.add(cls); }
function applyDyslexiaFont(cls){ document.body.classList.remove('font-opendyslexic','font-lexend','use-dysfont'); if(cls) document.body.classList.add(cls); }

function syncSettings(){
  const ms=document.getElementById('modeSelect'); if(ms) ms.value=state.currentMode;
  const pd=document.getElementById('pomoDurationSelect'); if(pd) pd.value=state.pomoDuration;
  ['ttsToggle:ttsEnabled','wordDefToggle:wordDefEnabled','voiceGuideToggle:voiceGuideEnabled','chunkToggle:chunkMode'].forEach(pair=>{ const [id,key]=pair.split(':'); const el=document.getElementById(id); if(el) el.classList.toggle('on',!!state[key]); });
  if(state.brightness){ const bs=document.getElementById('brightnessSlider'); if(bs){ bs.value=state.brightness; applyBrightness(state.brightness); } }
  if(state.contrast){ const cs=document.getElementById('contrastSlider'); if(cs){ cs.value=state.contrast; applyContrast(state.contrast); } }
}

function toggleClass(el, cls){ el.classList.toggle(cls); }
function saveSettings(){ saveState(); showReward('💾','Settings Saved!','Your preferences are updated'); }

// Quick jump
function toggleQuickJump(){ document.getElementById('quickJumpPanel').classList.toggle('open'); }
function quickJumpTo(target){
  toggleQuickJump();
  if(target==='top'){ window.scrollTo({top:0,behavior:'smooth'}); }
  else if(target==='flashcards'){ showSection('flashcards'); }
  else if(target==='quiz'){ showSection('quiz'); }
}

// Infographic
function showInfographic(){
  document.getElementById('quickJumpPanel').classList.remove('open');
  if(!state.lessonData){ alert('Open a lesson first!'); return; }
  const data=state.lessonData;
  const toneMap={intro:'🔵 Intro',key:'🔴 Key Concept',visual:'🟢 Visual',text:'🟣 Detail'};
  const iconMap={intro:'🔭',key:'⚡',visual:'🖼️',text:'📝'};
  const colors={intro:'--accent',key:'--accent2',visual:'--accent3',text:'--accent4'};
  let content='';
  data.chunks.forEach((chunk,i)=>{ const plain=chunk.text.replace(/<[^>]+>/g,'').substring(0,180); content+=`<div class="infographic-row" style="border-left-color:var(${colors[chunk.type]||'--accent'})"><div class="inf-icon">${iconMap[chunk.type]||'📖'}</div><div><div class="inf-label">${toneMap[chunk.type]||'Section'} ${i+1}</div><div style="font-size:13px;font-weight:800;margin-bottom:4px;">${chunk.heading.replace(/[^\w\s&:?!.]/g,'')}</div><div class="inf-text">${plain}${plain.length>=180?'...':''}</div></div></div>`; });
  document.getElementById('infographicTitle').textContent='📊 '+data.title;
  document.getElementById('infographicContent').innerHTML=content;
  document.getElementById('infographicOverlay').classList.add('open');
}
function closeInfographic(){ document.getElementById('infographicOverlay').classList.remove('open'); }

// Sandbox
function openSandbox(){
  showPage('lesson');
  setActive(document.querySelectorAll('.nav-btn')[1]);
  document.getElementById('lessonSidebar').innerHTML = `
    <div style="padding:12px 8px;"><span style="font-size:24px;">🛠️</span>
    <strong style="font-size:14px;display:block;margin-top:4px;">Self Learning</strong>
    <p style="font-size:12px;color:var(--text-muted);margin-top:6px;">Paste your text and get it simplified for ${state.currentMode} mode!</p></div>`;
  document.getElementById('lessonContent').innerHTML = `
    <div style="max-width:760px;">
      <div style="margin-bottom:16px;">
        <button style="background:none;border:none;color:var(--text-muted);cursor:pointer;font-size:13px;font-family:var(--font-body);" onclick="showPage('subjects');setActive(document.querySelectorAll('.nav-btn')[1])">← Back to Subjects</button>
      </div>
      <div class="sandbox-area">
        <h3>🛠️ Self Learning Sandbox</h3>
        <p class="desc">Paste any complex text below. I'll break it down into simple chunks for your current mode: <strong>${state.currentMode}</strong>.</p>
        <textarea class="sandbox-textarea" id="sandboxInput" placeholder="Paste any text here..."></textarea>
        <span class="autosave-indicator" id="autosaveIndicator">✓ Autosaved</span>
        <button class="simplify-btn" onclick="simplifyText()">✨ Simplify for Me</button>
      </div>
      <div class="simplified-output" id="simplifiedOutput"></div>
    </div>
  `;
  setTimeout(setupSandboxAutosave, 100);
}

function simplifyText(){
  const text = document.getElementById('sandboxInput').value.trim();
  if(!text){ alert('Please paste some text first!'); return; }
  const output = document.getElementById('simplifiedOutput');
  output.innerHTML = '<div style="text-align:center;padding:20px;color:var(--text-muted);">✨ Simplifying...</div>';
  output.classList.add('show');
  setTimeout(()=>{
    const sentences = text.match(/[^.!?]+[.!?]+/g) || [text];
    const mode = state.currentMode;
    let chunks = [];
    if(mode==='adhd') chunks = sentences.map((s,i)=>({label:`Point ${i+1}`, text:`• ${s.trim()}`}));
    else if(mode==='visual'){const emojis=['💡','🔑','📌','🎯','⭐','🔍','📚','🧩']; chunks = sentences.map((s,i)=>({label:`${emojis[i%emojis.length]} Part ${i+1}`, text:s.trim()}));}
    else if(mode==='autism') chunks = sentences.map((s,i)=>({label:`Step ${i+1}`, text:s.trim()}));
    else chunks = sentences.map((s,i)=>({label:`Part ${i+1}`, text:s.trim()}));
    output.innerHTML = `
      <div style="font-weight:800;font-size:14px;margin-bottom:14px;color:var(--accent);">✅ Simplified into ${chunks.length} parts:</div>
      ${chunks.map(c=>`<div class="simplified-block"><div class="part-label">${c.label}</div><div class="part-text">${c.text}</div><button class="read-chip" onclick="voiceGuide('${c.text.replace(/'/g,"'")}')">🔊 Read aloud</button></div>`).join('')}
      <div style="text-align:center;margin-top:16px;"><button class="apply-btn" onclick="document.getElementById('sandboxInput').value='';document.getElementById('simplifiedOutput').innerHTML='';document.getElementById('simplifiedOutput').classList.remove('show');">↺ Try another text</button></div>`;
    addXP(15);
  }, 800);
}

function setupSandboxAutosave(){
  const ta=document.getElementById('sandboxInput'); if(!ta) return;
  let saveTimer;
  ta.addEventListener('input',()=>{ clearTimeout(saveTimer); saveTimer=setTimeout(()=>{ localStorage.setItem('nl_sandbox_draft',ta.value); const ind=document.getElementById('autosaveIndicator'); if(ind){ ind.classList.add('show'); setTimeout(()=>ind.classList.remove('show'),2000); } },1200); });
  const draft=localStorage.getItem('nl_sandbox_draft'); if(draft) ta.value=draft;
}
