/* ======================================================
   APP INITIALIZATION
====================================================== */

function init(){
  // Check existing session
  const session = getSession();
  if (session && session.username) {
    // Validate session is still valid (simple check)
    const users = getUsers();
    if (users[session.username]) {
      enterApp(session, users[session.username].mode || 'default');
    } else {
      saveSession(null);
      showAuthScreen();
    }
  } else {
    // Show auth screen
    showAuthScreen();
  }

  // Init mermaid
  if(window.mermaid){ mermaid.initialize({startOnLoad:false,theme:'default',securityLevel:'loose'}); }

  // Exit focus btn initial state
  document.getElementById('exitFocusBtn').style.display = 'none';
  document.getElementById('focusModeBtn').style.display = '';
}

init();
