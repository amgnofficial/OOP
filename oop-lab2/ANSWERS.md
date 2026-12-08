## Part 1 — Prediction 1

All three bypass lines (`oop.capacity = -100`, `oop.enrolledStudents.push("Intruder")`, `oop.registrationOpen = true`) run and succeed in mutating the state when the fields are public.

## Part 2 — Question 1

Error `TS2341`: `Property 'capacity' is private and only accessible within class 'Course'.`

## Part 3 — Prediction 2 & Question 2

Prediction 2: `node course.ts` will still run and the bypasses will still succeed at runtime.
Question 2: Node.js executes TypeScript directly by stripping/ignoring type annotations without running TypeScript type-checking, whereas `private` is enforced at compile time by the TypeScript compiler.

## Part 4 — Question 3

`getEnrollmentCount()` returns a primitive `number` (a copy by value), so callers cannot mutate the internal `enrolledStudents` array; returning the array reference directly would let callers `.push()`, `.pop()`, or `.splice()` outside `enroll()`/`withdraw()`.

## Part 5 — Question 4

The caller can bypass checks or race/mutate state inconsistently (for example mutating the returned array directly or relying on stale read values), and adding more rules (prerequisites, holds, deadlines) forces every caller to duplicate complex checks instead of letting `Course.enroll(student)` enforce them in one place.

## Part 6 — Design Questions, Prediction 3 & Question 5

1. **The invariant:** A book cannot be borrowed while already borrowed, and cannot be returned (`giveBack`) if it is not currently borrowed.
2. **The responsibility:** The `Book` class itself decides whether `borrow()` or `giveBack()` succeeds.
3. **The state:** `title: string` and `borrowed: boolean`, both `private`.
4. **The behaviour:** `borrow()` returns `false` if already borrowed and `true` otherwise; `giveBack()` returns `false` if not borrowed and `true` (setting `borrowed = false`) otherwise.
5. **The window:** Read-only queries like `isBorrowed(): boolean` and `getTitle(): string`.

Prediction 3:
```text
true
false
true
false
```

Question 5: Attempting `book.borrowed = true;` from outside is rejected by TypeScript with `TS2341: Property 'borrowed' is private and only accessible within class 'Book'.`
