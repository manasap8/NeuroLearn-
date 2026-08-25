/* ======================================================
   QUIZ & CHAPTER COMPLETION
====================================================== */

function loadQuiz(){
  const quizzes = state.lessonData.quiz; state.quizAnswers = {}; state.quizTotal = quizzes.length;
  const area = document.getElementById('quizArea'); const complete = document.getElementById('quizComplete');
  if(complete) complete.style.display='none';
  area.innerHTML = quizzes.map((q,qi)=>`
    <div class="quiz-card" id="qc-${qi}"><h3>Q${qi+1}. ${q.q}</h3>
    <div class="quiz-options">${q.options.map((opt,oi)=>`<button class="quiz-option" id="qo-${qi}-${oi}" onclick="answerQuiz(${qi},${oi})">${String.fromCharCode(65+oi)}. ${opt}</button>`).join('')}</div>
    <div class="quiz-feedback" id="qfb-${qi}"></div></div>`).join('');
}

function answerQuiz(qi, oi){
  if(state.quizAnswers[qi]!==undefined) return;
  const quizzes = state.lessonData.quiz; const correct = quizzes[qi].answer;
  state.quizAnswers[qi] = oi;
  const chosen = document.getElementById(`qo-${qi}-${oi}`); const correctBtn = document.getElementById(`qo-${qi}-${correct}`); const fb = document.getElementById(`qfb-${qi}`);
  document.querySelectorAll(`#qc-${qi} .quiz-option`).forEach(b=>{b.disabled=true;});
  if(oi===correct){ chosen.classList.add('correct'); fb.className='quiz-feedback show correct-fb'; fb.innerHTML=`✅ ${quizzes[qi].explanation}`; addXP(20); state.quizzesCorrect++; saveState(); }
  else { chosen.classList.add('wrong'); correctBtn.classList.add('correct'); fb.className='quiz-feedback show wrong-fb'; fb.innerHTML=`❌ Not quite! ${quizzes[qi].explanation}`; }
  if(Object.keys(state.quizAnswers).length===state.quizTotal){
    setTimeout(()=>{
      const correctCount = Object.entries(state.quizAnswers).filter(([qi,oi])=>quizzes[parseInt(qi)].answer===parseInt(oi)).length;
      document.getElementById('quizScore').textContent = `You got ${correctCount} out of ${state.quizTotal} correct! 🎉`;
      document.getElementById('quizComplete').style.display='block'; confetti();
    }, 800);
  }
}

function markChapterDone(){
  const ch = state.currentSubject.chapters[state.currentChapterIndex];
  if(!ch.done){
    ch.done = true; state.lessonsCompleted++; addXP(50);
    const today = new Date().toDateString();
    if(state.lastStudyDate !== today){
      const yesterday = new Date(); yesterday.setDate(yesterday.getDate()-1);
      if(state.lastStudyDate === yesterday.toDateString()) state.streak++;
      else if(!state.lastStudyDate) state.streak = 1;
      else state.streak = 1;
      state.lastStudyDate = today;
    }
    updateStreakUI(); saveState();
  }
  renderSidebar(state.currentSubject, state.currentChapterIndex);
  const cc = document.getElementById('chapterComplete');
  if(cc){ cc.style.display='block'; cc.scrollIntoView({behavior:'smooth',block:'center'}); }
  showReward('🏆','Chapter Complete!',`+50 XP earned! Streak: ${state.streak} 🔥`); confetti();
}
