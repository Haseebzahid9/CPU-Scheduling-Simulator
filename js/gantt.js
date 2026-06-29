const PROCESS_BG = {
  P1: '#BFD7FF', P2: '#B5F2D0', P3: '#FFE4A0',
  P4: '#FFBDBA', P5: '#E2D9FF', P6: '#FFD6AE',
  P7: '#BFD7FF', P8: '#B5F2D0', P9: '#FFE4A0', P10: '#FFBDBA',
  IDLE: '#E5E7EB'
};
const PROCESS_FG = {
  P1: '#003087', P2: '#00522B', P3: '#6B4900',
  P4: '#7A1810', P5: '#3B1FA8', P6: '#7A3900',
  P7: '#003087', P8: '#00522B', P9: '#6B4900', P10: '#7A1810',
  IDLE: '#6B7280'
};

function getBlockColor(id) {
  return PROCESS_BG[id] || '#E5E7EB';
}
function getBlockTextColor(id) {
  return PROCESS_FG[id] || '#6B7280';
}

function renderGanttChart(timeline, totalTime) {
  const track  = document.getElementById('gantt-track');
  const axis   = document.getElementById('gantt-axis');
  const legend = document.getElementById('gantt-legend');
  const empty  = document.getElementById('gantt-empty');

  track.innerHTML  = '';
  axis.innerHTML   = '';
  legend.innerHTML = '';

  if (!timeline || timeline.length === 0) {
    empty.classList.remove('hidden');
    return;
  }
  empty.classList.add('hidden');

  const containerWidth = track.parentElement.clientWidth || 900;

  // Compute pixel widths proportional to duration
  const minW = 48;
  const widths = timeline.map(sl => {
    const dur = sl.end - sl.start;
    const pct = dur / totalTime;
    return Math.max(Math.floor(pct * containerWidth), minW);
  });

  // Build blocks
  timeline.forEach((sl, i) => {
    const block = document.createElement('div');
    block.className = 'gantt-block';
    block.style.width = widths[i] + 'px';
    block.style.background = getBlockColor(sl.id);
    block.style.color = getBlockTextColor(sl.id);
    block.textContent = sl.id === 'IDLE' ? '—' : sl.id;

    const tooltip = document.createElement('div');
    tooltip.className = 'gantt-block-tooltip';
    const dur = sl.end - sl.start;
    tooltip.innerHTML = `${sl.id === 'IDLE' ? 'Idle' : sl.id}<br>Start: ${sl.start} | End: ${sl.end} | Dur: ${dur}`;
    block.appendChild(tooltip);

    track.appendChild(block);
  });

  // Build axis: tick at each block boundary
  const axisWidth = widths.reduce((s, w) => s + w + 3, 0); // 3px gap
  axis.style.width = axisWidth + 'px';

  const ticks = [];
  let cumW = 0;
  ticks.push({ pos: 0, label: timeline[0].start });
  timeline.forEach((sl, i) => {
    cumW += widths[i] + 3;
    ticks.push({ pos: cumW, label: sl.end });
  });

  ticks.forEach(t => {
    const tick = document.createElement('span');
    tick.className = 'gantt-tick';
    tick.style.left = t.pos + 'px';
    tick.textContent = t.label;
    axis.appendChild(tick);
  });

  // Build legend — unique non-idle processes
  const seen = new Set();
  const legendPids = [];
  timeline.forEach(sl => {
    if (!seen.has(sl.id)) {
      seen.add(sl.id);
      legendPids.push(sl.id);
    }
  });

  legendPids.forEach(pid => {
    const item = document.createElement('div');
    item.className = 'legend-item';
    const dot = document.createElement('div');
    dot.className = 'legend-dot';
    dot.style.background = getBlockColor(pid);
    const lbl = document.createElement('span');
    lbl.textContent = pid === 'IDLE' ? 'Idle' : pid;
    item.appendChild(dot);
    item.appendChild(lbl);
    legend.appendChild(item);
  });

  // Stagger-animate blocks into view
  const blocks = track.querySelectorAll('.gantt-block');
  blocks.forEach((block, i) => {
    setTimeout(() => block.classList.add('visible'), i * 80);
  });
}
