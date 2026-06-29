function exportCSV(processes) {
  const headers = ['Process', 'Arrival Time', 'Burst Time', 'Completion Time', 'Waiting Time', 'Turnaround Time', 'Response Time'];
  const rows = processes.map(p => [
    p.id, p.arrivalTime, p.burstTime,
    p.completionTime, p.waitingTime, p.turnaroundTime, p.responseTime
  ]);

  const csvContent = [headers, ...rows]
    .map(row => row.join(','))
    .join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url  = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href     = url;
  link.download = 'cpu-scheduling-results.csv';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);

  showToast('CSV downloaded successfully', 'success');
}

function copyResults(processes) {
  if (!processes || processes.length === 0) {
    showToast('No results to copy', 'error');
    return;
  }

  const header = 'Process  AT   BT   CT   WT   TAT  RT';
  const separator = '─'.repeat(42);
  const rows = processes.map(p => {
    const pad = (v, n) => String(v).padEnd(n);
    return `${pad(p.id,8)} ${pad(p.arrivalTime,4)} ${pad(p.burstTime,4)} ${pad(p.completionTime,4)} ${pad(p.waitingTime,4)} ${pad(p.turnaroundTime,4)} ${p.responseTime}`;
  });

  const text = [header, separator, ...rows].join('\n');

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      showToast('Results copied to clipboard', 'success');
    }).catch(() => {
      showToast('Copy failed — try manually', 'error');
    });
  } else {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showToast('Results copied to clipboard', 'success');
  }
}
