/* ======================================================
   FLASHCARDS
====================================================== */

function loadFlashcards(){ state.flashcardIndex = 0; renderFlashcard(); }

function renderFlashcard(){
  const cards = state.lessonData && state.lessonData.flashcards;
  if(!cards || !cards.length) return;
  const idx = state.flashcardIndex; const el = document.getElementById('flashcard'); if(!el) return;
  el.classList.remove('flipped');
  document.getElementById('fcFront').textContent = cards[idx].front;
  document.getElementById('fcBack').textContent = cards[idx].back;
  document.getElementById('fcCounter').textContent = `${idx+1} / ${cards.length}`;
}

function flipFlashcard(){ const el = document.getElementById('flashcard'); if(!el) return; el.classList.toggle('flipped'); if(el.classList.contains('flipped')) addXP(2); }
function fcNav(dir){ const cards = state.lessonData.flashcards; state.flashcardIndex = Math.max(0, Math.min(cards.length-1, state.flashcardIndex+dir)); renderFlashcard(); }
