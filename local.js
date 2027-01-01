// Stands in for the Claude artifact database when the page runs anywhere else, such as GitHub Pages.
// Everything is kept in this browser's localStorage. The plan below is a sample.
if (!window.claude) {
  const KEY = 'planner-2027';
  const all = [0, 1, 2, 3, 4, 5, 6];
  const sample = {
    days: {}, reviews: {},
    blocks: { b1: { name: '75 days: CP, internship, running', start: '2027-01-02', end: '2027-03-17', items: [
      { id: 'solve', tag: 'CP', text: 'Solve 1 Codeforces problem', floor: '20 honest minutes', days: all, mins: 60, target: 60, unit: 'problems solved', full: 1, low: 0 },
      { id: 'apply', tag: 'JOB', text: '2 applications', floor: '1 application', days: [1, 2, 3, 4, 5], mins: 45, target: 80, unit: 'applications', full: 2, low: 1 },
      { id: 'run', tag: 'RUN', text: 'Easy run', floor: '10 easy minutes', days: [2, 4, 6], mins: 45, target: 25, unit: 'runs', full: 1, low: 1 },
      { id: 'topic', tag: 'CP', text: 'Learn 1 topic', per: 'week', n: 1, plan: [1], mins: 60, target: 7, unit: 'topics ticked' },
      { id: 'contest', tag: 'CP', text: '1 contest', per: 'week', n: 1, plan: [0], mins: 150, target: 8, unit: 'contests' }
    ] } },
    goals: { g1: { n: 1, text: 'Codeforces 1600', state: 1 }, g2: { n: 2, text: 'Sub-30 5K', state: 1 } },
    sides: { s1: { text: 'Sample assignment', due: '', tag: 'ASSIGNMENT', done: false } }
  };
  let store = sample;
  try { store = { ...sample, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch {}
  const subs = {};
  const fire = c => (subs[c] || []).forEach(f => f({
    metadata: { fromCache: false },
    docs: Object.entries(store[c] || {}).map(([id, d]) => ({ id, data: () => d }))
  }));
  const write = (c, change) => { change(store[c] ||= {}); localStorage.setItem(KEY, JSON.stringify(store)); fire(c); };
  const db = {
    doc(path) {
      const [c, id] = path.split('/');
      return {
        set: async d => write(c, s => { s[id] = JSON.parse(JSON.stringify(d)); }),
        delete: async () => write(c, s => { delete s[id]; })
      };
    },
    collection: c => ({ onSnapshot(f) { (subs[c] ||= []).push(f); setTimeout(() => fire(c)); } })
  };
  window.claude = { use: async name => name === 'db' ? db : null };
  const p = document.createElement('p');
  p.className = 'in dim';
  p.textContent = 'Demo copy with a sample plan. Anything you tick saves in this browser only.';
  document.querySelector('header').after(p);
}
