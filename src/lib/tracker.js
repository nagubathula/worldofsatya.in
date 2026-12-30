export const TABLE = "job_applications";

// The dot is a hint only: the label is always written next to it.
export const STATUSES = [
  { id: "to_apply", label: "To apply", dot: "#a1a1a6" },
  { id: "applied", label: "Applied", dot: "#257de0" },
  { id: "screening", label: "Screening", dot: "#fbb315" },
  { id: "interview", label: "Interview", dot: "#f18a59" },
  { id: "offer", label: "Offer", dot: "#0aac23" },
  { id: "rejected", label: "Rejected", dot: "#dc3c3d" },
  { id: "closed", label: "Closed", dot: "#1d1d1f" },
];
export const STATUS_BY_ID = Object.fromEntries(STATUSES.map((s) => [s.id, s]));

export const SOURCES = ["LinkedIn", "Indeed", "Wellfound", "Cutshort", "Company site", "Referral", "Other"];

// Days without a word before an application is worth a nudge.
export const QUIET_DAYS = 14;

// Every field a person can edit. Imports are cut down to these as well.
export const FIELDS = [
  "company", "role", "location", "source", "url", "pay", "resume",
  "status", "applied_on", "follow_up_on", "notes",
];

const DAY = 86400000;

// Dates are plain "YYYY-MM-DD" days in the reader's own time zone.
export function toDay(date) {
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
export const today = () => toDay(new Date());

const utc = (day) => Date.parse(`${day}T00:00:00Z`);
export const daysBetween = (from, to) => Math.round((utc(to) - utc(from)) / DAY);

export function formatDay(day, withYear = false) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric", month: "short", timeZone: "UTC", ...(withYear && { year: "numeric" }),
  }).format(utc(day));
}

export const wasSent = (row) => row.status !== "to_apply" && Boolean(row.applied_on);
export const isInterviewing = (row) => row.status === "screening" || row.status === "interview";
// A rejection is still an answer; "closed" means it ended without one.
export const gotReply = (row) => wasSent(row) && (isInterviewing(row) || row.status === "offer" || row.status === "rejected");

// A follow-up date always wins. Without one, a sent application is due after two quiet weeks.
export function needsFollowUp(row, now) {
  if (["offer", "rejected", "closed"].includes(row.status)) return false;
  if (row.follow_up_on) return row.follow_up_on <= now;
  return row.status === "applied" && Boolean(row.applied_on) && daysBetween(row.applied_on, now) >= QUIET_DAYS;
}

// The last `count` weeks, Monday first, empty ones included so gaps show.
export function sentByWeek(rows, now, count = 8) {
  const monday = utc(now) - ((new Date(utc(now)).getUTCDay() + 6) % 7) * DAY;
  const weeks = Array.from({ length: count }, (_, i) => {
    const start = monday - (count - 1 - i) * 7 * DAY;
    return { start: new Date(start).toISOString().slice(0, 10), end: new Date(start + 6 * DAY).toISOString().slice(0, 10), sent: 0 };
  });
  for (const row of rows) {
    if (!wasSent(row)) continue;
    const week = weeks.find((w) => row.applied_on >= w.start && row.applied_on <= w.end);
    if (week) week.sent += 1;
  }
  return weeks;
}

export function bySource(rows) {
  const totals = new Map();
  for (const row of rows) {
    if (!wasSent(row)) continue;
    const name = row.source || "Not set";
    const entry = totals.get(name) || { name, sent: 0, replies: 0 };
    entry.sent += 1;
    if (gotReply(row)) entry.replies += 1;
    totals.set(name, entry);
  }
  return [...totals.values()].sort((a, b) => b.sent - a.sent);
}

// Blank text becomes null, so "not set" is stored one way only.
export function cleanRow(input) {
  const row = {};
  for (const field of FIELDS) {
    const value = typeof input[field] === "string" ? input[field].trim() : input[field];
    row[field] = value || null;
  }
  row.status = STATUS_BY_ID[row.status] ? row.status : "to_apply";
  return row;
}

// Reads an import file: a JSON list of applications, each with an import_key.
export function parseImport(text) {
  let list;
  try {
    list = JSON.parse(text);
  } catch {
    throw new Error("That file isn't valid JSON.");
  }
  if (!Array.isArray(list) || !list.length) throw new Error("That file has no applications in it.");
  return list.map((item, i) => {
    if (!item?.company || !item?.role || !item?.import_key) {
      throw new Error(`Row ${i + 1} needs a company, a role and an import_key.`);
    }
    return { ...cleanRow(item), import_key: String(item.import_key) };
  });
}

// Turns a database error into something you can act on.
export function explainError(error) {
  if (["PGRST205", "42P01"].includes(error?.code)) return "The tracker table doesn't exist yet. Run supabase/tracker.sql in the Supabase SQL editor, then reload.";
  if (error?.code === "42501") return "The database refused that. Sign out, sign in again, and retry.";
  if (error?.code === "23514") return "One of the fields isn't valid. Links must start with https://";
  if (/fetch|network/i.test(error?.message || "")) return "Couldn't reach the database. Check your connection and try again.";
  return error?.message || "Something went wrong. Try again.";
}
