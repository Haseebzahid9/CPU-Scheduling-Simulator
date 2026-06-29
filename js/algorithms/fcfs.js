// FCFS: First Come, First Served
// 1. Clone processes to avoid mutation
// 2. Sort by arrivalTime; tiebreak by id (string compare)
// 3. Walk through sorted order, tracking current time
// 4. If CPU is idle (next process hasn't arrived), insert IDLE slice
// 5. For each process: record start, compute CT/WT/TAT/RT
function runFCFS(processes) {
  const procs = processes.map(p => ({ ...p }));
  procs.sort((a, b) => a.arrivalTime - b.arrivalTime || a.id.localeCompare(b.id));

  const timeline = [];
  let time = 0;

  procs.forEach(p => {
    if (time < p.arrivalTime) {
      timeline.push({ id: 'IDLE', start: time, end: p.arrivalTime });
      time = p.arrivalTime;
    }
    const start = time;
    const end = start + p.burstTime;
    timeline.push({ id: p.id, start, end });
    p.completionTime = end;
    p.responseTime   = start - p.arrivalTime;
    p.turnaroundTime = end - p.arrivalTime;
    p.waitingTime    = p.turnaroundTime - p.burstTime;
    time = end;
  });

  return { timeline, processes: procs };
}
