"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Plus, Search } from "lucide-react";
import { cleanRow, explainError, formatDay, needsFollowUp, parseImport, STATUS_BY_ID, STATUSES, TABLE, today } from "@/lib/tracker";
import ApplicationDialog from "./ApplicationDialog";
import Overview from "./Overview";
import { card, field, primaryButton, quietButton } from "./styles";

const PAGE = 1000;

// Supabase returns at most 1,000 rows a time, so read until a short page.
async function fetchAll(supabase) {
  const rows = [];
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await supabase.from(TABLE).select("*").order("created_at").order("id").range(from, from + PAGE - 1);
    if (error) throw error;
    rows.push(...data);
    if (data.length < PAGE) return rows;
  }
}

// "To apply" first, since those are waiting on you; then the newest sent.
function newestFirst(a, b) {
  const waiting = (b.status === "to_apply") - (a.status === "to_apply");
  return waiting || (b.applied_on || "").localeCompare(a.applied_on || "") || a.company.localeCompare(b.company);
}

function StatusSelect({ row, onChange }) {
  return (
    <span className="relative inline-flex items-center">
      <span aria-hidden="true" className="pointer-events-none absolute left-3 h-2 w-2 rounded-full" style={{ background: STATUS_BY_ID[row.status].dot }} />
      <select
        aria-label={`Status of ${row.company}, ${row.role}`}
        value={row.status}
        onChange={(event) => onChange(event.target.value)}
        className="h-9 cursor-pointer rounded-full border border-black/[0.1] bg-white pl-7 pr-2 text-base text-ink outline-none hover:bg-[#f5f5f7] focus-visible:ring-2 focus-visible:ring-[#0071e3] sm:text-sm"
      >
        {STATUSES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
      </select>
    </span>
  );
}

function Row({ row, now, onOpen, onStatus }) {
  const due = needsFollowUp(row, now);
  const details = [row.location, row.source, row.pay].filter(Boolean).join(" · ");
  return (
    <li className="flex flex-col gap-3 border-t border-black/[0.06] px-4 py-3.5 first:border-t-0 sm:flex-row sm:items-center sm:gap-5 sm:px-5">
      <div className="min-w-0 flex-1">
        <button type="button" onClick={onOpen} className="group block max-w-full rounded-md text-left outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3]">
          <span className="block break-words font-medium text-ink group-hover:underline">{row.company}</span>
          <span className="block break-words text-sm text-ink-secondary">{row.role}</span>
        </button>
        {details && <p className="mt-0.5 break-words text-[13px] text-ink-muted">{details}</p>}
      </div>
      <div className="flex items-center gap-3 sm:gap-4">
        <p className="mr-auto text-[13px] text-ink-secondary sm:mr-0 sm:w-28 sm:text-right">
          {row.applied_on ? <time dateTime={row.applied_on}>{formatDay(row.applied_on, row.applied_on.slice(0, 4) !== now.slice(0, 4))}</time> : "Not sent"}
          {due && <span className="block font-medium text-[#8a5300]">Follow up</span>}
          {!due && row.follow_up_on && <span className="block text-ink-muted">Next: {formatDay(row.follow_up_on)}</span>}
        </p>
        <StatusSelect row={row} onChange={onStatus} />
        {row.url ? (
          <a href={row.url} target="_blank" rel="noopener noreferrer" aria-label={`Open the ${row.company} listing`} className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-ink-secondary outline-none hover:bg-[#f5f5f7] focus-visible:ring-2 focus-visible:ring-[#0071e3]">
            <ArrowUpRight size={17} />
          </a>
        ) : <span className="w-9 shrink-0" />}
      </div>
    </li>
  );
}

export default function Dashboard({ supabase }) {
  const [rows, setRows] = useState(null);
  const [loadError, setLoadError] = useState("");
  const [message, setMessage] = useState(null);
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState(null);
  const [importing, setImporting] = useState(false);
  const fileRef = useRef(null);
  const now = today();

  const load = useCallback(
    () => fetchAll(supabase).then(
      (data) => {
        setRows(data);
        setLoadError("");
      },
      (error) => setLoadError(explainError(error)),
    ),
    [supabase],
  );
  useEffect(() => {
    load();
  }, [load]);

  const filters = useMemo(() => {
    const all = rows ?? [];
    return [
      { id: "all", label: "All", test: () => true },
      { id: "follow_up", label: "To follow up", test: (row) => needsFollowUp(row, now) },
      ...STATUSES.map((s) => ({ id: s.id, label: s.label, test: (row) => row.status === s.id })),
    ].map((f) => ({ ...f, count: all.filter(f.test).length }));
  }, [rows, now]);

  const visible = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    const { test } = filters.find((f) => f.id === filter);
    return (rows ?? [])
      .filter((row) => {
        if (!test(row)) return false;
        const text = [row.company, row.role, row.location, row.source, row.pay, row.resume, row.notes].join(" ").toLowerCase();
        return words.every((word) => text.includes(word));
      })
      .sort(newestFirst);
  }, [rows, filters, filter, query]);

  const replaceRow = (next) => setRows((list) => list.map((row) => (row.id === next.id ? next : row)));

  const changeStatus = async (row, status) => {
    const change = { status };
    // Moving it out of "To apply" is the moment it was sent.
    if (!row.applied_on && status !== "to_apply" && status !== "closed") change.applied_on = now;
    replaceRow({ ...row, ...change });
    setMessage(null);
    const { data, error } = await supabase.from(TABLE).update(change).eq("id", row.id).select().single();
    if (error) {
      replaceRow(row);
      setMessage({ error: true, text: `${row.company} wasn't changed. ${explainError(error)}` });
    } else replaceRow(data);
  };

  const save = async (values) => {
    const request = editing.id
      ? supabase.from(TABLE).update(values).eq("id", editing.id)
      : supabase.from(TABLE).insert(values);
    const { data, error } = await request.select().single();
    if (error) return explainError(error);
    if (editing.id) replaceRow(data);
    else setRows((list) => [...list, data]);
    setMessage(null);
    setEditing(null);
  };

  const remove = async () => {
    const { error } = await supabase.from(TABLE).delete().eq("id", editing.id);
    if (error) return explainError(error);
    setRows((list) => list.filter((row) => row.id !== editing.id));
    setEditing(null);
  };

  const importFile = async (event) => {
    const file = event.target.files[0];
    // Lets the same file be picked again.
    event.target.value = "";
    if (!file) return;
    setImporting(true);
    setMessage(null);
    try {
      const items = parseImport(await file.text());
      // Rows already here are left alone, so a status you changed is never undone.
      const { data, error } = await supabase.from(TABLE).upsert(items, { onConflict: "user_id,import_key", ignoreDuplicates: true }).select("id");
      if (error) throw error;
      await load();
      const skipped = items.length - data.length;
      setMessage({ text: `Added ${data.length} application${data.length === 1 ? "" : "s"}.${skipped ? ` ${skipped} already here, left as they were.` : ""}` });
    } catch (error) {
      setMessage({ error: true, text: `Nothing was imported. ${explainError(error)}` });
    }
    setImporting(false);
  };

  return (
    <>
      <header className="mb-6 flex flex-wrap items-center gap-2">
        <h1 className="mr-auto w-full text-3xl font-semibold tracking-[-0.04em] text-ink sm:w-auto sm:text-4xl">Applications</h1>
        <button type="button" disabled={!rows} onClick={() => setEditing(cleanRow({}))} className={primaryButton}><Plus size={16} /> Add</button>
        <button type="button" disabled={!rows || importing} onClick={() => fileRef.current.click()} className={quietButton}>{importing ? "Importing…" : "Import"}</button>
        <button type="button" onClick={() => supabase.auth.signOut({ scope: "local" })} className={quietButton}>Sign out</button>
        <input ref={fileRef} type="file" accept="application/json,.json" aria-label="Import file" onChange={importFile} className="hidden" />
      </header>

      {message && (
        <p role={message.error ? "alert" : "status"} className={`mb-4 rounded-xl px-4 py-3 text-sm ${message.error ? "bg-[#fdecea] text-[#8c1d18]" : "bg-[#e8f5ea] text-[#0b5a16]"}`}>{message.text}</p>
      )}

      {loadError ? (
        <div className={`${card} p-6`}>
          <p role="alert" className="text-ink">{loadError}</p>
          <button type="button" onClick={load} className={`${quietButton} mt-4`}>Try again</button>
        </div>
      ) : !rows ? (
        <p role="status" className="py-20 text-center text-ink-muted">Loading your applications…</p>
      ) : !rows.length ? (
        <div className={`${card} px-6 py-16 text-center`}>
          <p className="text-lg font-medium text-ink">No applications yet</p>
          <p className="mt-1 text-ink-secondary">Add one, or import tracker-import.json to bring in your logs.</p>
        </div>
      ) : (
        <>
          <Overview rows={rows} now={now} />

          <section aria-label="All applications" className="mt-8">
            <div className="flex flex-col gap-3">
              <label className="relative">
                <span className="sr-only">Search applications</span>
                <Search aria-hidden="true" size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted" />
                <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search company, role, place or notes" className={`${field} !pl-10`} />
              </label>
              <div role="group" aria-label="Filter by status" className="flex flex-wrap gap-1.5">
                {filters.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={filter === f.id}
                    onClick={() => setFilter(f.id)}
                    className={`h-9 rounded-full px-3.5 text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[#0071e3] focus-visible:ring-offset-2 ${filter === f.id ? "bg-ink text-white" : "bg-black/[0.05] text-ink hover:bg-black/[0.09]"}`}
                  >
                    {f.label} <span className={`tabular-nums ${filter === f.id ? "text-white/70" : "text-ink-muted"}`}>{f.count}</span>
                  </button>
                ))}
              </div>
            </div>

            {visible.length ? (
              <ul className={`${card} mt-4`}>
                {visible.map((row) => (
                  <Row key={row.id} row={row} now={now} onOpen={() => setEditing(row)} onStatus={(status) => changeStatus(row, status)} />
                ))}
              </ul>
            ) : (
              <p className="py-16 text-center text-ink-secondary">Nothing matches. Try another filter or search.</p>
            )}
          </section>
        </>
      )}

      {editing && <ApplicationDialog row={editing} now={now} onSave={save} onDelete={remove} onClose={() => setEditing(null)} />}
    </>
  );
}
