// Round Robin
// 1. Sort by arrivalTime; enqueue processes that have arrived at t=0
// 2. Dequeue head process; run for min(quantum, remaining) units
// 3. After execution: enqueue newly arrived processes FIRST, then re-enqueue
//    current process if it still has remaining burst time
// 4. If queue empty but processes remain, advance to next arrival (idle)
// 5. Track firstStart per process for Response Time calculation
function runRoundRobin(processes, quantum) {
  const procs = processes.map(p => ({
    ...p,
    remaining: p.burstTime,
    firstStart: -1
  }));
  procs.sort((a, b) => a.arrivalTime - b.arrivalTime || a.id.localeCompare(b.id));

  const timeline = [];
  let time = 0;
  let notArrived = [...procs];
  const queue = [];

  // Enqueue initial arrivals at t=0
  const initial = notArrived.filter(p => p.arrivalTime <= time);
  initial.forEach(p => queue.push(p));
  notArrived = notArrived.filter(p => p.arrivalTime > time);

  while (queue.length > 0 || notArrived.length > 0) {
    if (queue.length === 0) {
      const next = notArrived[0];
      timeline.push({ id: 'IDLE', start: time, end: next.arrivalTime });
      time = next.arrivalTime;
      const arrivals = notArrived.filter(p => p.arrivalTime <= time);
      arrivals.forEach(p => queue.push(p));
      notArrived = notArrived.filter(p => p.arrivalTime > time);
      continue;
    }

    const p = queue.shift();
    if (p.firstStart === -1) p.firstStart = time;

    const runFor = Math.min(quantum, p.remaining);
    const start = time;
    const end = time + runFor;
    timeline.push({ id: p.id, start, end });
    p.remaining -= runFor;
    time = end;

    // Add newly arrived processes before re-adding current
    const arrivals = notArrived.filter(p2 => p2.arrivalTime <= time);
    arrivals.forEach(p2 => queue.push(p2));
    notArrived = notArrived.filter(p2 => p2.arrivalTime > time);

    if (p.remaining > 0) {
      queue.push(p);
    } else {
      p.completionTime = time;
      p.responseTime   = p.firstStart - p.arrivalTime;
      p.turnaroundTime = p.completionTime - p.arrivalTime;
      p.waitingTime    = p.turnaroundTime - p.burstTime;
    }
  }

  // Return in original input order
  const orderedMap = {};
  procs.forEach(p => { orderedMap[p.id] = p; });
  const ordered = processes.map(orig => orderedMap[orig.id]);
  return { timeline, processes: ordered };
}
