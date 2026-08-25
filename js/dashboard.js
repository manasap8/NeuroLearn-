/* ======================================================
   DASHBOARD & ANALYTICS CHARTS
====================================================== */

function renderDashboard(){
  document.getElementById('stat-lessons').textContent = state.lessonsCompleted;
  document.getElementById('stat-xp').textContent = state.xp;
  document.getElementById('stat-quizzes').textContent = state.quizzesCorrect;
  document.getElementById('stat-streak').textContent = state.streak;
  const sp = document.getElementById('subjectProgress');
  sp.innerHTML = SUBJECTS.map(s=>{ const done=s.chapters.filter(c=>c.done).length; const pct=Math.round(done/s.chapters.length*100); return `<div style="margin-bottom:14px;"><div style="display:flex;justify-content:space-between;font-size:14px;font-weight:700;margin-bottom:5px;"><span>${s.icon} ${s.title}</span><span style="color:var(--text-muted)">${done}/${s.chapters.length}</span></div><div style="height:9px;background:var(--surface2);border-radius:5px;overflow:hidden;"><div style="width:${pct}%;height:100%;background:${s.color};border-radius:5px;transition:width 0.5s;"></div></div></div>`; }).join('');
  renderPomoTime(); renderPomoDots();
  const startBtn=document.getElementById('pomoBtnStart'); if(startBtn) startBtn.textContent=state.pomoRunning?'⏸ Pause':(state.pomoSecondsLeft<state.pomoDuration*60?'▶ Resume':'▶ Start');
  setTimeout(()=>{ if(window.mermaid){ mermaid.initialize({startOnLoad:false,theme:'default',securityLevel:'loose'}); mermaid.init(undefined,'.mermaid'); } }, 200);
  setTimeout(renderXPChart, 100);
}

function renderXPChart(){
  const canvas=document.getElementById('xpChart'); if(!canvas) return;
  const ctx=canvas.getContext('2d'); const W=canvas.offsetWidth||600; const H=110;
  canvas.width=W; canvas.height=H; ctx.clearRect(0,0,W,H);
  const vals=SUBJECTS.map(s=>{const done=s.chapters.filter(c=>c.done).length; return done*50+done*4*20;});
  const colors=SUBJECTS.map(s=>s.color); const labels=SUBJECTS.map(s=>s.icon+' '+s.title.substring(0,6));
  const max=Math.max(...vals,50); const barW=W/SUBJECTS.length;
  SUBJECTS.forEach((s,i)=>{ const barH=(vals[i]/max)*(H-30); const x=i*barW+barW*0.15; const y=H-barH-20; ctx.fillStyle=colors[i]; ctx.beginPath(); ctx.roundRect(x,y,barW*0.7,barH,[4,4,0,0]); ctx.fill(); ctx.fillStyle='#888'; ctx.font='10px sans-serif'; ctx.textAlign='center'; ctx.fillText(labels[i],x+barW*0.35,H-6); if(vals[i]>0){ ctx.fillStyle=colors[i]; ctx.font='bold 10px sans-serif'; ctx.fillText(vals[i]+'xp',x+barW*0.35,y-3); } });
}
