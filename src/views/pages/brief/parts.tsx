import AgentFace from "../../../components/AgentFace";
import { ICONS } from "../../../logic/data";
import { Ico } from "../work/Ico";
import * as M from "./model";

/* Pieces of Home › Brief. Each takes plain props; Brief.tsx owns state and actions. */

const STATUS_LABEL: Record<M.Status, string> = { calm: "CALM", watch: "WATCH", act: "ACT NOW" };

export function Status({ status }: { status: M.Status }) {
  return (
    <span className="bf-status" data-status={status}>
      <i aria-hidden="true" />
      {STATUS_LABEL[status]}
    </span>
  );
}

/** A source: its tinted abbreviation, and its name unless `bare`. */
export function Src({ k, bare }: { k: string; bare?: boolean }) {
  const s = M.SOURCES[k];
  if (!s) return null;
  return (
    <span className="bf-src" title={bare ? s.name : undefined}>
      <em style={{ color: s.tint }}>{s.abbr}</em>
      {!bare && <span>{s.name}</span>}
    </span>
  );
}

function Spark({ data, tone }: { data: number[]; tone: M.Tone }) {
  const w = 56, h = 20, n = Math.max(1, data.length - 1);
  const pts = data.map((d, i) => [(i / n) * w, h - 3 - d * (h - 6)]);
  const last = pts[pts.length - 1];
  return (
    <svg className="bf-spark" data-tone={tone} width={w} height={h} viewBox={"0 0 " + w + " " + h} aria-hidden="true">
      <polyline points={pts.map((p) => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" ")} />
      <circle cx={last[0]} cy={last[1]} r="2.2" />
    </svg>
  );
}

function Avatar({ who, state, size }: { who: string; state?: M.TeamState; size?: number }) {
  const p = M.PEOPLE[who];
  if (!p) return null;
  const onAccent = p.tint.startsWith("var(");
  return (
    <span
      className="bf-av"
      data-state={state}
      title={p.name}
      style={{ background: p.tint, color: onAccent ? "var(--on-accent)" : "#0b0e10", width: size, height: size }}
    >
      {p.initials}
    </span>
  );
}

/** The face of an item: the person, their initials, or the tool it came from. */
function ItemFace({ it }: { it: M.Item }) {
  if (it.person && M.PEOPLE[it.person]) return <Avatar who={it.person} size={34} />;
  if (it.initials)
    return (
      <span className="bf-av" style={{ background: it.tint || "var(--surface-2)", color: "#0b0e10", width: 34, height: 34 }}>
        {it.initials}
      </span>
    );
  const s = M.SOURCES[it.source];
  return (
    <span className="bf-face-src" style={{ color: s ? s.tint : "var(--dim)" }}>
      {s ? s.abbr : "·"}
    </span>
  );
}

type Act = (id: string, a: M.Action, sync?: M.Sync) => void;

function Done({ label }: { label: string }) {
  return (
    <span className="bf-done">
      <Ico d="check" size={14} sw={2.2} />
      {label}
    </span>
  );
}

/* ---------- needs you ---------- */

type NeedProps = { n: M.Need; done: boolean; label: string; said?: string; fill: (t: string) => string; onAct: Act };

export function NeedRow({ n, done, label, said, fill, onAct }: NeedProps) {
  return (
    <div className="bf-need" data-kind={n.kind} data-done={done ? "1" : undefined} data-say={n.id} data-said={said}>
      <span className="bf-need-mark" aria-hidden="true" />
      <div className="bf-need-body">
        <div className="bf-need-title">
          <span>{fill(n.title)}</span>
          {n.joined && !done && <span className="bf-joined-tag">{n.joined.length} tools, one story</span>}
        </div>
        {!done && n.why && <p className="bf-need-why">{fill(n.why)}</p>}
        {!done && n.joined && (
          <ul className="bf-joined">
            {n.joined.map(([k, t]) => (
              <li key={k}>
                <Src k={k} bare />
                <span>{fill(t)}</span>
              </li>
            ))}
          </ul>
        )}
        {!done && n.sources && (
          <div className="bf-srcs">
            {n.sources.map((k) => <Src key={k} k={k} />)}
          </div>
        )}
      </div>
      <div className="bf-need-acts">
        {done ? (
          <Done label={label} />
        ) : (
          <>
            <button type="button" className="bf-btn bf-btn-p" onClick={() => onAct(n.id, n.primary, n.sync)}>
              {n.primary.label}
            </button>
            {n.secondary && (
              <button type="button" className="bf-btn" onClick={() => onAct(n.id, n.secondary!)}>
                {n.secondary.label}
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export function Briefed({ next }: { next: string }) {
  return (
    <div className="bf-briefed" role="status">
      <span className="bf-briefed-ico" aria-hidden="true">
        <Ico d="check" size={17} sw={2.4} />
      </span>
      <div>
        <b>You're briefed.</b>
        <span>That's everything that needed you. Next brief {next}.</span>
      </div>
    </div>
  );
}

/* ---------- areas ---------- */

const AREA_ICON: Record<M.AreaId, string> = {
  inbox: "M4 6.5h16v11H4v-11Z M4 7l8 6 8-6",
  messages: "M5 5h14a1.5 1.5 0 0 1 1.5 1.5V15a1.5 1.5 0 0 1-1.5 1.5h-8.5L6 20v-3.5H5A1.5 1.5 0 0 1 3.5 15V6.5A1.5 1.5 0 0 1 5 5Z M8 10h8 M8 13h5",
  money: "M16.8 7.4a6.2 6.2 0 1 0 0 9.2 M5 10.4h8.2 M5 13.6h8.2",
  customers: "M9 11.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z M2.8 19.5c.7-3 3.1-4.7 6.2-4.7s5.5 1.7 6.2 4.7 M16 4.8a3.3 3.3 0 0 1 0 6.4 M17.6 14.9c2 .5 3.3 2 3.7 4.6",
  operations: ICONS.navWork as string,
};
export const AGENTS_ICON = ICONS.agents as string;

export function SectionHead({ icon, title, count, sources }: { icon: string; title: string; count?: number; sources?: string[] }) {
  return (
    <div className="bf-area-head">
      <span className="bf-area-ico" aria-hidden="true">
        <Ico d={icon} size={16} sw={1.7} />
      </span>
      <h2 className="bf-area-title">{title}</h2>
      {count !== undefined && <b className="bf-count">{count}</b>}
      {sources && (
        <span className="bf-area-srcs">
          {sources.map((k) => <Src key={k} k={k} bare />)}
        </span>
      )}
    </div>
  );
}

export function StatRow({ m }: { m: M.Stat }) {
  return (
    <div className="bf-stat">
      <span className="bf-stat-label">{m.label}</span>
      <span className="bf-stat-value">{m.value}</span>
      <span className="bf-stat-note">
        <span data-tone={m.tone}>{m.delta}</span>
        {m.note}
      </span>
      <Spark data={m.spark} tone={m.tone} />
    </div>
  );
}

type ItemProps = { it: M.Item; done: boolean; label: string; fill: (t: string) => string; onAct: Act };

export function ItemRow({ it, done, label, fill, onAct }: ItemProps) {
  return (
    <article className="bf-item" data-done={done ? "1" : undefined}>
      <ItemFace it={it} />
      <div className="bf-item-body">
        <div className="bf-item-meta">
          <b>{it.who}</b>
          {it.org && <span>{it.org}</span>}
          <span className="bf-tagpill" data-tone={it.tag[1]}>{it.tag[0]}</span>
          <time>{fill(it.at)}</time>
        </div>
        <h3 className="bf-item-title">{fill(it.title)}</h3>
        <p className="bf-item-text">{fill(it.text)}</p>
        {it.note && (
          <p className="bf-item-note">
            <Ico d="sparkle" size={13} sw={1.8} />
            <span>{fill(it.note)}</span>
          </p>
        )}
      </div>
      {it.action && (
        <div className="bf-item-act">
          {done ? <Done label={label} /> : (
            <button type="button" className="bf-btn" onClick={() => onAct(it.id, it.action!, it.sync)}>
              {it.action.label}
            </button>
          )}
        </div>
      )}
    </article>
  );
}

type AreaProps = {
  a: M.Area;
  said?: string;
  fill: (t: string) => string;
  isDone: (x: M.Item) => boolean;
  label: (x: M.Item) => string;
  onAct: Act;
};

export function AreaSection({ a, said, fill, isDone, label, onAct }: AreaProps) {
  return (
    <section className="bf-area bf-block" id={"bf-" + a.id} data-area={a.id} data-say={a.id} data-said={said} aria-label={a.title}>
      <SectionHead icon={AREA_ICON[a.id]} title={a.title} count={a.items.length} sources={a.sources} />
      <p className="bf-area-sum">{fill(a.summary)}</p>
      {a.numbers && a.numbers.length > 0 && (
        <div className="bf-stats">
          {a.numbers.map((m) => <StatRow key={m.label} m={m} />)}
        </div>
      )}
      <div className="bf-items">
        {a.items.map((it) => (
          <ItemRow key={it.id} it={it} done={isDone(it)} label={label(it)} fill={fill} onAct={onAct} />
        ))}
      </div>
      {a.footer && <p className="bf-area-foot">{fill(a.footer)}</p>}
    </section>
  );
}

export function AgentRow({ a, fill }: { a: M.AgentNote; fill: (t: string) => string }) {
  const def = M.agentById(a.id);
  return (
    <div className="bf-agent">
      {def && <AgentFace shape={def.shape} tint={def.tint} state="complete" size={30} />}
      <p className="bf-agent-text">
        <b>{def ? def.name : a.id}</b>
        {fill(a.did)}
      </p>
      <span className="bf-agent-mins">{M.fmtMins(a.mins)}</span>
    </div>
  );
}

/** The sticky contents bar: every section with its count. Follows the scroll and the voice. */
export function SectionBar({ active, counts, go }: { active: string; counts: Record<string, number>; go: (id: string) => void }) {
  return (
    <nav className="bf-bar" aria-label="Sections of the brief">
      <div className="bf-bar-track">
        {M.SECTIONS.map((s) => (
          <button key={s.id} type="button" className="bf-bar-tab" data-on={active === s.id ? "1" : undefined} onClick={() => go(s.id)}>
            {s.tab}
            {counts[s.id] !== undefined && <b>{counts[s.id]}</b>}
          </button>
        ))}
      </div>
    </nav>
  );
}

/* ---------- rail ---------- */

export function ComingCard({ list, said }: { list: M.Upcoming[]; said?: string }) {
  return (
    <section className="bf-card" data-say="coming" data-said={said}>
      <h3 className="bf-card-h">
        Coming up <span>from your calendar</span>
      </h3>
      {list.map((u, i) => (
        <div className="bf-tl" key={u.id} data-next={i === 0 ? "1" : undefined} data-kind={u.kind}>
          <div className="bf-tl-when">
            <span>{u.day}</span>
            <b>{u.time}</b>
          </div>
          <div className="bf-tl-what">
            {u.title}
            <small>{u.note}</small>
          </div>
          {u.who.length > 0 && (
            <div className="bf-faces">
              {u.who.slice(0, 3).map((w) => <Avatar key={w} who={w} size={22} />)}
            </div>
          )}
        </div>
      ))}
      {!list.length && <p className="bf-empty">Nothing in the diary.</p>}
    </section>
  );
}

const TEAM_LABEL: Record<M.TeamState, string> = { in: "In", free: "Free", out: "Out", stretched: "Stretched" };

export function TeamCard({ team, fill }: { team: M.BriefData["team"]; fill: (t: string) => string }) {
  return (
    <section className="bf-card">
      <h3 className="bf-card-h">Team</h3>
      <p className="bf-team-sum">{fill(team.summary)}</p>
      {team.people.map((p) => (
        <div className="bf-person" key={p.who}>
          <Avatar who={p.who} state={p.state} />
          <p className="bf-person-text">
            <b>{(M.PEOPLE[p.who]?.name || p.who).split(" ")[0]}</b>
            {fill(p.note)}
          </p>
          <span className="bf-tag" data-state={p.state}>{TEAM_LABEL[p.state]}</span>
        </div>
      ))}
    </section>
  );
}

export function SourcesCard({ at }: { at: string }) {
  const all = Object.entries(M.SOURCES);
  const failed = all.filter(([, s]) => s.failed).length;
  return (
    <section className="bf-card">
      <h3 className="bf-card-h">
        Read from <span>{all.length} tools at {at}</span>
      </h3>
      {all.map(([k, s]) => (
        <div className="bf-srcrow" key={k} data-failed={s.failed ? "1" : undefined}>
          <Src k={k} />
          <span className="bf-srcrow-at">{s.failed ? "failed " + s.synced : s.synced}</span>
          {s.failed && <p>{s.failed}</p>}
        </div>
      ))}
      {failed === 0 && <p className="bf-empty">Every tool came through.</p>}
    </section>
  );
}
