/* ======================================================
   STATE & CORE HELPERS
====================================================== */

let state = {
  currentMode:'default', xp:0, lessonsCompleted:0, quizzesCorrect:0,
  streak:0, lastStudyDate:'', ttsEnabled:false, wordDefEnabled:true,
  voiceGuideEnabled:false, chunkMode:true, pomoDuration:25,
  focusMode:false, chunkIndex:0, lessonData:null, flashcardIndex:0,
  currentSubject:null, currentChapter:null, currentChapterIndex:0,
  pomoSecondsLeft:25*60, pomoSessions:0, pomoRunning:false,
  isSpeaking:false, quizAnswers:{}, quizTotal:0, pomoTimerID:null,
  currentUser:null
};

function saveState() {
  const session = getSession();
  if (!session) return;
  const users = getUsers();
  if (users[session.username]) {
    users[session.username].xp = state.xp;
    users[session.username].lessonsCompleted = state.lessonsCompleted;
    users[session.username].quizzesCorrect = state.quizzesCorrect;
    users[session.username].streak = state.streak;
    users[session.username].lastStudyDate = state.lastStudyDate;
    users[session.username].mode = state.currentMode;
    saveUsers(users);
  }
  // Also save to local key for quick access
  const s = {...state};
  delete s.lessonData; delete s.quizAnswers; delete s.pomoTimerID;
  localStorage.setItem('nl_state_' + (session.username || 'guest'), JSON.stringify(s));
}

function addXP(n){
  state.xp += n; const xb=document.getElementById('xpBar'); const xn=document.getElementById('xpNum');
  if(xb) xb.style.width=(state.xp%100)+'%'; if(xn) xn.textContent=state.xp; saveState();
}

function toggleFocusMode(){
  state.focusMode = !state.focusMode; document.body.classList.toggle('focus-mode', state.focusMode);
  document.getElementById('focusModeBtn').style.display = state.focusMode?'none':'';
  document.getElementById('exitFocusBtn').style.display = state.focusMode?'inline-flex':'none';
}

function showReward(icon,title,sub){
  const b=document.getElementById('rewardBanner');
  document.getElementById('rewardIcon').textContent=icon; document.getElementById('rewardTitle').textContent=title; document.getElementById('rewardSub').textContent=sub;
  b.classList.add('show'); clearTimeout(b._t); b._t=setTimeout(()=>b.classList.remove('show'),3500);
}

function confetti(){
  const cols=['#4A5CE8','#E8603A','#2DB89E','#C062B8','#F0A020','#FFD700'];
  for(let i=0;i<45;i++){
    const el=document.createElement('div'); el.className='confetti-piece';
    el.style.left=Math.random()*100+'vw'; el.style.background=cols[Math.floor(Math.random()*cols.length)];
    const size=6+Math.random()*9; el.style.width=el.style.height=size+'px';
    el.style.animationDuration=(1.4+Math.random()*2.2)+'s'; el.style.animationDelay=Math.random()*0.6+'s';
    document.body.appendChild(el); setTimeout(()=>el.remove(),4000);
  }
}

function updateStreakUI(){ document.getElementById('streakNum').textContent=state.streak; const ds=document.getElementById('stat-streak'); if(ds) ds.textContent=state.streak; }
