# Product Implications: Persistent User Accounts

> Candidate submission — Texas Hold'em Online

---

## UX Implications

### 1. Chip Balance Continuity
Players expect to return to the balance they earned. Today every session resets to 100k chips, making progress feel meaningless and reducing incentive to return.

**Impact:** Core retention loop — balance continuity turns a casual session into a long-term progression system.
**Validate:** A/B test carry-balance vs. reset on login. Watch D7 retention and sessions/user/week.

---

### 2. Password Reset Flow
Persistent accounts make forgotten passwords a real churn vector. Without a recovery path, locked-out users leave silently — there's no second chance.

**Impact:** Directly affects reactivation rate; a missing reset is a silent funnel leak.
**Validate:** Track login failure rate. If >5% of returning users can't log in within 30 days of signup — ship this immediately.

---

### 3. Leaderboard
Persistent balances unlock a social layer — players benchmark themselves against others, driving competition and word-of-mouth.

**Impact:** Increases session depth; gives power users a reason to keep playing beyond casual fun.
**Validate:** Compare session length between leaderboard viewers and non-viewers. Low effort to ship (one DB query), high signal on engagement appetite.

---

## Technical Issue

**Auth exists, but nothing is actually persisted.**

JWT and MongoDB are both wired up (`config/db.js`, `models/User.js`), yet all game state — chip balances, active tables, player sessions — lives in process memory (`socket/index.js`). A server restart wipes every balance. Accounts exist in name only.

## Improvement Recommendation

**Persist chip balance at session boundaries — no architecture change required.**

When a player stands up (`CS_STAND_UP`) or disconnects, write `seat.stack` back to `User.chipsAmount` via a single `User.findByIdAndUpdate()` call. The Mongoose model and DB connection are already in place — this is a wiring task, not a design task.
