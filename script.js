let currentRole = 'student';

function selectRole(role) {
  currentRole = role;
  document.querySelectorAll('.role-btn').forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');
}

function handleLogin(e) {
  e.preventDefault();
  document.getElementById('auth-screen').classList.remove('active');
  document.getElementById('main-nav').classList.remove('hidden');
  document.getElementById('user-display').innerText = `Logged in as: ${currentRole.toUpperCase()}`;

  if (currentRole === 'student') {
    showScreen('student-dashboard');
  } else {
    showScreen('company-dashboard');
  }
}

function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(screenId).classList.add('active');
}

function logout() {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('main-nav').classList.add('hidden');
  document.getElementById('auth-screen').classList.add('active');
}

function applyToCompany() {
  const company = document.getElementById('company-select').value;
  alert(`Application successfully submitted to ${company}!`);
}

function submitTest() {
  let score = 0;
  const q1 = document.querySelector('input[name="q1"]:checked');
  const q2 = document.querySelector('input[name="q2"]:checked');

  if (q1 && q1.value === "1") score++;
  if (q2 && q2.value === "1") score++;

  document.getElementById('test-score').innerText = score;
  document.getElementById('test-quiz').classList.add('hidden');
  document.getElementById('test-analytics').classList.remove('hidden');
}

function saveRequirement(e) {
  e.preventDefault();
  alert('Job requirement updated and posted to student feeds.');
}

function filterCandidates() {
  const filterValue = document.getElementById('resume-filter').value.toLowerCase();
  const rows = document.querySelectorAll('.applicant-row');

  rows.forEach(row => {
    const text = row.innerText.toLowerCase();
    row.style.display = text.includes(filterValue) ? '' : 'none';
  });
}