const ALGO_NAMES = {
  fcfs:     'FCFS',
  sjf:      'SJF (Non-Preemptive)',
  rr:       'Round Robin',
  priority: 'Priority'
};

function getExecOrder(timeline) {
  const seen = new Set();
  const order = [];
  timeline.forEach(sl => {
    if (sl.id !== 'IDLE' && !seen.has(sl.id)) {
      seen.add(sl.id);
      order.push(sl.id);
    }
  });
  return order;
}

function renderComparison(allResults) {
  const grid  = document.getElementById('comparison-grid');
  const empty = document.getElementById('comparison-empty');

  grid.innerHTML = '';

  const keys = ['fcfs', 'sjf', 'rr', 'priority'];
  const bestKey = keys.reduce((best, k) =>
    allResults[k].avgWT < allResults[best].avgWT ? k : best
  , keys[0]);

  keys.forEach((key, idx) => {
    const r = allResults[key];
    const isBest = key === bestKey;
    const order = getExecOrder(r.timeline);

    const card = document.createElement('div');
    card.className = 'algo-card' + (isBest ? ' best' : '');
    card.style.animationDelay = (idx * 70) + 'ms';

    if (isBest) {
      const badge = document.createElement('span');
      badge.className = 'best-badge';
      badge.textContent = 'Best';
      card.appendChild(badge);
    }

    const name = document.createElement('div');
    name.className = 'algo-card-name';
    name.textContent = ALGO_NAMES[key];
    card.appendChild(name);

    const wtRow = document.createElement('div');
    wtRow.className = 'algo-stat-row';
    wtRow.innerHTML = `
      <span class="algo-stat-label">Avg Waiting</span>
      <span class="algo-stat-val">${r.avgWT.toFixed(2)}</span>
    `;
    card.appendChild(wtRow);

    const tatRow = document.createElement('div');
    tatRow.className = 'algo-stat-row';
    tatRow.innerHTML = `
      <span class="algo-stat-label">Avg Turnaround</span>
      <span class="algo-stat-val">${r.avgTAT.toFixed(2)}</span>
    `;
    card.appendChild(tatRow);

    // Execution order pills
    const orderDiv = document.createElement('div');
    orderDiv.className = 'exec-order';
    const orderLbl = document.createElement('span');
    orderLbl.className = 'exec-order-label';
    orderLbl.textContent = 'Order';
    orderDiv.appendChild(orderLbl);

    order.forEach((pid, i) => {
      const pill = document.createElement('span');
      pill.className = 'exec-pill';
      pill.dataset.pid = pid;
      pill.textContent = pid;
      orderDiv.appendChild(pill);
      if (i < order.length - 1) {
        const arrow = document.createElement('span');
        arrow.className = 'exec-arrow';
        arrow.textContent = '→';
        orderDiv.appendChild(arrow);
      }
    });

    card.appendChild(orderDiv);
    grid.appendChild(card);
  });

  grid.classList.remove('hidden');
  empty.classList.add('hidden');
}

function renderBarCharts(allResults) {
  const chartSection = document.getElementById('chart-section');
  const wtChart  = document.getElementById('bar-chart-wt');
  const tatChart = document.getElementById('bar-chart-tat');

  wtChart.innerHTML  = '';
  tatChart.innerHTML = '';

  const keys = ['fcfs', 'sjf', 'rr', 'priority'];

  const wtVals  = keys.map(k => allResults[k].avgWT);
  const tatVals = keys.map(k => allResults[k].avgTAT);
  const maxWT   = Math.max(...wtVals)  || 1;
  const maxTAT  = Math.max(...tatVals) || 1;
  const bestWT  = Math.min(...wtVals);
  const bestTAT = Math.min(...tatVals);

  function buildChart(container, values, maxVal, bestVal) {
    keys.forEach((key, i) => {
      const val   = values[i];
      const pct   = (val / maxVal) * 100;
      const isBest = val === bestVal;

      const row = document.createElement('div');
      row.className = 'bar-row';

      const label = document.createElement('div');
      label.className = 'bar-label';
      label.textContent = ALGO_NAMES[key];

      const track = document.createElement('div');
      track.className = 'bar-track';

      const fill = document.createElement('div');
      fill.className = 'bar-fill' + (isBest ? ' best' : '');
      fill.style.width = '0';

      track.appendChild(fill);

      const valueEl = document.createElement('div');
      valueEl.className = 'bar-value';
      valueEl.textContent = val.toFixed(2);

      row.appendChild(label);
      row.appendChild(track);
      row.appendChild(valueEl);
      container.appendChild(row);

      // Animate bar fill after a brief delay for visual pop
      setTimeout(() => {
        fill.style.width = pct + '%';
      }, 80 + i * 60);
    });
  }

  buildChart(wtChart,  wtVals,  maxWT,  bestWT);
  buildChart(tatChart, tatVals, maxTAT, bestTAT);

  chartSection.classList.remove('hidden');
}
