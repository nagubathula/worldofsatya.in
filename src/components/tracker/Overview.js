"use client";

import { useState } from "react";
import { bySource, formatDay, gotReply, isInterviewing, needsFollowUp, QUIET_DAYS, sentByWeek, wasSent } from "@/lib/tracker";
import { card } from "./styles";

const PLOT = 148;

function Tile({ label, value, note }) {
  return (
    <div className={`${card} px-4 py-3.5`}>
      <dt className="text-[13px] text-ink-secondary">{label}</dt>
      <dd className="mt-1 text-3xl font-semibold tracking-[-0.03em] text-ink">{value}</dd>
      <dd className="mt-0.5 text-xs text-ink-muted">{note}</dd>
    </div>
  );
}

function WeeklyChart({ weeks }) {
  const [active, setActive] = useState(null);
  const max = Math.max(...weeks.map((w) => w.sent), 1);

  return (
    <section aria-labelledby="weekly-title" className={`${card} p-4 sm:p-5`}>
      <h2 id="weekly-title" className="text-sm font-semibold text-ink">Applications sent per week</h2>
      <ol className="mt-6 flex" onPointerLeave={() => setActive(null)}>
        {weeks.map((week, i) => {
          const range = `${formatDay(week.start)} to ${formatDay(week.end)}`;
          return (
            // The whole column is the hover target, not just the bar.
            <li
              key={week.start}
              tabIndex={0}
              aria-label={`${range}: ${week.sent} sent`}
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              className="relative flex min-w-0 flex-1 flex-col items-center rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3]"
            >
              {active === i && (
                <span aria-hidden="true" className={`pointer-events-none absolute -top-5 z-10 whitespace-nowrap rounded-lg bg-ink px-2.5 py-1.5 text-xs text-white ${i < 2 ? "left-0" : i > weeks.length - 3 ? "right-0" : "left-1/2 -translate-x-1/2"}`}>
                  <b className="font-semibold">{week.sent} sent</b>, {range}
                </span>
              )}
              <span aria-hidden="true" className="flex w-full flex-col items-center justify-end border-b border-black/20" style={{ height: PLOT + 20 }}>
                {week.sent > 0 && <span className="mb-1 text-xs font-medium tabular-nums text-ink">{week.sent}</span>}
                <span
                  className={`w-6 max-w-[60%] rounded-t transition-opacity ${active !== null && active !== i ? "opacity-50" : ""}`}
                  style={{ height: week.sent ? Math.max((week.sent / max) * PLOT, 3) : 0, background: "#257de0" }}
                />
              </span>
              <span aria-hidden="true" className="mt-1.5 whitespace-nowrap text-[11px] text-ink-muted">{formatDay(week.start)}</span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function Sources({ sources }) {
  return (
    <section aria-labelledby="sources-title" className={`${card} p-4 sm:p-5`}>
      <h2 id="sources-title" className="text-sm font-semibold text-ink">Where replies come from</h2>
      <table className="mt-3 w-full text-sm tabular-nums">
        <thead>
          <tr className="text-left text-xs text-ink-muted">
            <th scope="col" className="pb-2 font-normal">Source</th>
            <th scope="col" className="pb-2 text-right font-normal">Sent</th>
            <th scope="col" className="pb-2 text-right font-normal">Replies</th>
          </tr>
        </thead>
        <tbody>
          {sources.map((source) => (
            <tr key={source.name} className="border-t border-black/[0.06]">
              <th scope="row" className="py-2 text-left font-normal text-ink">{source.name}</th>
              <td className="py-2 text-right text-ink">{source.sent}</td>
              <td className="py-2 text-right text-ink">{source.replies}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default function Overview({ rows, now }) {
  const sent = rows.filter(wasSent).length;
  const replies = rows.filter(gotReply).length;
  const weeks = sentByWeek(rows, now);

  return (
    <div className="flex flex-col gap-3">
      <dl className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <Tile label="Sent" value={sent} note={`${weeks.at(-1).sent} this week`} />
        <Tile label="Replies" value={replies} note={sent ? `${((replies / sent) * 100).toFixed(replies ? 1 : 0)}% of sent` : "None yet"} />
        <Tile label="Interviewing" value={rows.filter(isInterviewing).length} note="Screening or interview" />
        <Tile label="To follow up" value={rows.filter((row) => needsFollowUp(row, now)).length} note={`Date reached, or quiet ${QUIET_DAYS}+ days`} />
        <Tile label="To apply" value={rows.filter((row) => row.status === "to_apply").length} note="Not sent yet" />
      </dl>
      {sent > 0 && (
        <div className="grid gap-3 lg:grid-cols-[3fr_2fr]">
          <WeeklyChart weeks={weeks} />
          <Sources sources={bySource(rows)} />
        </div>
      )}
    </div>
  );
}
