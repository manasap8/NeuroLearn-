/* ======================================================
   CHATBOT
====================================================== */

function toggleChatbot(){ document.getElementById('chatbotWindow').classList.toggle('open'); }

async function sendChat(){
  const input=document.getElementById('chatInput'); const msg=input.value.trim(); if(!msg) return;
  const messages=document.getElementById('chatMessages');
  const userMsg=document.createElement('div'); userMsg.className='msg user'; userMsg.textContent=msg; messages.appendChild(userMsg);
  const thinkMsg=document.createElement('div'); thinkMsg.className='msg bot thinking'; thinkMsg.textContent='🤔 Thinking...'; messages.appendChild(thinkMsg);
  input.value=''; messages.scrollTop=messages.scrollHeight;
  await new Promise(r=>setTimeout(r,600)); thinkMsg.remove();
  const lower=msg.toLowerCase(); let response='';
  if(state.lessonData && state.lessonData.chunks){ for(const chunk of state.lessonData.chunks){ const plain=chunk.text.replace(/<[^>]+>/g,''); const words=lower.replace(/\b(what|is|are|how|why|explain|tell|me|about|the|a|an)\b/g,'').trim(); if(words.length>2 && plain.toLowerCase().includes(words.split(' ')[0])){ response=`📖 From the current lesson: ${plain.substring(0,180)}...`; break; } } }
  if(!response){ for(const [key,val] of Object.entries(BOT_KB)){ if(lower.includes(key)){ response=val; break; } } }
  if(!response) response='🌟 Great question! Ask me about photosynthesis, grammar, computers, history, geography and more. I\'ll explain it simply!';
  const botMsg=document.createElement('div'); botMsg.className='msg bot'; botMsg.textContent=response; messages.appendChild(botMsg); messages.scrollTop=messages.scrollHeight;
}
