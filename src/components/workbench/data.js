// Fictional students for the Data Workbench demo. Every name and number here is
// made up; the real app runs on university data that never leaves campus.
export const students = [
  { id: 'S1001', name: 'Avery Brooks', gpa: 3.6, credits: 15, visits: 2, hold: false, retained: true },
  { id: 'S1002', name: 'Mateo Cruz', gpa: 2.1, credits: 12, visits: 0, hold: true, retained: false },
  { id: 'S1003', name: 'Priya Shah', gpa: 3.2, credits: 16, visits: 1, hold: false, retained: true },
  { id: 'S1004', name: 'Jordan Lee', gpa: 1.7, credits: 9, visits: 0, hold: true, retained: false },
  { id: 'S1005', name: 'Sam Ortiz', gpa: 2.8, credits: 12, visits: 3, hold: false, retained: true },
  { id: 'S1006', name: 'Riley Chen', gpa: 1.9, credits: 12, visits: 1, hold: false, retained: true },
  { id: 'S1007', name: 'Casey Moore', gpa: 3.9, credits: 18, visits: 1, hold: false, retained: true },
  { id: 'S1008', name: 'Dana Park', gpa: 2.4, credits: 6, visits: 0, hold: true, retained: false },
  { id: 'S1009', name: 'Quinn Hayes', gpa: 3.0, credits: 15, visits: 2, hold: false, retained: true },
  { id: 'S1010', name: 'Morgan Diaz', gpa: 1.5, credits: 12, visits: 2, hold: false, retained: false },
  { id: 'S1011', name: 'Taylor Kim', gpa: 2.6, credits: 9, visits: 1, hold: false, retained: true },
  { id: 'S1012', name: 'Jamie Ruiz', gpa: 3.4, credits: 12, visits: 0, hold: false, retained: true },
];

// Illustrative weights, chosen for the demo. They are not the production model.
export const weights = { base: -0.4, gpa: -1.6, credits: -0.15, visits: -0.45, hold: 1.3 };
export const centers = { gpa: 2.8, credits: 12, visits: 1 };

export function contributions({ gpa, credits, visits, hold }) {
  return {
    GPA: weights.gpa * (gpa - centers.gpa),
    'Credit load': weights.credits * (credits - centers.credits),
    'Advising visits': weights.visits * (visits - centers.visits),
    'Registration hold': hold ? weights.hold : 0,
  };
}

export function risk(s) {
  const z = weights.base + Object.values(contributions(s)).reduce((a, b) => a + b, 0);
  return 1 / (1 + Math.exp(-z));
}

const pct = (n, d) => Math.round((n / d) * 100);

export const queries = [
  {
    id: 'risk',
    label: 'GPA under 2.0',
    sql: 'SELECT name, gpa, credits\nFROM students\nWHERE gpa < 2.0\nORDER BY gpa;',
    run: () => {
      const rows = students.filter((s) => s.gpa < 2).sort((a, b) => a.gpa - b.gpa);
      return { cols: ['name', 'gpa', 'credits'], rows: rows.map((s) => [s.name, s.gpa.toFixed(1), s.credits]) };
    },
  },
  {
    id: 'load',
    label: 'Retention by load',
    sql: "SELECT CASE WHEN credits >= 12\n  THEN 'Full-time' ELSE 'Part-time' END AS load,\n  COUNT(*) AS students,\n  ROUND(100 * AVG(retained)) AS retained_pct\nFROM students GROUP BY load;",
    run: () => {
      const groups = [
        ['Full-time', students.filter((s) => s.credits >= 12)],
        ['Part-time', students.filter((s) => s.credits < 12)],
      ];
      return {
        cols: ['load', 'students', 'retained_pct'],
        rows: groups.map(([g, list]) => [g, list.length, `${pct(list.filter((s) => s.retained).length, list.length)}%`]),
      };
    },
  },
  {
    id: 'holds',
    label: 'Open holds',
    sql: 'SELECT name, gpa, advising_visits\nFROM students\nWHERE has_hold\nORDER BY gpa;',
    run: () => {
      const rows = students.filter((s) => s.hold).sort((a, b) => a.gpa - b.gpa);
      return { cols: ['name', 'gpa', 'advising_visits'], rows: rows.map((s) => [s.name, s.gpa.toFixed(1), s.visits]) };
    },
  },
];

export const columns = [
  { name: 'student_id', type: 'ID', note: 'normalized to S + 4 digits' },
  { name: 'name', type: 'Text', note: 'trimmed, title case' },
  { name: 'gpa', type: 'Decimal', note: 'range 0 to 4 checked' },
  { name: 'credits', type: 'Integer', note: 'term credit load' },
  { name: 'advising_visits', type: 'Integer', note: 'joined from advising log' },
  { name: 'has_hold', type: 'Yes / no', note: 'Y, yes, 1 all read as true' },
  { name: 'retained', type: 'Yes / no', note: 'enrolled next term' },
];

export function summary() {
  const n = students.length;
  const retained = students.filter((s) => s.retained).length;
  const avgGpa = students.reduce((a, s) => a + s.gpa, 0) / n;
  const flagged = students.filter((s) => risk(s) >= 0.5).length;
  const bands = [
    ['Under 2.0', students.filter((s) => s.gpa < 2)],
    ['2.0 to 2.9', students.filter((s) => s.gpa >= 2 && s.gpa < 3)],
    ['3.0 and up', students.filter((s) => s.gpa >= 3)],
  ].map(([label, list]) => ({ label, n: list.length, retained: pct(list.filter((s) => s.retained).length, list.length) }));
  return { n, retainedPct: pct(retained, n), avgGpa, flagged, bands };
}
