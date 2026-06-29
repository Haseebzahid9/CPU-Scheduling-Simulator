function renderMetricsTable(processes) {
  const tbody   = document.getElementById('metrics-tbody');
  const wrapper = document.getElementById('metrics-wrapper');
  const empty   = document.getElementById('metrics-empty');

  tbody.innerHTML = '';

  if (!processes || processes.length === 0) {
    wrapper.classList.add('hidden');
    empty.classList.remove('hidden');
    return;
  }

  const minWT = Math.min(...processes.map(p => p.waitingTime));

  processes.forEach(p => {
    const tr = document.createElement('tr');
    if (p.waitingTime === minWT) tr.classList.add('best-wt');

    tr.innerHTML = `
      <td><span class="pid-badge" data-pid="${p.id}">${p.id}</span></td>
      <td>${p.arrivalTime}</td>
      <td>${p.burstTime}</td>
      <td>${p.completionTime}</td>
      <td>${p.waitingTime}</td>
      <td>${p.turnaroundTime}</td>
      <td>${p.responseTime}</td>
    `;
    tbody.appendChild(tr);
  });

  wrapper.classList.remove('hidden');
  empty.classList.add('hidden');
}

function animateCountUp(el, targetVal, duration, suffix) {
  const start = performance.now();
  const isFloat = !Number.isInteger(targetVal);

  function frame(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease-out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = targetVal * eased;
    el.textContent = isFloat ? current.toFixed(2) : Math.round(current).toString();
    if (progress < 1) requestAnimationFrame(frame);
    else el.textContent = isFloat ? targetVal.toFixed(2) : targetVal.toString();
  }
  requestAnimationFrame(frame);
}

function renderStatCards(avgWT, avgTAT, cpuUtil) {
  const container = document.getElementById('stat-cards');
  container.innerHTML = '';

  const cards = [
    { label: 'Avg Waiting Time',    value: avgWT,   suffix: 'units', float: true },
    { label: 'Avg Turnaround Time', value: avgTAT,  suffix: 'units', float: true },
    { label: 'CPU Utilization',     value: cpuUtil, suffix: '%',     float: true }
  ];

  cards.forEach((c, i) => {
    const card = document.createElement('div');
    card.className = 'stat-card';
    card.style.animationDelay = (i * 80) + 'ms';

    const lbl = document.createElement('span');
    lbl.className = 'stat-label';
    lbl.textContent = c.label;

    const valEl = document.createElement('span');
    valEl.className = 'stat-value';
    valEl.textContent = '0';

    const unit = document.createElement('span');
    unit.className = 'stat-unit';
    unit.textContent = c.suffix;

    card.appendChild(lbl);
    card.appendChild(valEl);
    card.appendChild(unit);
    container.appendChild(card);

    animateCountUp(valEl, c.value, 600, c.suffix);
  });
}
