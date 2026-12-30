"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { cleanRow, SOURCES, STATUSES } from "@/lib/tracker";
import { field, primaryButton, quietButton } from "./styles";

function Field({ label, wide, children }) {
  return (
    <label className={`flex flex-col gap-1.5 text-sm font-medium text-ink ${wide ? "sm:col-span-2" : ""}`}>
      {label}
      {children}
    </label>
  );
}

// Adds or edits one application. `onSave` and `onDelete` return an error message, or nothing.
export default function ApplicationDialog({ row, now, onSave, onDelete, onClose }) {
  const ref = useRef(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [confirming, setConfirming] = useState(false);
  const isNew = !row.id;

  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  const run = async (action) => {
    setBusy(true);
    setError("");
    const failed = await action();
    // On success the parent closes this dialog.
    if (failed) {
      setBusy(false);
      setError(failed);
    }
  };

  const submit = (event) => {
    event.preventDefault();
    const values = cleanRow(Object.fromEntries(new FormData(event.currentTarget)));
    if (values.status !== "to_apply" && values.status !== "closed" && !values.applied_on) values.applied_on = now;
    run(() => onSave(values));
  };

  return (
    <dialog
      ref={ref}
      aria-modal="true"
      aria-labelledby="application-title"
      data-lenis-prevent
      onCancel={(event) => {
        event.preventDefault();
        if (!busy) onClose();
      }}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto overscroll-contain rounded-3xl bg-white p-0 text-ink shadow-2xl backdrop:bg-black/30"
    >
      <form onSubmit={submit} className="p-5 sm:p-7">
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 id="application-title" className="text-xl font-semibold tracking-[-0.03em]">{isNew ? "Add application" : "Edit application"}</h2>
          <button type="button" aria-label="Close" disabled={busy} onClick={onClose} className="-mr-2 grid h-10 w-10 place-items-center rounded-full outline-none hover:bg-[#f5f5f7] focus-visible:ring-2 focus-visible:ring-[#0071e3]">
            <X size={18} />
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Company"><input name="company" required maxLength={200} defaultValue={row.company ?? ""} className={field} /></Field>
          <Field label="Role"><input name="role" required maxLength={300} defaultValue={row.role ?? ""} className={field} /></Field>
          <Field label="Status">
            <select name="status" defaultValue={row.status} className={field}>
              {STATUSES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
            </select>
          </Field>
          <Field label="Location"><input name="location" maxLength={300} defaultValue={row.location ?? ""} className={field} /></Field>
          <Field label="Applied on"><input name="applied_on" type="date" defaultValue={row.applied_on ?? ""} className={field} /></Field>
          <Field label="Follow up on"><input name="follow_up_on" type="date" defaultValue={row.follow_up_on ?? ""} className={field} /></Field>
          <Field label="Source">
            <input name="source" list="tracker-sources" maxLength={100} defaultValue={row.source ?? ""} className={field} />
            <datalist id="tracker-sources">{SOURCES.map((s) => <option key={s} value={s} />)}</datalist>
          </Field>
          <Field label="Pay"><input name="pay" maxLength={200} defaultValue={row.pay ?? ""} className={field} /></Field>
          <Field label="Job link"><input name="url" type="url" pattern="https?://.+" title="Starts with https://" placeholder="https://" maxLength={2000} defaultValue={row.url ?? ""} className={field} /></Field>
          <Field label="Resume sent"><input name="resume" maxLength={200} defaultValue={row.resume ?? ""} className={field} /></Field>
          <Field label="Notes" wide><textarea name="notes" rows={6} maxLength={10000} defaultValue={row.notes ?? ""} className={`${field} resize-y leading-relaxed`} /></Field>
        </div>

        {error && <p role="alert" className="mt-4 text-sm text-[#b3261e]">{error}</p>}

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <button type="submit" disabled={busy} className={primaryButton}>{busy ? "Saving…" : "Save"}</button>
          <button type="button" disabled={busy} onClick={onClose} className={quietButton}>Cancel</button>
          {!isNew && (
            <button
              type="button"
              disabled={busy}
              onClick={() => (confirming ? run(onDelete) : setConfirming(true))}
              onBlur={() => setConfirming(false)}
              className={`${quietButton} ml-auto text-[#b3261e]`}
            >
              {confirming ? "Delete for good?" : "Delete"}
            </button>
          )}
        </div>
      </form>
    </dialog>
  );
}
