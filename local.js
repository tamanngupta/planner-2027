// Stands in for the Claude artifact database when the page runs anywhere else, such as GitHub Pages.
// Everything is kept in this browser's localStorage. Tasks and goals below are samples.
if (!window.claude) {
  const KEY = 'planner-2027';
  const sample = {
    days: {}, reviews: {},
    blocks: { b1: {
      "name": "75 days: CP, internship, running",
      "start": "2027-01-02",
      "end": "2027-03-17",
      "goals": {
        "CP": "Codeforces",
        "JOB": "Internship",
        "RUN": "Running"
      },
      "items": [
        {
          "id": "solve",
          "tag": "CP",
          "text": "Solve: 1 Codeforces problem",
          "floor": "20 honest minutes",
          "days": [
            0,
            1,
            2,
            3,
            4,
            5,
            6
          ],
          "mins": 60,
          "target": 60,
          "unit": "problems solved",
          "full": 1,
          "low": 0,
          "notes": {
            "2027-01-02": "339A Helpful Maths",
            "2027-01-03": "1669B Triple",
            "2027-01-04": "1676B Equal Candies",
            "2027-01-05": "1092B Teams Forming",
            "2027-01-06": "1353B Two Arrays And Swaps",
            "2027-01-07": "405A Gravity Flip",
            "2027-01-08": "230A Dragons",
            "2027-01-09": "1 problem from the CP-31 800 list"
          }
        },
        {
          "id": "topic",
          "tag": "CP",
          "text": "Learn the topic of the week",
          "per": "week",
          "n": 1,
          "plan": [
            1
          ],
          "mins": 60,
          "target": 7,
          "unit": "topics ticked",
          "weekNotes": {
            "2026-12-28": "Learn: time complexity + sort()",
            "2027-01-04": "Learn: time complexity + sort()",
            "2027-01-11": "Learn: greedy",
            "2027-01-18": "Learn: maps, sets and counting",
            "2027-01-25": "Learn: prefix sums",
            "2027-02-01": "Learn: two pointers",
            "2027-02-08": "Learn: binary search",
            "2027-02-15": "Learn: binary search on the answer",
            "2027-02-22": "Learn: gcd, primes and mod",
            "2027-03-01": "Learn: recursion, trying all options",
            "2027-03-08": "Mixed practice, no new topic",
            "2027-03-15": "Redo the ones you got wrong"
          }
        },
        {
          "id": "contest",
          "tag": "CP",
          "text": "Compete: 1 contest + solve one you missed",
          "per": "week",
          "n": 1,
          "plan": [
            0
          ],
          "mins": 150,
          "target": 8,
          "unit": "contests",
          "from": "2027-01-10"
        },
        {
          "id": "list",
          "tag": "JOB",
          "text": "Find: list 10 open roles, 3 through people you know",
          "per": "week",
          "n": 1,
          "plan": [
            0
          ],
          "mins": 45
        },
        {
          "id": "apply",
          "tag": "JOB",
          "text": "Apply: 2 applications + 2 notes",
          "floor": "1 application + note",
          "days": [
            1,
            2,
            3,
            4,
            5
          ],
          "mins": 45,
          "target": 80,
          "unit": "applications",
          "full": 2,
          "low": 1
        },
        {
          "id": "proof",
          "tag": "JOB",
          "text": "Show: 1 sample of work for your favourite startup",
          "per": "week",
          "n": 1,
          "plan": [
            3
          ],
          "mins": 60,
          "target": 8,
          "unit": "work samples"
        },
        {
          "id": "runtue",
          "tag": "RUN",
          "text": "Tuesday: 3 km easy",
          "floor": "10 easy minutes",
          "days": [
            2
          ],
          "mins": 45,
          "target": 9,
          "unit": "runs",
          "full": 1,
          "low": 1
        },
        {
          "id": "runthu",
          "tag": "RUN",
          "text": "Thursday: 3 km easy",
          "floor": "10 easy minutes",
          "days": [
            4
          ],
          "mins": 45,
          "target": 8,
          "unit": "runs",
          "full": 1,
          "low": 1
        },
        {
          "id": "runsat",
          "tag": "RUN",
          "text": "Saturday: long slow run",
          "floor": "10 easy minutes",
          "days": [
            6
          ],
          "mins": 45,
          "target": 8,
          "unit": "runs",
          "full": 1,
          "low": 1,
          "notes": {
            "2027-01-02": "Saturday: 4 km slow",
            "2027-01-09": "Saturday: 4 km slow",
            "2027-01-16": "Saturday: 4.5 km slow",
            "2027-01-23": "Saturday: 4.5 km slow",
            "2027-01-30": "Saturday: 5 km slow",
            "2027-02-06": "Saturday: 5 km slow",
            "2027-02-13": "Saturday: 5.5 km slow",
            "2027-02-20": "Saturday: 5.5 km slow",
            "2027-02-27": "Saturday: 6 km slow",
            "2027-03-06": "Saturday: 6 km slow",
            "2027-03-13": "Saturday: timed 5K"
          }
        }
      ]
    } },
    goals: { g1: { n: 1, text: 'Codeforces 1600', state: 1 }, g2: { n: 2, text: 'Sub-30 5K', state: 1 } },
    sides: { s1: { text: 'Sample assignment', due: '', tag: 'ASSIGNMENT', done: false } }
  };
  let store = sample;
  try { store = { ...sample, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch {}
  store.blocks = { ...store.blocks, b1: sample.blocks.b1 }; // plan updates reach browsers that already saved ticks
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
  p.textContent = 'Public copy. Anything you tick saves in this browser only.';
  document.querySelector('header').after(p);
}
