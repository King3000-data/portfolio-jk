'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import useReducedMotion from '@/lib/useReducedMotion';

// A hands-on mock of the advising portals. Every name here is made up; the real
// system holds student records and is never shown.
const walkIns = [
  { name: 'Avery Brooks', reason: 'Add/drop' },
  { name: 'Mateo Cruz', reason: 'Degree plan' },
  { name: 'Priya Shah', reason: 'Holds' },
  { name: 'Jordan Lee', reason: 'Tutoring' },
  { name: 'Sam Ortiz', reason: 'Financial aid' },
];
const slots = ['9:00', '9:30', '10:00', '10:30', '11:00', '11:30'];
const students = ['Avery Brooks', 'Mateo Cruz'];
const initials = (n) => n.split(' ').map((w) => w[0]).join('');
const first = () => ({ queue: walkIns.slice(0, 3).map((s, i) => ({ ...s, id: i, wait: 9 - i * 3 })), next: 3, seen: 0 });

function Tab({ on, onClick, children }) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={on}
      onClick={onClick}
      className={`cursor-pointer rounded-md px-2 py-1 text-[10px] font-semibold whitespace-nowrap transition-colors ${
        on ? 'bg-accent text-on-accent' : 'text-muted hover:text-[var(--fg)]'
      }`}
    >
      {children}
    </button>
  );
}

function CheckIn({ reduce }) {
  const [s, setS] = useState(first);
  const call = (id) => setS((v) => ({ ...v, queue: v.queue.filter((q) => q.id !== id), seen: v.seen + 1 }));
  const add = () =>
    setS((v) =>
      v.queue.length >= 3
        ? v
        : { ...v, queue: [...v.queue, { ...walkIns[v.next % walkIns.length], id: v.next, wait: 0 }], next: v.next + 1 },
    );
  return (
    <div className="flex h-full flex-col">
      <div className="mb-1.5 flex items-center justify-between text-[10px] text-muted">
        <span>
          <span className="font-semibold text-[var(--fg)]">{s.queue.length}</span> waiting ·{' '}
          <span className="font-semibold text-[var(--fg)]">{s.seen}</span> seen
        </span>
        <button
          type="button"
          onClick={s.queue.length ? add : () => setS(first())}
          disabled={s.queue.length >= 3}
          className="cursor-pointer rounded-md border border-line px-1.5 py-0.5 font-semibold text-accent transition-colors hover:border-accent disabled:cursor-default disabled:opacity-40"
        >
          {s.queue.length ? '+ Walk-in' : 'Reset'}
        </button>
      </div>
      <ul className="relative flex-1 space-y-1">
        <AnimatePresence initial={false} mode="popLayout">
          {s.queue.map((q) => (
            <motion.li
              key={q.id}
              layout={!reduce}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: reduce ? 0 : 0.3 }}
              className="flex items-center gap-2 rounded-lg border border-line bg-[var(--bg)] px-2 py-1"
            >
              <span className="grid size-5 shrink-0 place-items-center rounded-full bg-gradient-to-br from-accent to-accent-2 text-[8px] font-bold text-on-accent">
                {initials(q.name)}
              </span>
              <span className="min-w-0 flex-1 leading-tight">
                <span className="block truncate text-[10.5px] font-semibold">{q.name}</span>
                <span className="block truncate text-[9px] text-muted">
                  {q.reason} · {q.wait ? `${q.wait} min` : 'just now'}
                </span>
              </span>
              <button
                type="button"
                onClick={() => call(q.id)}
                className="cursor-pointer rounded-md bg-accent/15 px-2 py-1 text-[9.5px] font-semibold text-accent transition-colors hover:bg-accent hover:text-on-accent"
              >
                Call in
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
        {s.queue.length === 0 && (
          <li className="grid h-full place-items-center text-center text-[10.5px] text-muted">Queue clear. Every student has been seen.</li>
        )}
      </ul>
    </div>
  );
}

function Schedule({ reduce }) {
  const [booked, setBooked] = useState({ '9:30': 'Priya Shah', '11:00': 'Jordan Lee' });
  const [who, setWho] = useState(0);
  const [msg, setMsg] = useState(null);
  const student = students[who];

  const book = (slot) => {
    if (booked[slot] === student) {
      const next = { ...booked };
      delete next[slot];
      setBooked(next);
      setMsg({ ok: true, text: `Cancelled ${student}, ${slot}` });
      return;
    }
    if (booked[slot]) return setMsg({ ok: false, text: `${slot} is taken` });
    const dupe = Object.entries(booked).find(([, n]) => n === student);
    if (dupe) return setMsg({ ok: false, text: `Blocked: ${student} already has ${dupe[0]} today` });
    setBooked({ ...booked, [slot]: student });
    setMsg({ ok: true, text: `Booked ${student}, ${slot}` });
  };

  return (
    <div className="flex h-full flex-col">
      <div className="mb-1.5 flex items-center justify-between gap-2 text-[10px] text-muted">
        <span className="truncate">
          Booking for{' '}
          <button
            type="button"
            onClick={() => {
              setWho((w) => (w + 1) % students.length);
              setMsg(null);
            }}
            className="cursor-pointer rounded-md border border-line px-1.5 py-0.5 font-semibold text-[var(--fg)] transition-colors hover:border-accent"
          >
            {student} ⇄
          </button>
        </span>
        <span className="hidden shrink-0 sm:inline">Dr. Hale · Tue</span>
      </div>
      <div className="grid grid-cols-3 gap-1">
        {slots.map((slot) => {
          const n = booked[slot];
          const mine = n === student;
          return (
            <button
              key={slot}
              type="button"
              onClick={() => book(slot)}
              aria-label={n ? `${slot}, booked for ${n}` : `${slot}, open`}
              className={`flex cursor-pointer items-center justify-between rounded-md border px-1.5 py-1 text-left text-[10px] transition-colors ${
                mine
                  ? 'border-accent bg-accent/15 text-accent'
                  : n
                    ? 'border-line bg-[var(--line)] text-muted'
                    : 'border-line bg-[var(--bg)] hover:border-accent'
              }`}
            >
              <span className="font-mono">{slot}</span>
              <span className="text-[9px] font-semibold">{n ? initials(n) : 'open'}</span>
            </button>
          );
        })}
      </div>
      <div className="mt-auto h-5 pt-1">
        <AnimatePresence mode="wait" initial={false}>
          {msg && (
            <motion.p
              key={msg.text}
              role="status"
              initial={{ opacity: 0, y: reduce ? 0 : 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.2 }}
              className={`truncate rounded-md px-1.5 py-0.5 text-[9.5px] font-semibold ${
                msg.ok ? 'bg-emerald-400/15 text-emerald-600 dark:text-emerald-300' : 'bg-rose-400/15 text-rose-600 dark:text-rose-300'
              }`}
            >
              {msg.text}
            </motion.p>
          )}
          {!msg && (
            <motion.p key="hint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="truncate text-[9.5px] text-muted">
              Try booking one student twice.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function SlateDemo() {
  const reduce = useReducedMotion();
  const [tab, setTab] = useState('checkin');
  return (
    <div className="flex h-full flex-col p-3 sm:p-4">
      <div className="mb-2 flex items-center gap-2">
        <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] whitespace-nowrap text-muted">Advising</span>
        <span className="rounded-full border border-amber-400/40 px-1.5 font-mono text-[8.5px] uppercase tracking-widest whitespace-nowrap text-amber-600 dark:text-amber-300">
          Sample data
        </span>
        <div role="tablist" aria-label="Portal views" className="ml-auto flex gap-0.5 rounded-lg border border-line bg-[var(--bg)] p-0.5">
          <Tab on={tab === 'checkin'} onClick={() => setTab('checkin')}>
            Check-in
          </Tab>
          <Tab on={tab === 'schedule'} onClick={() => setTab('schedule')}>
            Schedule
          </Tab>
        </div>
      </div>
      <div className="min-h-0 flex-1 rounded-xl border border-line surface-2 p-2">
        {tab === 'checkin' ? <CheckIn reduce={reduce} /> : <Schedule reduce={reduce} />}
      </div>
    </div>
  );
}
