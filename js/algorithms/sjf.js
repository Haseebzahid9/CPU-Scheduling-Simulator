// SJF: Shortest Job First (Non-Preemptive)
// 1. Clone processes; track which are finished
// 2. At each decision point, collect all processes that have arrived
// 3. Among available, pick shortest burstTime; tiebreak: arrivalTime, then id
// 4. If none available, advance time to next arrival (idle gap)
// 5. Execute selected process fully; record CT/WT/TAT/RT
function runSJF(processes) {
  const remaining = processes.map(p => ({ ...p }));
  const done = [];
  const timeline = [];
  let time = 0;

  while (remaining.length > 0) {
    const available = remaining.filter(p => p.arrivalTime <= time);

    if (available.length === 0) {
      const next = remaining.reduce((a, b) => a.arrivalTime < b.arrivalTime ? a : b);
      timeline.push({ id: 'IDLE', start: time, end: next.arrivalTime });
      time = next.arrivalTime;
      continue;
    }

    available.sort((a, b) =>
      a.burstTime - b.burstTime ||
      a.arrivalTime - b.arrivalTime ||
      a.id.localeCompare(b.id)
    );

    const p = available[0];
    const start = time;
    const end = start + p.burstTime;
    timeline.push({ id: p.id, start, end });
    p.completionTime = end;
    p.responseTime   = start - p.arrivalTime;
    p.turnaroundTime = end - p.arrivalTime;
    p.waitingTime    = p.turnaroundTime - p.burstTime;
    time = end;

    remaining.splice(remaining.indexOf(p), 1);
    done.push(p);
  }

  return { timeline, processes: done };
}
