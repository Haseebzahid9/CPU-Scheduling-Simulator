// Priority Scheduling (Non-Preemptive)
// 1. Clone processes; track remaining
// 2. At each decision point, collect all arrived processes
// 3. Among available, pick lowest priority number (1 = highest priority)
//    Tiebreak: arrivalTime, then id
// 4. If none available, advance time to next arrival (idle gap)
// 5. Execute selected process fully; record CT/WT/TAT/RT
function runPriority(processes) {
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
      a.priority - b.priority ||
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
