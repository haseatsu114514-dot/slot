// Match one historical sample per marked sheet row. Equal amounts may occur
// several times for the same pillar. Never modify the source arrays.
export function remainingHistory(history, entries, marker) {
  const remaining = Object.fromEntries(Object.entries(history).map(([key, values]) => [key, [...values]]));
  for (const row of entries) {
    if (!String(row.memo || "").includes(marker)) continue;
    const values = remaining[row.kanshi];
    if (!Array.isArray(values)) continue;
    const index = values.findIndex(value => Number(value) === Number(row.profit));
    if (index >= 0) values.splice(index, 1);
  }
  return remaining;
}

export function confirmedCopy(local, remote) {
  return Boolean(local.id && local.id === remote.id &&
    local.targetDate === remote.targetDate && Number(local.profit) === Number(remote.profit) &&
    ["store", "machine", "memo"].every(key => String(local[key] ?? "").trim() === String(remote[key] ?? "").trim()));
}

export function validateSnapshot(entries, previous, deleting = false) {
  if (!Array.isArray(entries) || (!entries.length && previous.length && !deleting) ||
      entries.some(row => !row || typeof row.targetDate !== "string" ||
        !/^\d{4}[-/]\d{1,2}[-/]\d{1,2}/.test(row.targetDate) ||
        row.profit == null || !String(row.profit).trim() || !Number.isFinite(Number(row.profit)))) {
    throw new Error("Invalid or unexpectedly empty dashboard");
  }
}
