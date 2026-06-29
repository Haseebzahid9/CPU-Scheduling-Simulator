const DEFAULT_PROCESSES = [
  { id: 'P1', arrivalTime: 0, burstTime: 6, priority: 2 },
  { id: 'P2', arrivalTime: 2, burstTime: 4, priority: 1 },
  { id: 'P3', arrivalTime: 4, burstTime: 8, priority: 3 },
  { id: 'P4', arrivalTime: 6, burstTime: 3, priority: 2 }
];

let processCounter = 5;

// ── Row creation ─────────────────────────────────────────────────────────────

function createProcessRow(data, animate) {
  const algo = getState().algorithm;
  const showPriority = algo === 'priority';
  const tr = document.createElement('tr');
  tr.dataset.pid = data.id;
  if (animate) tr.classList.add('row-entering');

  const numCell = document.createElement('td');
  numCell.className = 'col-num';
  numCell.textContent = data.rowNum || '';
  tr.appendChild(numCell);

  // PID badge cell
  const pidCell = document.createElement('td');
  const badge = document.createElement('span');
  badge.className = 'pid-badge';
  badge.dataset.pid = data.id;
  badge.textContent = data.id;
  pidCell.appendChild(badge);
  tr.appendChild(pidCell);

  // Arrival Time
  const atCell = document.createElement('td');
  const atInput = document.createElement('input');
  atInput.type = 'number';
  atInput.min = '0';
  atInput.value = data.arrivalTime !== undefined ? data.arrivalTime : '';
  atInput.placeholder = '0';
  atInput.dataset.field = 'arrivalTime';
  atCell.appendChild(atInput);
  tr.appendChild(atCell);

  // Burst Time
  const btCell = document.createElement('td');
  const btInput = document.createElement('input');
  btInput.type = 'number';
  btInput.min = '1';
  btInput.value = data.burstTime !== undefined ? data.burstTime : '';
  btInput.placeholder = '1';
  btInput.dataset.field = 'burstTime';
  btCell.appendChild(btInput);
  tr.appendChild(btCell);

  // Priority
  const prCell = document.createElement('td');
  prCell.id = 'priority-col-' + data.id;
  if (!showPriority) prCell.classList.add('hidden');
  const prInput = document.createElement('input');
  prInput.type = 'number';
  prInput.min = '1';
  prInput.value = data.priority !== undefined ? data.priority : '';
  prInput.placeholder = '1';
  prInput.dataset.field = 'priority';
  prCell.appendChild(prInput);
  tr.appendChild(prCell);

  // Delete button
  const actionCell = document.createElement('td');
  actionCell.className = 'col-action';
  const delBtn = document.createElement('button');
  delBtn.className = 'delete-row-btn';
  delBtn.dataset.pid = data.id;
  delBtn.title = 'Remove process';
  delBtn.textContent = '✕';
  actionCell.appendChild(delBtn);
  tr.appendChild(actionCell);

  return tr;
}

function renumberRows() {
  const rows = document.querySelectorAll('#process-tbody tr');
  rows.forEach((row, i) => {
    row.cells[0].textContent = i + 1;
  });
}

// ── Read table data ───────────────────────────────────────────────────────────

function readTableProcesses() {
  const rows = document.querySelectorAll('#process-tbody tr');
  const procs = [];
  rows.forEach(row => {
    const pid = row.dataset.pid;
    const atEl = row.querySelector('[data-field="arrivalTime"]');
    const btEl = row.querySelector('[data-field="burstTime"]');
    const prEl = row.querySelector('[data-field="priority"]');
    procs.push({
      id:          pid,
      arrivalTime: atEl ? parseInt(atEl.value) : 0,
      burstTime:   btEl ? parseInt(btEl.value) : 1,
      priority:    prEl ? parseInt(prEl.value) : 1,
      _atEl: atEl, _btEl: btEl, _prEl: prEl
    });
  });
  return procs;
}

// ── Toggle priority column visibility ────────────────────────────────────────

function updatePriorityColumn() {
  const algo   = getState().algorithm;
  const header = document.getElementById('priority-header');
  const cells  = document.querySelectorAll('#process-tbody td[id^="priority-col-"]');
  if (algo === 'priority') {
    header.classList.remove('hidden');
    cells.forEach(c => c.classList.remove('hidden'));
  } else {
    header.classList.add('hidden');
    cells.forEach(c => c.classList.add('hidden'));
  }
}

function updateQuantumVisibility() {
  const algo = getState().algorithm;
  const qg   = document.getElementById('quantum-group');
  if (algo === 'rr') qg.classList.remove('hidden');
  else qg.classList.add('hidden');
}

// ── Load default rows ─────────────────────────────────────────────────────────

function loadDefaultRows() {
  const tbody = document.getElementById('process-tbody');
  tbody.innerHTML = '';
  processCounter = 5;
  DEFAULT_PROCESSES.forEach((p, i) => {
    const row = createProcessRow({ ...p, rowNum: i + 1 }, false);
    tbody.appendChild(row);
  });
}

// ── Add process ───────────────────────────────────────────────────────────────

function addProcess() {
  const tbody = document.getElementById('process-tbody');
  const rowCount = tbody.querySelectorAll('tr').length;
  const id = 'P' + processCounter++;
  const row = createProcessRow({ id, rowNum: rowCount + 1 }, true);
  tbody.appendChild(row);
  // Focus arrival time of new row
  const firstInput = row.querySelector('input');
  if (firstInput) firstInput.focus();
}

// ── Remove last row ───────────────────────────────────────────────────────────

function removeLastRow() {
  const tbody = document.getElementById('process-tbody');
  const rows  = tbody.querySelectorAll('tr');
  if (rows.length > 1) tbody.removeChild(rows[rows.length - 1]);
  renumberRows();
}

// ── Delete specific row ───────────────────────────────────────────────────────

function deleteRow(pid) {
  const tbody = document.getElementById('process-tbody');
  const row   = tbody.querySelector(`tr[data-pid="${pid}"]`);
  if (row) tbody.removeChild(row);
  renumberRows();
}

// ── Randomize ─────────────────────────────────────────────────────────────────

function randomizeProcesses() {
  const tbody = document.getElementById('process-tbody');
  tbody.innerHTML = '';
  processCounter = 6;
  for (let i = 1; i <= 5; i++) {
    const row = createProcessRow({
      id:          'P' + i,
      arrivalTime: Math.floor(Math.random() * 9),
      burstTime:   Math.floor(Math.random() * 10) + 1,
      priority:    Math.floor(Math.random() * 5) + 1,
      rowNum:      i
    }, true);
    tbody.appendChild(row);
  }
  clearResults();
  showToast('Random processes generated', 'info');
}

// ── Reset ─────────────────────────────────────────────────────────────────────

function resetAll() {
  loadDefaultRows();
  updatePriorityColumn();
  clearResults();
  showToast('Reset to defaults', 'info');
}

// ── Clear result sections ─────────────────────────────────────────────────────

function clearResults() {
  hideValidationError();

  // Gantt
  document.getElementById('gantt-track').innerHTML  = '';
  document.getElementById('gantt-axis').innerHTML   = '';
  document.getElementById('gantt-legend').innerHTML = '';
  document.getElementById('gantt-empty').classList.remove('hidden');
  document.getElementById('gantt-algo-label').textContent = '—';
  document.getElementById('gantt-meta').innerHTML = '';

  // Metrics
  document.getElementById('metrics-tbody').innerHTML = '';
  document.getElementById('metrics-wrapper').classList.add('hidden');
  document.getElementById('metrics-empty').classList.remove('hidden');
  document.getElementById('stat-cards').innerHTML = '';

  // Comparison
  document.getElementById('comparison-grid').innerHTML = '';
  document.getElementById('comparison-grid').classList.add('hidden');
  document.getElementById('chart-section').classList.add('hidden');
  document.getElementById('comparison-empty').classList.remove('hidden');

  setState({ lastResult: null, allResults: {} });
}

// ── Mark invalid inputs ───────────────────────────────────────────────────────

function markInvalidInputs(rawProcs, algorithm) {
  rawProcs.forEach(p => {
    if (isNaN(p.arrivalTime) || p.arrivalTime < 0) {
      if (p._atEl) p._atEl.classList.add('invalid');
    }
    if (isNaN(p.burstTime) || p.burstTime < 1) {
      if (p._btEl) p._btEl.classList.add('invalid');
    }
    if (algorithm === 'priority' && (isNaN(p.priority) || p.priority < 1)) {
      if (p._prEl) p._prEl.classList.add('invalid');
    }
  });
}

// ── Main simulation run ───────────────────────────────────────────────────────

function runSimulation() {
  clearAllInputInvalid();
  hideValidationError();

  const state     = getState();
  const rawProcs  = readTableProcesses();
  const algorithm = state.algorithm;
  const quantum   = state.timeQuantum;

  const { valid, errors } = validateInputs(rawProcs, algorithm, quantum);

  if (!valid) {
    showValidationError(errors[0]);
    markInvalidInputs(rawProcs, algorithm);
    return;
  }

  // Strip internal DOM refs
  const procs = rawProcs.map(p => ({
    id: p.id, arrivalTime: p.arrivalTime,
    burstTime: p.burstTime, priority: p.priority
  }));

  // UX: show loading state briefly
  setRunButtonLoading(true);

  setTimeout(() => {
    const result     = runAlgorithm(algorithm, procs, quantum);
    const allResults = runAllAlgorithms(procs, quantum);

    setState({ lastResult: result, allResults, processes: procs });

    const totalTime = result.timeline.length
      ? result.timeline[result.timeline.length - 1].end
      : 0;

    // Update Gantt header
    const LABELS = { fcfs: 'FCFS', sjf: 'SJF', rr: 'Round Robin', priority: 'Priority' };
    document.getElementById('gantt-algo-label').textContent = LABELS[algorithm] || algorithm;

    const meta = document.getElementById('gantt-meta');
    meta.innerHTML = `
      <span class="gantt-meta-item">Total: <strong>${totalTime} units</strong></span>
      <span class="gantt-meta-item">CPU Util: <strong>${result.cpuUtil.toFixed(1)}%</strong></span>
    `;

    renderGanttChart(result.timeline, totalTime);
    renderMetricsTable(result.processes);
    renderStatCards(result.avgWT, result.avgTAT, result.cpuUtil);
    renderComparison(allResults);
    renderBarCharts(allResults);

    setRunButtonLoading(false);
    showToast(`Simulation complete — ${LABELS[algorithm]}`, 'success');
  }, 300);
}

// ── Event listeners ───────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  loadDefaultRows();

  document.getElementById('algorithm-select').addEventListener('change', e => {
    setState({ algorithm: e.target.value });
    updatePriorityColumn();
    updateQuantumVisibility();
  });

  document.getElementById('time-quantum').addEventListener('input', e => {
    const q = parseInt(e.target.value);
    if (!isNaN(q) && q >= 1) setState({ timeQuantum: q });
  });

  document.getElementById('run-btn').addEventListener('click', runSimulation);

  document.getElementById('btn-add').addEventListener('click', addProcess);

  document.getElementById('btn-random').addEventListener('click', randomizeProcesses);

  document.getElementById('btn-reset').addEventListener('click', resetAll);

  document.getElementById('theme-toggle').addEventListener('click', toggleTheme);

  // Delegate delete-row clicks
  document.getElementById('process-tbody').addEventListener('click', e => {
    const btn = e.target.closest('.delete-row-btn');
    if (btn) deleteRow(btn.dataset.pid);
  });

  document.getElementById('btn-export-csv').addEventListener('click', () => {
    const state = getState();
    if (state.lastResult && state.lastResult.processes) {
      exportCSV(state.lastResult.processes);
    } else {
      showToast('Run a simulation first', 'error');
    }
  });

  document.getElementById('btn-copy').addEventListener('click', () => {
    const state = getState();
    if (state.lastResult && state.lastResult.processes) {
      copyResults(state.lastResult.processes);
    } else {
      showToast('Run a simulation first', 'error');
    }
  });

  // Set initial theme icon
  document.getElementById('theme-toggle').textContent = '☾';
});
