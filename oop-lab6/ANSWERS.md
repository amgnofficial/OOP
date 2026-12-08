## Exercise 1

- (a) Return messages are **3**, **5**, and **7**.
- (b) `Course` must have `removeStudent(...)` (message **2**) and `getCredits()` (message **4**). `UndergraduateStudent` must have `removeCredits(...)` (message **6**).
- (c) As drawn, even if `removeStudent` returns `false`, message **4** (`getCredits()`) and message **6** (`removeCredits(6)`) still execute and remove 6 credits anyway. You would add an `opt` (or `alt`) fragment after message **3** with guard `removed == true` (or `student was enrolled`), placing messages **4** and **6** inside it.

## Exercise 2

```mermaid
sequenceDiagram
    participant S as service: EnrollmentService
    participant E as enrollment: Enrollment
    participant P as printer: Printer
    create participant E as enrollment: Enrollment
    S->>E: new Enrollment(student, course)
    S-)P: printConfirmation(enrollment)
```

- (a) The `enrollment` box appears lower because the object is created dynamically during the interaction rather than existing from the start.
- (b) In UML, an asynchronous message that does not wait is drawn with a solid line and an open (stick/unfilled) arrowhead (`-)`).

## Exercise 3

```mermaid
sequenceDiagram
    participant S as service: EnrollmentService
    participant C as course: Course
    participant L as lab: LabSession
    S->>C: hasLab()
    C-->>S: hasLab?
    opt course has a lab
        S->>L: reserveBench(student)
    end
```

## Exercise 4

```mermaid
sequenceDiagram
    actor User
    participant S as service: EnrollmentService
    participant C as course: Course
    participant W as waitlist: Waitlist
    User->>S: enroll(student, course)
    S->>C: hasSeatLeft()
    C-->>S: seatLeft?
    alt seat is left
        S->>C: addStudent(student)
        S-->>User: "enrolled"
    else no seat left
        S->>W: add(student)
        S-->>User: "waitlisted"
    end
```

## Exercise 5

```mermaid
sequenceDiagram
    participant T as transcript: Transcript
    participant E as enrollment: Enrollment
    loop for each enrollment
        T->>E: getGrade()
        E-->>T: grade
        T->>E: getCredits()
        E-->>T: credits
    end
```

## Exercise 6

```mermaid
sequenceDiagram
    actor User
    participant S as service: EnrollmentService
    participant C as course: Course
    participant St as student: UndergraduateStudent
    User->>S: enroll(student, course)
    S->>C: getPrerequisite()
    C-->>S: prereq
    S->>St: hasPassed(prereq)
    St-->>S: passed?
    break not passed prerequisite
        S-->>User: "missing prerequisite"
    end
    S->>C: isOpen()
    C-->>S: open?
```

## Exercise 7

```mermaid
sequenceDiagram
    participant G as grades: GradeService
    participant St as student: Student
    participant A as advisor: Advisor
    par notify student and advisor concurrently
        G-)St: notify(grade)
    and
        G-)A: notify(grade)
    end
```

## Exercise 8

|Sentence from the requirements|Fragment|
|---|---|
|"For each course in the student's list, …"|loop|
|"If the student asked for a printed timetable, also print it."|opt|
|"The student pays the fees either by card or by bank transfer."|alt|
|"If registration is closed, refuse and stop."|break|
|"Email the student and the advisor at the same time."|par|

## Exercise 9

```mermaid
sequenceDiagram
    actor Registrar
    participant S as service: WaitlistService
    participant C as course: Course
    participant W as waitlist: Waitlist
    Registrar->>S: promote(course, waitlist)
    S->>C: hasSeatLeft()
    C-->>S: hasSeat?
    alt no seat left
        S-->>Registrar: undefined
    else seat left
        S->>W: next()
        W-->>S: next
        alt next is undefined
            S-->>Registrar: undefined
        else next student found
            S->>C: addStudent(next)
            S-->>Registrar: next
        end
    end
```

## Exercise 10

```typescript
enrollAll(student: Student, courses: Course[]): number {
  let acceptedCount = 0;
  for (const course of courses) {
    if (course.isOpen()) {
      const credits = course.getCredits();
      if (student.addCredits(credits)) {
        acceptedCount++;
      }
    }
  }
  return acceptedCount;
}
```

## Exercise 11

|\#|Line of the diagram|What is wrong|Correction|
|---|---|---|---|
|1|`create participant E as enrollment: Enrollment` / `S->>E: new Enrollment(student, course)`|Creates `enrollment` before checking whether the course is even open (`isOpen()`).|Move creation inside the open-course branch after checking `isOpen()`.|
|2|`C->>S: true`|Uses a synchronous call arrow (-`>>`) instead of a dashed return arrow (`-->>`) for a return value.|Change to `C-->>S: open?`.|
|3|`S->>C: seats = seats - 1`|Writes an assignment expression instead of calling the `addStudent(student)` operation on `Course`.|Change to `S->>C: addStudent(student)`.|

```mermaid
sequenceDiagram
    actor User
    participant S as service: EnrollmentService
    participant C as course: Course
    User->>S: enroll(student, course)
    S->>C: isOpen()
    C-->>S: open?
    alt course is open
        S->>C: addStudent(student)
        create participant E as enrollment: Enrollment
        S->>E: new Enrollment(student, course)
        S-->>User: enrollment
    else course is closed
        S-->>User: undefined
    end
```
