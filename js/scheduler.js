function computeStats(result) {
  const procs = result.processes;
  const n = procs.length;
  const avgWT  = procs.reduce((s, p) => s + p.waitingTime, 0) / n;
  const avgTAT = procs.reduce((s, p) => s + p.turnaroundTime, 0) / n;
  const totalTime = result.timeline.length
    ? result.timeline[result.timeline.length - 1].end
    : 0;
  const idleTime = result.timeline
    .filter(s => s.id === 'IDLE')
    .reduce((s, sl) => s + (sl.end - sl.start), 0);
  const cpuUtil = totalTime > 0 ? ((totalTime - idleTime) / totalTime) * 100 : 0;
  return { avgWT, avgTAT, cpuUtil };
}

function runAlgorithm(algorithm, processes, quantum) {
  let result;
  if (algorithm === 'fcfs')     result = runFCFS(processes);
  else if (algorithm === 'sjf') result = runSJF(processes);
  else if (algorithm === 'rr')  result = runRoundRobin(processes, quantum);
  else                          result = runPriority(processes);
  const stats = computeStats(result);
  return { ...result, ...stats };
}

function runAllAlgorithms(processes, quantum) {
  const fcfsR     = runFCFS(processes);
  const sjfR      = runSJF(processes);
  const rrR       = runRoundRobin(processes, quantum);
  const priorityR = runPriority(processes);
  return {
    fcfs:     { ...fcfsR,     ...computeStats(fcfsR)     },
    sjf:      { ...sjfR,      ...computeStats(sjfR)      },
    rr:       { ...rrR,       ...computeStats(rrR)       },
    priority: { ...priorityR, ...computeStats(priorityR) }
  };
}
