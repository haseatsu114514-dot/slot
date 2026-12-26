import assert from "node:assert/strict";
import { confirmedCopy, remainingHistory, validateSnapshot } from "../ledger.js";
import { SEED_MONTHLY_ENTRIES, SEED_MIGRATION_MARKER as marker } from "../kanshi-data.js";

const history = { 甲子: Object.freeze([500, 500, -900]), 乙丑: [500] };
const row = { id: "one", targetDate: "2026-05-01", kanshi: "甲子", profit: 500, memo: marker };
assert.deepEqual(remainingHistory(history, [{ ...row, memo: "" }], marker), history);
assert.deepEqual(remainingHistory(history, [row], marker), { 甲子: [500, -900], 乙丑: [500] });
assert.deepEqual(remainingHistory(history, [row, row, row], marker), { 甲子: [-900], 乙丑: [500] });
const all = Object.entries(SEED_MONTHLY_ENTRIES).flatMap(([kanshi, values]) =>
  values.map(profit => ({ kanshi, profit, memo: marker })));
assert.deepEqual(Object.values(remainingHistory(SEED_MONTHLY_ENTRIES, all, marker)).flat(), []);
assert.equal(confirmedCopy(row, { ...row, profit: "500" }), true);
for (const change of [{ id: "two" }, { memo: "別件" }, { profit: -500 }, { store: "A" }]) {
  assert.equal(confirmedCopy(row, { ...row, ...change }), false);
}
validateSnapshot([row], []);
validateSnapshot([], []);
validateSnapshot([], [row], true);
for (const invalid of [null, undefined, [], [null], [{}], [{ ...row, profit: "" }]]) {
  assert.throws(() => validateSnapshot(invalid, [row]));
}
console.log("ledger tests passed");
