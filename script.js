// ======= REGISTER ELEMENTS =======
const regForm = document.getElementById('registrationForm');
const fullname = document.getElementById('fullname');
const email = document.getElementById('email');
const password = document.getElementById('password');
const togglePwd = document.getElementById('togglePwd');
const submitBtn = document.getElementById('submitBtn');
const resetBtn = document.getElementById('resetBtn');

const nameMsg = document.getElementById('name-msg');
const emailMsg = document.getElementById('email-msg');
const pwdMsg = document.getElementById('pwd-msg');
const successMsg = document.getElementById('success-msg');

const strengthBar = document.getElementById('strength-bar');
const jsonPreview = document.getElementById('json-preview');

// ======= LOGIN ELEMENTS =======
const loginForm = document.getElementById('loginForm');
const loginEmail = document.getElementById('loginEmail');
const loginPassword = document.getElementById('loginPassword');
const loginBtn = document.getElementById('loginBtn');
const loginMsg = document.getElementById('login-msg');
const toggleLoginPwd = document.getElementById('toggleLoginPwd');

// ======= SWITCH FORMS =======
const showLogin = document.getElementById('showLogin');
const showRegister = document.getElementById('showRegister');
showLogin.addEventListener('click', (e)=>{ e.preventDefault(); regForm.classList.add('hidden'); loginForm.classList.remove('hidden'); });
showRegister.addEventListener('click', (e)=>{ e.preventDefault(); loginForm.classList.add('hidden'); regForm.classList.remove('hidden'); });

// ======= POPUP =======
const popup = document.getElementById('popup');
const popupContent = document.getElementById('popup-content');
function showPopup(msg, type='info') {
  popupContent.textContent = msg;
  popup.className = `popup ${type}`;
  popup.classList.remove('hidden');
  setTimeout(()=>popup.classList.add('hidden'), 2500);
}

// ======= HELPERS =======
const trimVal = el => el.value.trim();
const showError = (elMsg, text) => { elMsg.textContent = text; elMsg.classList.remove('ok'); elMsg.classList.add('error'); };
const showOk = (elMsg, text) => { elMsg.textContent = text || ''; elMsg.classList.remove('error'); elMsg.classList.add('ok'); };

// ======= VALIDATION =======
function validateName() {
  const v = trimVal(fullname);
  if (!v) { showError(nameMsg, 'Full name is required'); return false; }
  if (v.length < 3) { showError(nameMsg, 'Name too short'); return false; }
  if (/^\d+$/.test(v)) { showError(nameMsg, 'Invalid name'); return false; }
  showOk(nameMsg, 'Looks good');
  return true;
}
function validateEmail() {
  const v = trimVal(email).toLowerCase();
  if (!v) { showError(emailMsg, 'Email is required'); return false; }
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!re.test(v)) { showError(emailMsg, 'Enter a valid email'); return false; }
  showOk(emailMsg, 'Valid email');
  return true;
}
function passwordScore(pw) {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return score;
}
function validatePassword() {
  const v = password.value;
  if (!v) { showError(pwdMsg, 'Password is required'); updateStrength(0); return false; }
  const score = passwordScore(v);
  updateStrength(score);
  if (v.length < 8) { showError(pwdMsg, 'Use at least 8 characters'); return false; }
  if (score < 2) { showError(pwdMsg, 'Try a stronger password'); return false; }
  showOk(pwdMsg, 'Strong password');
  return true;
}
function updateStrength(score) {
  const pct = (score / 4) * 100;
  strengthBar.style.width = pct + '%';
  strengthBar.style.background = score <= 1 ? 'var(--danger)' : score === 2 ? 'orange' : score === 3 ? 'var(--accent-2)' : 'var(--success)';
}

// ======= EVENTS =======
fullname.addEventListener('input', ()=>{ validateName(); updateJSONPreview(); });
email.addEventListener('input', ()=>{ validateEmail(); updateJSONPreview(); });
password.addEventListener('input', ()=>{ validatePassword(); updateJSONPreview(); });
togglePwd.addEventListener('click', ()=>{ password.type = password.type==='password'?'text':'password'; togglePwd.textContent=password.type==='password'?'Show':'Hide'; });
resetBtn.addEventListener('click', ()=>{ regForm.reset(); strengthBar.style.width='0%'; nameMsg.textContent=emailMsg.textContent=pwdMsg.textContent=successMsg.textContent=''; jsonPreview.textContent='{ }'; });
toggleLoginPwd.addEventListener('click', ()=>{ loginPassword.type = loginPassword.type==='password'?'text':'password'; toggleLoginPwd.textContent=loginPassword.type==='password'?'Show':'Hide'; });

// ======= REGISTER SUBMIT =======
regForm.addEventListener('submit', e=>{
  e.preventDefault();
  if (!validateName() || !validateEmail() || !validatePassword()) return;
  const data = { fullname: trimVal(fullname), email: trimVal(email).toLowerCase(), password: password.value };
  jsonPreview.textContent = JSON.stringify(data, null, 2);
  submitBtn.disabled=true; submitBtn.textContent='Registering...';
  fetch('register.php',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
  .then(res=>res.json())
  .then(result=>{
    if(result.status==='success'){ showPopup(result.message,'success'); regForm.reset(); updateStrength(0); }
    else showPopup(result.message,'error');
  })
  .catch(()=>showPopup('Network error','error'))
  .finally(()=>{submitBtn.disabled=false; submitBtn.textContent='Register';});
});

// ======= LOGIN SUBMIT =======
loginForm.addEventListener('submit', e=>{
  e.preventDefault();
  const data = { email: trimVal(loginEmail), password: loginPassword.value };
  loginBtn.disabled=true; loginBtn.textContent='Logging in...';
  fetch('login.php',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
  .then(res=>res.json())
  .then(result=>{
    if(result.status==='success'){ showPopup(result.message,'success'); setTimeout(()=>window.location='dashboard.php',1200); }
    else showPopup(result.message,'error');
  })
  .catch(()=>showPopup('Network error','error'))
  .finally(()=>{loginBtn.disabled=false; loginBtn.textContent='Login';});
});

function updateJSONPreview(){
  const data = { fullname: trimVal(fullname)||'', email: trimVal(email).toLowerCase()||'', password: password.value?'*'.repeat(Math.min(12,password.value.length)):'' };
  jsonPreview.textContent = JSON.stringify(data,null,2);
}

updateStrength(0);
jsonPreview.textContent = '{ }';
