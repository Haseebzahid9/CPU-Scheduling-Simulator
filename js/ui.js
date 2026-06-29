function showToast(message, type) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'toast toast-' + (type || 'info');

  const icon = type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ';
  toast.innerHTML = `<span>${icon}</span><span>${message}</span>`;

  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('toast-exiting');
    setTimeout(() => {
      if (toast.parentElement) toast.parentElement.removeChild(toast);
    }, 260);
  }, 3000);
}

function showElement(el) {
  if (el) el.classList.remove('hidden');
}

function hideElement(el) {
  if (el) el.classList.add('hidden');
}

function toggleTheme() {
  const html  = document.documentElement;
  const state = getState();
  const next  = state.theme === 'light' ? 'dark' : 'light';
  html.setAttribute('data-theme', next);
  setState({ theme: next });
  const btn  = document.getElementById('theme-toggle');
  btn.textContent = next === 'dark' ? '☀' : '☾';
  btn.setAttribute('aria-label', next === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
}

function setRunButtonLoading(loading) {
  const btn = document.getElementById('run-btn');
  if (loading) {
    btn.classList.add('running');
    btn.innerHTML = `<span class="btn-icon spin">⟳</span> Running…`;
  } else {
    btn.classList.remove('running');
    btn.innerHTML = `<span class="btn-icon">▶</span> Run Simulation`;
  }
}

function clearAllInputInvalid() {
  document.querySelectorAll('.table-input.invalid, .process-table input.invalid')
    .forEach(el => el.classList.remove('invalid'));
}

function showValidationError(message) {
  const msg = document.getElementById('validation-msg');
  msg.textContent = '⚠ ' + message;
  msg.classList.remove('hidden');
}

function hideValidationError() {
  const msg = document.getElementById('validation-msg');
  msg.textContent = '';
  msg.classList.add('hidden');
}
