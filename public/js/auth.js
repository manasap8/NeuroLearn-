/* ======================================================
   AUTH SYSTEM — Full User Management
====================================================== */

// Simple password hashing (for demo — in production use bcrypt on server)
function hashPassword(pw) {
  let hash = 0;
  for (let i = 0; i < pw.length; i++) {
    const char = pw.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return 'h_' + Math.abs(hash).toString(36) + '_' + pw.length;
}

function getUsers() {
  try { return JSON.parse(localStorage.getItem('nl_users') || '{}'); } catch(e) { return {}; }
}
function saveUsers(users) {
  localStorage.setItem('nl_users', JSON.stringify(users));
}
function getSession() {
  try { return JSON.parse(localStorage.getItem('nl_session') || 'null'); } catch(e) { return null; }
}
function saveSession(session) {
  if (session) localStorage.setItem('nl_session', JSON.stringify(session));
  else localStorage.removeItem('nl_session');
}

let authPendingMode = 'default';

function switchAuthTab(tab) {
  document.getElementById('tabLogin').classList.toggle('active', tab === 'login');
  document.getElementById('tabSignup').classList.toggle('active', tab === 'signup');
  document.getElementById('panelLogin').classList.toggle('active', tab === 'login');
  document.getElementById('panelSignup').classList.toggle('active', tab === 'signup');
  clearAuthErrors();
}

function clearAuthErrors() {
  ['loginError','signupError','signupSuccess'].forEach(id => {
    const el = document.getElementById(id);
    if (el) { el.classList.remove('show'); el.textContent = ''; }
  });
  document.querySelectorAll('.auth-input').forEach(el => el.classList.remove('error'));
}

function showAuthError(id, msg) {
  const el = document.getElementById(id);
  if (el) { el.textContent = msg; el.classList.add('show'); }
}

function togglePw(inputId, btn) {
  const inp = document.getElementById(inputId);
  if (!inp) return;
  if (inp.type === 'password') { inp.type = 'text'; btn.textContent = '🙈'; }
  else { inp.type = 'password'; btn.textContent = '👁️'; }
}

function checkUsername(input) {
  const users = getUsers();
  const val = input.value.toLowerCase().trim();
  if (val.length > 2 && users[val]) {
    input.classList.add('error');
  } else {
    input.classList.remove('error');
  }
}

function checkPwStrength(pw) {
  const fill = document.getElementById('pwStrengthFill');
  const label = document.getElementById('pwStrengthLabel');
  if (!fill || !label) return;
  let score = 0;
  if (pw.length >= 6) score++;
  if (pw.length >= 10) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  const pct = (score / 5) * 100;
  const colors = ['#E04040', '#E8603A', '#F0A020', '#3AAF6B', '#2DB89E'];
  const labels = ['Too weak', 'Weak', 'Fair', 'Strong', 'Very strong'];
  fill.style.width = pct + '%';
  fill.style.background = colors[Math.min(score - 1, 4)] || '#E04040';
  label.textContent = pw.length > 0 ? labels[Math.min(score - 1, 4)] || 'Too weak' : '';
  label.style.color = colors[Math.min(score - 1, 4)] || 'rgba(255,255,255,0.5)';
}

function selectAuthMood(el) {
  document.querySelectorAll('.auth-mood-chip').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  authPendingMode = el.dataset.mode;
}

function doLogin() {
  clearAuthErrors();
  const username = document.getElementById('loginUsername').value.trim().toLowerCase();
  const password = document.getElementById('loginPassword').value;

  if (!username) { document.getElementById('loginUsername').classList.add('error'); showAuthError('loginError', '⚠️ Please enter your username'); return; }
  if (!password) { document.getElementById('loginPassword').classList.add('error'); showAuthError('loginError', '⚠️ Please enter your password'); return; }

  const users = getUsers();
  const user = users[username];

  if (!user) { showAuthError('loginError', '❌ No account found with that username. Try signing up!'); return; }
  if (user.passwordHash !== hashPassword(password)) {
    document.getElementById('loginPassword').classList.add('error');
    showAuthError('loginError', '❌ Incorrect password. Please try again.');
    return;
  }

  // Success!
  const btn = document.getElementById('loginBtn');
  btn.textContent = '✅ Signing in...';
  btn.disabled = true;

  const session = { username, name: user.name, email: user.email, loginTime: Date.now() };
  saveSession(session);

  setTimeout(() => enterApp(session, user.mode || 'default'), 700);
}

function doSignup() {
  clearAuthErrors();
  const name = document.getElementById('signupName').value.trim();
  const username = document.getElementById('signupUsername').value.trim().toLowerCase();
  const email = document.getElementById('signupEmail').value.trim();
  const password = document.getElementById('signupPassword').value;

  if (!name) { document.getElementById('signupName').classList.add('error'); showAuthError('signupError', '⚠️ Please enter your name'); return; }
  if (!username || username.length < 3) { document.getElementById('signupUsername').classList.add('error'); showAuthError('signupError', '⚠️ Username must be at least 3 characters'); return; }
  if (!/^[a-z0-9_]+$/.test(username)) { document.getElementById('signupUsername').classList.add('error'); showAuthError('signupError', '⚠️ Username can only contain letters, numbers, and underscores'); return; }
  if (!email || !email.includes('@')) { document.getElementById('signupEmail').classList.add('error'); showAuthError('signupError', '⚠️ Please enter a valid email address'); return; }
  if (!password || password.length < 6) { document.getElementById('signupPassword').classList.add('error'); showAuthError('signupError', '⚠️ Password must be at least 6 characters'); return; }

  const users = getUsers();
  if (users[username]) { document.getElementById('signupUsername').classList.add('error'); showAuthError('signupError', '❌ That username is already taken — try another!'); return; }

  const btn = document.getElementById('signupBtn');
  btn.textContent = '✨ Creating account...';
  btn.disabled = true;

  // Create user
  const newUser = {
    name,
    email,
    passwordHash: hashPassword(password),
    mode: authPendingMode,
    createdAt: Date.now(),
    xp: 0,
    lessonsCompleted: 0,
    quizzesCorrect: 0,
    streak: 0,
    lastStudyDate: ''
  };
  users[username] = newUser;
  saveUsers(users);

  const successEl = document.getElementById('signupSuccess');
  successEl.textContent = `✅ Account created! Welcome, ${name}! Signing you in...`;
  successEl.classList.add('show');

  const session = { username, name, email, loginTime: Date.now() };
  saveSession(session);

  setTimeout(() => enterApp(session, authPendingMode), 1200);
}

function doDemo() {
  const users = getUsers();
  const demoUser = {
    name: 'Demo Learner',
    email: 'demo@neurolearn.app',
    passwordHash: hashPassword('demo123'),
    mode: 'default',
    createdAt: Date.now(),
    xp: 120,
    lessonsCompleted: 3,
    quizzesCorrect: 8,
    streak: 2,
    lastStudyDate: new Date().toDateString()
  };
  users['demo'] = demoUser;
  saveUsers(users);

  const session = { username: 'demo', name: 'Demo Learner', email: 'demo@neurolearn.app', loginTime: Date.now() };
  saveSession(session);

  const btn = document.querySelector('#panelLogin .auth-btn:last-child');
  if (btn) { btn.textContent = '🎮 Starting demo...'; btn.disabled = true; }

  setTimeout(() => enterApp(session, 'default'), 700);
}

function enterApp(session, mode) {
  // Load user-specific state
  const users = getUsers();
  const user = users[session.username] || {};

  // Merge user data into state
  state.xp = user.xp || 0;
  state.lessonsCompleted = user.lessonsCompleted || 0;
  state.quizzesCorrect = user.quizzesCorrect || 0;
  state.streak = user.streak || 0;
  state.lastStudyDate = user.lastStudyDate || '';
  state.currentUser = session;

  // Apply mode
  const userMode = mode || user.mode || 'default';
  applyMode(userMode);

  // Update nav avatar
  updateUserNav(session);

  // Hide auth overlay
  const overlay = document.getElementById('authOverlay');
  overlay.classList.add('hide');
  setTimeout(() => { overlay.style.display = 'none'; }, 500);

  // Update stats
  updateStreakUI();
  document.getElementById('stat-lessons').textContent = state.lessonsCompleted;
  document.getElementById('stat-xp').textContent = state.xp;
  document.getElementById('stat-quizzes').textContent = state.quizzesCorrect;

  // Welcome reward
  setTimeout(() => showReward('🎉', `Welcome back, ${session.name.split(' ')[0]}!`, `${state.streak} day streak 🔥`), 800);
}

function updateUserNav(session) {
  if (!session) return;
  const initial = (session.name || session.username || '?')[0].toUpperCase();
  document.getElementById('userAvatarInitial').textContent = initial;
  document.getElementById('dropdownName').textContent = session.name || session.username;
  document.getElementById('dropdownEmail').textContent = session.email || '';
  document.getElementById('settingsUsername').textContent = '👤 ' + (session.username || '');
  document.getElementById('settingsEmail').textContent = session.email || '';
}

function toggleUserDropdown() {
  document.getElementById('userDropdown').classList.toggle('open');
}

document.addEventListener('click', e => {
  if (!e.target.closest('.nav-right')) {
    const dd = document.getElementById('userDropdown');
    if (dd) dd.classList.remove('open');
  }
});

function switchAccount() {
  toggleUserDropdown();
  saveSession(null);
  showAuthScreen();
}

function doLogout() {
  // Save current state to user account
  const session = getSession();
  if (session) {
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
  }
  saveSession(null);
  showAuthScreen();
}

function showAuthScreen() {
  const overlay = document.getElementById('authOverlay');
  overlay.style.display = 'flex';
  overlay.style.opacity = '1';
  overlay.classList.remove('hide');
  // Reset form
  clearAuthErrors();
  switchAuthTab('login');
  document.getElementById('loginUsername').value = '';
  document.getElementById('loginPassword').value = '';
  document.getElementById('loginBtn').textContent = 'Sign In →';
  document.getElementById('loginBtn').disabled = false;
  document.getElementById('signupBtn').textContent = 'Create Account 🚀';
  document.getElementById('signupBtn').disabled = false;
}

// Keyboard shortcut: Enter to login
document.getElementById('loginPassword').addEventListener('keydown', e => { if (e.key === 'Enter') doLogin(); });
document.getElementById('loginUsername').addEventListener('keydown', e => { if (e.key === 'Enter') doLogin(); });
