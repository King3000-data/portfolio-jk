"use client";

import { skillProof, skills } from "@/data/content";

// The skills explorer as a web: eight category hubs around the center, each skill a star
// branching off its hub. The chosen category's skills are labeled; pick a star for its proof.
// The compact web is the same shape sized for phones: skill names move out of the
// drawing into a list below it, because labels that small would be unreadable.
const SIZES = {
  full: {
    W: 840,
    H: 780,
    R_HUB: 138,
    R_SKILL: 236,
    SPREAD: 36,
    pill: 7.4,
    pillPad: 24,
    pillH: 28,
    hubFont: 12.5,
  },
  compact: {
    W: 360,
    H: 360,
    R_HUB: 104,
    R_SKILL: 162,
    SPREAD: 30,
    pill: 6.1,
    pillPad: 14,
    pillH: 24,
    hubFont: 10.5,
  },
};

const rad = (d) => (d * Math.PI) / 180;
const makeLayout = ({ W, H, R_HUB, R_SKILL, SPREAD }) =>
  skills.map((g, i) => {
    const CX = W / 2;
    const CY = H / 2;
    const angle = -90 + (360 / skills.length) * i;
    const hub = {
      x: CX + R_HUB * Math.cos(rad(angle)),
      y: CY + R_HUB * Math.sin(rad(angle)),
    };
    const n = g.items.length;
    const items = g.items.map((name, j) => {
      const a = angle + (n === 1 ? 0 : -SPREAD / 2 + (SPREAD * j) / (n - 1));
      return {
        name,
        a,
        x: CX + R_SKILL * Math.cos(rad(a)),
        y: CY + R_SKILL * Math.sin(rad(a)),
      };
    });
    return { group: g.group, angle, hub, items };
  });
const LAYOUTS = {
  full: makeLayout(SIZES.full),
  compact: makeLayout(SIZES.compact),
};

export default function SkillWeb({
  group,
  skill,
  onGroup,
  onSkill,
  compact = false,
}) {
  const size = compact ? SIZES.compact : SIZES.full;
  const layout = compact ? LAYOUTS.compact : LAYOUTS.full;
  const { W, H, R_HUB, R_SKILL } = size;
  const CX = W / 2;
  const CY = H / 2;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="h-auto w-full select-none"
      role="group"
      aria-label="Skills by category"
    >
      <defs>
        <radialGradient
          id={compact ? "web-core-sm" : "web-core"}
          cx="50%"
          cy="50%"
          r="50%"
        >
          <stop
            offset="0%"
            stopColor="var(--color-accent)"
            stopOpacity="0.35"
          />
          <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle
        cx={CX}
        cy={CY}
        r={R_HUB}
        fill="none"
        stroke="var(--line)"
        strokeDasharray="2 6"
      />
      <circle
        cx={CX}
        cy={CY}
        r={R_SKILL}
        fill="none"
        stroke="var(--line)"
        strokeDasharray="2 8"
      />
      <circle
        cx={CX}
        cy={CY}
        r={compact ? 44 : 70}
        fill={`url(#${compact ? "web-core-sm" : "web-core"})`}
      />

      {layout.map((g) => {
        const on = g.group === group;
        return (
          <g
            key={g.group}
            style={{ transition: "opacity 0.35s" }}
            opacity={on ? 1 : 0.55}
          >
            <line
              x1={CX}
              y1={CY}
              x2={g.hub.x}
              y2={g.hub.y}
              stroke={on ? "var(--color-accent)" : "var(--line-strong)"}
              strokeWidth={on ? 1.6 : 1}
            />
            {g.items.map((s) => (
              <line
                key={s.name}
                x1={g.hub.x}
                y1={g.hub.y}
                x2={s.x}
                y2={s.y}
                stroke={on ? "var(--color-accent)" : "var(--line-strong)"}
                strokeOpacity={on ? 0.7 : 1}
                strokeWidth={on ? 1.2 : 0.8}
              />
            ))}
          </g>
        );
      })}

      {layout.map((g) => {
        const on = g.group === group;
        return g.items.map((s) => {
          const picked = s.name === skill;
          const proven = (skillProof[s.name]?.length ?? 0) > 0;
          // Labels run outward along each spoke, flipped on the left so they never read upside down.
          const flip = Math.cos(rad(s.a)) < 0;
          const lx = s.x + Math.cos(rad(s.a)) * 11;
          const ly = s.y + Math.sin(rad(s.a)) * 11;
          const rot = flip ? s.a + 180 : s.a;
          return (
            <g
              key={s.name}
              role="button"
              tabIndex={on ? 0 : -1}
              aria-label={`${s.name}${proven ? "" : ", on resume"}`}
              aria-pressed={picked}
              className="cursor-pointer outline-none [&:focus-visible>circle:first-child]:stroke-[var(--color-accent)]"
              onClick={() => {
                onGroup(g.group);
                onSkill(s.name);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onGroup(g.group);
                  onSkill(s.name);
                }
              }}
            >
              <circle
                cx={s.x}
                cy={s.y}
                r={compact ? 11 : 14}
                fill="transparent"
                stroke="transparent"
                strokeWidth="2"
              />
              {picked && (
                <circle
                  cx={s.x}
                  cy={s.y}
                  r="9"
                  fill="var(--color-accent)"
                  opacity="0.2"
                />
              )}
              <circle
                cx={s.x}
                cy={s.y}
                r={picked ? 5.5 : on ? 4 : 3}
                fill={
                  picked || on
                    ? "var(--color-accent)"
                    : proven
                      ? "var(--fg)"
                      : "var(--muted)"
                }
                opacity={on || picked ? 1 : 0.55}
                style={{ transition: "all 0.3s" }}
              />
              {!compact && (
                <text
                  x={lx}
                  y={ly}
                  dy="0.35em"
                  transform={`rotate(${rot} ${lx} ${ly})`}
                  textAnchor={flip ? "end" : "start"}
                  fill={on || picked ? "var(--fg)" : "var(--muted)"}
                  opacity={on || picked ? 1 : 0.55}
                  fontSize={on || picked ? 13.5 : 11.5}
                  fontWeight={picked ? 600 : 400}
                  style={{ transition: "all 0.3s" }}
                >
                  {s.name}
                </text>
              )}
            </g>
          );
        });
      })}

      {layout.map((g) => {
        const on = g.group === group;
        const width = g.group.length * size.pill + size.pillPad;
        return (
          <g
            key={g.group}
            role="button"
            tabIndex={0}
            aria-pressed={on}
            aria-label={`${g.group}, ${g.items.length} skills`}
            className="cursor-pointer outline-none [&:focus-visible>rect]:stroke-[var(--color-accent)]"
            onClick={() => {
              onGroup(g.group);
              onSkill(g.items[0].name);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onGroup(g.group);
                onSkill(g.items[0].name);
              }
            }}
          >
            <rect
              x={g.hub.x - width / 2}
              y={g.hub.y - size.pillH / 2}
              width={width}
              height={size.pillH}
              rx="6"
              fill={on ? "var(--fg)" : "var(--bg-elev)"}
              stroke={on ? "var(--fg)" : "var(--line-strong)"}
              strokeWidth="1.5"
              style={{ transition: "fill 0.3s" }}
            />
            <text
              x={g.hub.x}
              y={g.hub.y + size.hubFont * 0.36}
              textAnchor="middle"
              fontSize={size.hubFont}
              className="font-semibold"
              fill={on ? "var(--bg)" : "var(--fg)"}
            >
              {g.group}
            </text>
          </g>
        );
      })}

      <text
        x={CX}
        y={CY - 4}
        textAnchor="middle"
        fontSize={compact ? 17 : 22}
        className="fill-[var(--fg)] font-display"
      >
        Skills
      </text>
      <text
        x={CX}
        y={CY + (compact ? 12 : 16)}
        textAnchor="middle"
        fontSize={compact ? 9.5 : 11}
        className="fill-[var(--muted)]"
      >
        {skills.reduce((n, g) => n + g.items.length, 0)} in {skills.length}{" "}
        areas
      </text>
    </svg>
  );
}
