## Step 1

- (a) `User` is not an object in the program; it is an actor representing the external user initiating the request.
- (b) Return messages are **3**, **5**, and **8**.
- (c) `Wallet` must have `withdraw(amount)` (indicated by message **2**) and `deposit(amount)` (indicated by message **4**).
- (d) The `transfer` box sits lower because the `Transfer` object is created dynamically during the execution of the scenario (message **7**, after `create participant`), rather than existing before the call begins.
- (e) Putting the orchestration in `TransferService` keeps `Wallet` focused on its own balance state and avoids coupling one wallet instance directly to another wallet or creating transfer records inside a single wallet.

## Step 3 — Prediction 1

```text
Awa → Moussa: 50000 FCFA
55000 -42000
```

## Step 3 — Question 2

- (a) Awa received 50,000 FCFA even though Moussa only had 8,000 FCFA because `transfer` deposited into `to` (Awa) or did not stop/roll back when `from.withdraw(50000)` returned `false`.
- (b) The failed/refused withdrawal scenario (when `from` has insufficient funds) is missing; the return value of `withdraw(5000)` (message **3**) decides whether the transfer proceeds or is refused.

## Step 4

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant S as service: TransferService
    participant From as from: Wallet
    participant To as to: Wallet
    User->>S: transfer(from, to, 5000)
    S->>From: withdraw(5000)
    From-->>S: accepted?
    alt withdrawal accepted
        S->>To: deposit(5000)
        To-->>S: accepted?
        create participant T as transfer: Transfer
        S->>T: new Transfer(from, to, 5000)
        S-->>User: transfer
    else withdrawal refused
        S-->>User: undefined
    end
```

## Step 4 — Question 3

TypeScript error: `t1 is possibly undefined.` (and similarly for `t2 is possibly undefined.`). Changing the return type of `transfer` to `Transfer | undefined` means the caller might receive `undefined`, so calling `.describe()` directly without optional chaining is unsafe under strict mode.

## Step 5 — Prediction 2

```text
Awa → Moussa: 5000 FCFA
15000 8000
undefined
15000 8000
```

## Step 5 — Question 4

1. `to.deposit(amount)`
2. `from.withdraw(amount)`
3. `new Transfer(from, to, amount)` (when both succeed)

Compared to Step 4, `deposit(amount)` moved **before** `withdraw(amount)`. That brings back the Step 3 problem where money can be deposited into the recipient wallet even if the sender's withdrawal fails (leaving funds in an inconsistent state).

## Step 6 — Prediction 3

```text
2 1000
Water true
Electricity false
Internet true
```

## Step 6

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant P as payer: BillPayer
    participant W as wallet: Wallet
    participant B as bill: Bill
    User->>P: payAll(wallet, bills)
    loop for each bill in bills
        P->>B: getAmount()
        B-->>P: amount
        P->>W: withdraw(amount)
        W-->>P: paid?
        opt withdrawal succeeded
            P->>B: markPaid()
        end
    end
    P-->>User: count
```

## Step 6 — Question 5

- (a) I used `opt` because there is only an optional action when `withdraw` succeeds and no `else` branch when it fails.
- (b) I did not draw a return arrow for `markPaid()` because its return type is `void` and the caller does not use any return value.

## Step 7

| Diagram | Message | Receiver's class | Method in `transfer.ts`, with its return type |
|---|---|---|---|
| Step 4 | `withdraw(5000)` | `Wallet` | `withdraw(amount: number): boolean` |
| Step 4 | `deposit(5000)` | `Wallet` | `deposit(amount: number): boolean` |
| Step 6 | `getAmount()` | `Bill` | `getAmount(): number` |
| Step 6 | `withdraw(amount)` | `Wallet` | `withdraw(amount: number): boolean` |
| Step 6 | `markPaid()` | `Bill` | `markPaid(): void` |

```mermaid
classDiagram
    class TransferService {
        +transfer(from: Wallet, to: Wallet, amount: number) Transfer
    }
    class BillPayer {
        +payAll(wallet: Wallet, bills: Bill[]) number
    }
    class Wallet {
        -owner: string
        -balance: number
        +withdraw(amount: number) boolean
        +deposit(amount: number) boolean
    }
    class Bill {
        -label: string
        -amount: number
        -paid: boolean
        +getAmount() number
        +markPaid() void
    }
    class Transfer {
        -from: Wallet
        -to: Wallet
        -amount: number
        +describe() string
    }

    TransferService ..> Wallet : uses
    TransferService ..> Transfer : creates
    BillPayer ..> Wallet : uses
    BillPayer ..> Bill : uses
    Transfer "0..*" --> "1" Wallet : from
    Transfer "0..*" --> "1" Wallet : to
```

## Part C — working diagram

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant S as service: CashOutService
    participant A as agent: Agent
    participant F as fees: FeePolicy
    participant C as customer: Wallet
    participant N as notifier: Notifier
    participant R as receipt: Receipt
    User->>S: cashOut(customer, agent, amount)
    S->>A: isOpen()
    A-->>S: open?
    alt agent is open
        S->>F: computeFee(amount)
        F-->>S: fee
        S->>C: withdraw(amount + fee)
        C-->>S: paid?
        alt withdrawal succeeded
            S->>A: receiveCash(amount)
            opt amount >= 100000
                S-)N: sendSms(customerName, message)
            end
            create participant R as receipt: Receipt
            S->>R: new Receipt(customer, agent, amount, fee)
            S-->>User: receipt
        else withdrawal refused
            S-->>User: undefined
        end
    else agent is closed
        S-->>User: undefined
    end
```

## Part C — first draft

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant S as service: CashOutService
    participant A as agent: Agent
    participant F as fees: FeePolicy
    participant C as customer: Wallet
    participant N as notifier: Notifier
    participant R as receipt: Receipt
    User->>S: cashOut(customer, agent, amount)
    S->>A: isOpen()
    A-->>S: open?
    alt agent is open
        S->>F: computeFee(amount)
        F-->>S: fee
        S->>C: withdraw(amount + fee)
        C-->>S: paid?
        alt withdrawal succeeded
            S->>A: receiveCash(amount)
            opt amount >= 100000
                S-)N: sendSms(customerName, message)
            end
            create participant R as receipt: Receipt
            S->>R: new Receipt(customer, agent, amount, fee)
            S-->>User: receipt
        else withdrawal refused
            S-->>User: undefined
        end
    else agent is closed
        S-->>User: undefined
    end
```

## Part C — final

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant S as service: CashOutService
    participant A as agent: Agent
    participant F as fees: FeePolicy
    participant C as customer: Wallet
    participant N as notifier: Notifier
    participant R as receipt: Receipt
    User->>S: cashOut(customer, agent, amount)
    S->>A: isOpen()
    A-->>S: open?
    alt agent is open
        S->>F: computeFee(amount)
        F-->>S: fee
        S->>C: withdraw(amount + fee)
        C-->>S: paid?
        alt withdrawal succeeded
            S->>A: receiveCash(amount)
            opt amount >= 100000
                S-)N: sendSms(customerName, message)
            end
            create participant R as receipt: Receipt
            S->>R: new Receipt(customer, agent, amount, fee)
            S-->>User: receipt
        else withdrawal refused
            S-->>User: undefined
        end
    else agent is closed
        S-->>User: undefined
    end
```

## Step 10 — Question 7

- (a) I kept the message order consistent with the diagram (`isOpen()` → `computeFee(amount)` → `withdraw(amount + fee)` → `receiveCash(amount)` → asynchronous `sendSms(...)` when `amount >= 100000` → `new Receipt(...)`) and checked that every branch returns `undefined` immediately when a check fails.
- (b)

```mermaid
classDiagram
    class CashOutService {
        -fees: FeePolicy
        -notifier: Notifier
        +cashOut(customer: Wallet, agent: Agent, amount: number) Receipt
    }
    class FeePolicy {
        +computeFee(amount: number) number
    }
    class Notifier {
        +sendSms(recipient: string, message: string) void
    }
    class Agent {
        -name: string
        -open: boolean
        -floatAmount: number
        +isOpen() boolean
        +receiveCash(amount: number) void
        +getFloat() number
    }
    class Wallet {
        -owner: string
        -balance: number
        +withdraw(amount: number) boolean
    }
    class Receipt {
        -customer: Wallet
        -agent: Agent
        -amount: number
        -fee: number
        +describe() string
    }

    CashOutService *-- FeePolicy : fees
    CashOutService *-- Notifier : notifier
    CashOutService ..> Agent : uses
    CashOutService ..> Wallet : uses
    CashOutService ..> Receipt : creates
```

- (c) In the fourth test line (`50000` FCFA when Awa has `28300` FCFA left), the last message sent before refusal is `withdraw(amount + fee)` (i.e. `withdraw(50500)`) on `customer: Wallet`, which returns `false`.
