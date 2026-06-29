function validateInputs(processes, algorithm, quantum) {
  const errors = [];

  if (!processes || processes.length < 2) {
    errors.push('At least 2 processes are required.');
    return { valid: false, errors };
  }

  const ids = processes.map(p => p.id);
  const uniqueIds = new Set(ids);
  if (uniqueIds.size !== ids.length) {
    errors.push('Duplicate process IDs detected.');
  }

  processes.forEach(p => {
    if (isNaN(p.arrivalTime) || p.arrivalTime < 0) {
      errors.push(`${p.id}: Arrival Time must be ≥ 0.`);
    }
    if (isNaN(p.burstTime) || p.burstTime < 1) {
      errors.push(`${p.id}: Burst Time must be ≥ 1.`);
    }
    if (algorithm === 'priority') {
      if (isNaN(p.priority) || p.priority < 1) {
        errors.push(`${p.id}: Priority must be ≥ 1.`);
      }
    }
  });

  if (algorithm === 'rr') {
    if (isNaN(quantum) || quantum < 1) {
      errors.push('Time Quantum must be ≥ 1.');
    }
  }

  return { valid: errors.length === 0, errors };
}
