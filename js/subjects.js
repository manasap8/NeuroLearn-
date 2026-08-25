/* ======================================================
   SUBJECTS & LESSONS RENDERING
====================================================== */

function renderSubjects(){
  const grid = document.getElementById('subjectsGrid');
  const subjectsWithSandbox = [...SUBJECTS, {
    id:'sandbox', title:'Self Learning', icon:'🛠️',
    desc:'Paste any text and I\'ll simplify it for your current mode',
    color:'#E8603A', sandbox:true, chapters:[]
  }];
  grid.innerHTML = subjectsWithSandbox.map(s=>`
    <div class="subject-card scroll-reveal ${s.sandbox?'sandbox-card':''}" style="--card-color:${s.color}" onclick="openSubject('${s.id}')">
      <div class="subject-icon">${s.icon}</div>
      <div class="subject-title">${s.title}</div>
      <div class="subject-desc">${s.desc}</div>
      ${s.sandbox ? `<div class="subject-tag" style="background:color-mix(in srgb,${s.color} 14%,transparent);color:${s.color}">✨ Paste & Simplify</div>`
        : `<div class="subject-tag">📖 ${s.chapters.length} chapters</div>`}
    </div>
  `).join('');
  setTimeout(()=>{
    document.querySelectorAll('.scroll-reveal').forEach((el,i)=>{
      setTimeout(()=>el.classList.add('visible'),i*70);
    });
  },40);
}

function openSubject(id){
  if(id==='sandbox'){openSandbox();return;}
  const subject = SUBJECTS.find(s=>s.id===id);
  if(!subject) return;
  state.currentSubject = subject;
  openChapter(subject,0);
}

function openChapter(subject, idx){
  state.currentChapterIndex = idx;
  const chapter = subject.chapters[idx];
  state.currentChapter = chapter;
  const lessonData = LESSONS[chapter.id] || makeDefaultLesson(subject, chapter);
  showPage('lesson');
  setActive(document.querySelectorAll('.nav-btn')[1]);
  renderSidebar(subject, idx);
  renderLesson(subject, chapter, lessonData);
}

function renderSidebar(subject, activeIdx){
  document.getElementById('lessonSidebar').innerHTML = `
    <div style="display:flex;align-items:center;gap:8px;padding:6px 8px 16px;">
      <span style="font-size:22px;">${subject.icon}</span>
      <strong style="font-size:14px;">${subject.title}</strong>
    </div>
  `+subject.chapters.map((ch,i)=>`
    <div class="chapter-item ${i===activeIdx?'active':''} ${ch.done?'done':''}" onclick="openChapter(state.currentSubject,${i})">
      <div class="check-circle">${ch.done?'✓':(i+1)}</div>
      <span>${ch.title}</span>
    </div>
  `).join('');
}

function renderLesson(subject, chapter, lessonData){
  state.chunkIndex = 0;
  state.lessonData = lessonData;
  state.flashcardIndex = 0;
  document.getElementById('lessonContent').innerHTML = `
    <div class="xp-strip">
      <div class="xp-icon">⭐</div>
      <div class="xp-info">
        <div class="xp-lbl">Your XP</div>
        <div class="xp-bar-outer"><div class="xp-bar-inner" id="xpBar" style="width:${state.xp%100}%"></div></div>
      </div>
      <div class="xp-num" id="xpNum">${state.xp}</div>
    </div>
    <div class="lesson-header">
      <div class="lesson-title-area">
        <button style="background:none;border:none;color:var(--text-muted);cursor:pointer;font-size:13px;font-family:var(--font-body);margin-bottom:8px;" onclick="showPage('subjects');setActive(document.querySelectorAll('.nav-btn')[1])">← Back to ${subject.title}</button>
        <h2>${lessonData.title}</h2>
        <div class="lesson-meta">
          <span class="lesson-tag">⏱️ ${lessonData.readTime}</span>
          <span class="lesson-tag" id="chunkInfo">Section 1 of ${lessonData.chunks.length}</span>
        </div>
      </div>
      <div class="lesson-actions">
        <button class="tool-btn" onclick="toggleTTSRead()">🔊 Listen</button>
        <button class="tool-btn" onclick="showSection('flashcards')">🃏 Flashcards</button>
        <button class="tool-btn" onclick="showSection('quiz')">✅ Quiz</button>
        <button class="tool-btn" onclick="showInfographic()">📊 Infographic</button>
      </div>
    </div>
    <div class="progress-wrap">
      <div class="progress-bar-outer"><div class="progress-bar-inner" id="chunkProg" style="width:${100/lessonData.chunks.length}%"></div></div>
      <div class="progress-label" id="chunkLbl">1/${lessonData.chunks.length}</div>
    </div>
    <div id="chunkArea"></div>
    <div class="chunk-nav" id="chunkNav">
      <button class="tool-btn" id="chunkPrevBtn" style="display:none" onclick="prevChunk()">← Previous</button>
      <button class="apply-btn" id="chunkNextBtn" onclick="nextChunk()" style="font-size:15px;padding:12px 28px;">Next Section →</button>
    </div>
    <div id="section-flashcards" style="display:none;margin-top:32px;">
      <div class="section-title" style="margin-bottom:14px;">🃏 Flashcards — ${lessonData.title}</div>
      <div class="flashcard-wrap">
        <div class="flashcard" id="flashcard" onclick="flipFlashcard()">
          <div class="fc-face fc-front"><div class="fc-lbl">Question — click to flip</div><div class="fc-text" id="fcFront"></div><div class="fc-hint">👆 Click to reveal answer</div></div>
          <div class="fc-face fc-back"><div class="fc-lbl">Answer</div><div class="fc-text" id="fcBack"></div></div>
        </div>
      </div>
      <div class="fc-nav">
        <button onclick="fcNav(-1)">← Prev</button>
        <span id="fcCounter" style="padding:8px 14px;font-size:13px;font-weight:700;color:var(--text-muted)"></span>
        <button onclick="fcNav(1)">Next →</button>
      </div>
    </div>
    <div id="section-quiz" style="display:none;margin-top:32px;">
      <div class="section-title" style="margin-bottom:14px;">✅ Quiz — ${lessonData.title}</div>
      <div id="quizArea"></div>
      <div id="quizComplete" style="display:none;text-align:center;background:var(--surface);border:2px solid var(--border);border-radius:var(--radius);padding:32px;margin-top:16px;">
        <div style="font-size:52px;margin-bottom:12px;">🎉</div>
        <div style="font-size:20px;font-weight:800;margin-bottom:8px;">Quiz Complete!</div>
        <div id="quizScore" style="color:var(--text-muted);margin-bottom:20px;"></div>
        <button class="apply-btn" onclick="markChapterDone()">Mark Chapter Done ✅</button>
      </div>
    </div>
    <div id="chapterComplete" style="display:none;margin-top:24px;">
      <div class="chapter-complete-card">
        <span class="big-icon">🏆</span>
        <h3>Chapter Complete!</h3>
        <p>You earned <strong>+50 XP</strong> for finishing this chapter!</p>
        ${state.currentChapterIndex < subject.chapters.length-1
          ? `<button class="apply-btn" onclick="openChapter(state.currentSubject,${state.currentChapterIndex+1})">Next Chapter →</button>`
          : `<button class="apply-btn" onclick="showPage('subjects');setActive(document.querySelectorAll('.nav-btn')[1])">Choose Another Subject 🎓</button>`}
      </div>
    </div>
  `;
  renderChunk(0);
  loadFlashcards();
}

function renderChunk(idx){
  const data = state.lessonData;
  const chunk = data.chunks[idx];
  const area = document.getElementById('chunkArea');
  if(!area || !chunk) return;
  const iconMap = {intro:'🔭🌟📖', key:'⚡🔑💡', text:'📝🔍✏️', visual:'🖼️🎨📊'};
  let html = `<div class="content-chunk ${chunk.type==='key'?'highlight':''}">`;
  html += `<h3>${chunk.heading}</h3><p>${chunk.text}</p>`;
  if(chunk.visual){
    html += `<div class="visual-card"><span class="visual-icon">${chunk.visual.icon}</span><div class="visual-caption">${chunk.visual.caption}</div></div>`;
  } else if(state.currentMode==='visual'){
    html += `<div class="visual-card"><span class="visual-icon">${iconMap[chunk.type]||'🌟'}</span><div class="visual-caption">Visual summary: ${chunk.heading.replace(/[^a-zA-Z0-9 ]/g,'')}</div></div>`;
  }
  if(chunk.note) html += `<div class="inline-note">${chunk.note}</div>`;
  html += `<button class="read-chip" onclick="voiceGuide('${chunk.text.replace(/<[^>]+>/g,'').replace(/'/g,"'")}')">🔊 Read this section</button></div>`;
  if(state.chunkMode){ area.innerHTML = html; } else { if(idx===0) area.innerHTML=''; area.innerHTML += html; }
  const pct = ((idx+1)/data.chunks.length)*100;
  const pb = document.getElementById('chunkProg'); if(pb) pb.style.width = pct+'%';
  const pl = document.getElementById('chunkLbl'); if(pl) pl.textContent = `${idx+1}/${data.chunks.length}`;
  const ci = document.getElementById('chunkInfo'); if(ci) ci.textContent = `Section ${idx+1} of ${data.chunks.length}`;
  const prev = document.getElementById('chunkPrevBtn'); const next = document.getElementById('chunkNextBtn');
  if(prev) prev.style.display = idx>0?'flex':'none';
  if(next) next.textContent = idx<data.chunks.length-1?'Next Section →':'Go to Flashcards 🃏';
  addXP(5);
  // Tone badge
  const tc = {intro:{label:'Introduction',icon:'🔵',cls:'tone-intro'},key:{label:'Key Concept',icon:'⚡',cls:'tone-key'},visual:{label:'Visual Focus',icon:'🖼️',cls:'tone-visual'},text:{label:'Detail',icon:'📝',cls:'tone-text'}};
  const chunkEl = area.querySelector('.content-chunk');
  if(chunkEl){ const c2 = tc[chunk.type]||tc.text; const badge = document.createElement('div'); badge.className='tone-badge '+c2.cls; badge.innerHTML=c2.icon+' '+c2.label; chunkEl.insertBefore(badge,chunkEl.firstChild); }
  // Timeline
  const sidebar = document.getElementById('lessonSidebar');
  if(sidebar && state.lessonData){ const old = sidebar.querySelector('.visual-timeline'); if(old) old.remove(); sidebar.insertAdjacentHTML('beforeend', renderVisualTimeline(state.lessonData)); }
  document.body.classList.add('page-lesson-active');
}

function nextChunk(){
  if(state.chunkIndex < state.lessonData.chunks.length-1){ state.chunkIndex++; renderChunk(state.chunkIndex); }
  else { showSection('flashcards'); }
}
function prevChunk(){ if(state.chunkIndex>0){ state.chunkIndex--; renderChunk(state.chunkIndex); } }

function renderVisualTimeline(lessonData){
  const steps=[...lessonData.chunks.map((c,i)=>({label:c.heading.replace(/[^a-zA-Z0-9 &:]/g,'').trim(),type:'chunk',idx:i})),{label:'🃏 Flashcards',type:'fc'},{label:'✅ Quiz',type:'quiz'}];
  const currentIdx=state.chunkIndex;
  let html='<div class="visual-timeline"><h4>Your Progress</h4>';
  steps.forEach((step,i)=>{
    const isDone=(step.type==='chunk'&&step.idx<currentIdx)||(step.type==='fc'&&currentIdx>=lessonData.chunks.length);
    const isActive=(step.type==='chunk'&&step.idx===currentIdx);
    html+=`<div class="timeline-step ${isDone?'done':''} ${isActive?'active':''}"><div class="timeline-dot"></div><span style="font-size:11px;line-height:1.3;">${step.label.substring(0,28)}</span></div>`;
    if(i<steps.length-1) html+='<div class="timeline-line"></div>';
  });
  html+='</div>'; return html;
}

function showSection(sec){
  const fs = document.getElementById('section-flashcards'); const qs = document.getElementById('section-quiz');
  if(fs) fs.style.display = sec==='flashcards'?'block':'none';
  if(qs) qs.style.display = sec==='quiz'?'block':'none';
  if(sec==='flashcards') renderFlashcard();
  if(sec==='quiz') loadQuiz();
  const el = document.getElementById('section-'+sec); if(el) el.scrollIntoView({behavior:'smooth',block:'start'});
}
