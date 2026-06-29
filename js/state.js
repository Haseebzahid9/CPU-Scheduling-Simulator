const STATE = {
  processes: [],
  algorithm: 'fcfs',
  timeQuantum: 3,
  lastResult: null,
  allResults: {},
  theme: 'light'
};

function getState() {
  return STATE;
}

function setState(patch) {
  Object.assign(STATE, patch);
}

function resetState() {
  STATE.processes = [];
  STATE.algorithm = 'fcfs';
  STATE.timeQuantum = 3;
  STATE.lastResult = null;
  STATE.allResults = {};
}
