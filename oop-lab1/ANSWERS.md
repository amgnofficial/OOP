## Part 1 — Question 1

A class is not needed yet for a single array and two simple functions on one course, because there is no multi-entity state or invariant risk yet.

## Part 2.1 — Prediction 1 & Question 2

Prediction: An error during execution (or undefined behavior) because `capacities` and `enrolledStudents` were not pushed for index 2.
Actual: At runtime, `enrolledStudents[2]` is `undefined`, so `enroll(2, "Ibrahima")` throws a `TypeError` when accessing `.length` on `undefined` (or `push` if checked later). Nothing warned before running.

## Part 2.2 — Prediction 2 & Question 3

Prediction: `enroll(0, "Ibrahima")` succeeds with no error because `enrolledStudents[0].length >= -100` is false.
Question 3: I would search/grep for all writes to `capacities` across the codebase or use git history / assertions / logging around state mutations to trace where `capacities[0]` was modified.

## Part 3 — Question 4

They violate the capacity invariant (and uniqueness invariant): a course can exceed its capacity or receive duplicate students when enrollments are imported or transferred without checking rules.

## Part 3.1 — Table & Questions 5–6

| Function | Edited? | Are you certain it needed (or did not need) the check? |
|---|---|---|
| `addCourse` | Yes | Yes — initializes `registrationOpen.push(true)` in sync with the other arrays. |
| `enroll` | Yes | Yes — must reject enrollment when registration is closed. |
| `importEnrollment` | Yes | Yes — bypasses normal `enroll`, so it must enforce the same rules. |
| `transferStudent` | Yes | Yes — must check if the destination course is open before adding. |
| `withdraw` | No | Yes — withdrawing a student does not add a new enrollment to a closed course. |
| `printCourse` | Yes | Yes — updated to display registration status for verification. |

- Question 5: **5** functions edited (or **4** logic functions + `printCourse`).
- Question 6: Transfers into a closed course are disallowed here; that policy decision is documented in code comments/specs and team notes so other developers see why the check is there.

## Part 4 — Prediction 3 & Question 7

Prediction 3: No, enrolling into `oop` cannot change `databases` because each `new Course()` instance has its own separate `enrolledStudents` array and fields.
Question 7: Only **2** members/methods were touched in `Course` (`registrationOpen` field, `closeRegistration()`, and the guard inside `enroll()`), compared to multiple functions in the procedural version, because the state and rules live together in one class.

## Part 5 — Question 8

**Encapsulation** (access control / hiding internal state so external code cannot mutate fields directly and bypass invariants).
