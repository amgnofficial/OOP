## Step 1

```mermaid
classDiagram
    class Restaurant {
        -name: string
        -address: string
        +getName() string
    }
```

## Step 4

| Line | Will it be underlined in red? Which symbol in the diagrams of Steps 1 and 3 tells you? | The error message |
|---|---|---|
| (a) | Yes. `<<abstract>>` on `MenuItem` means it cannot be instantiated directly. | Cannot create an instance of an abstract class. |
| (b) | Yes. `#` before `category()` means protected visibility, accessible only inside `MenuItem` and its subclasses. | Property 'category' is protected and only accessible within class 'MenuItem' and its subclasses. |
| (c) | Yes. `-` before `name` means private visibility, accessible only inside `Customer`. | Property 'name' is private and only accessible within class 'Customer'. |

## Step 5

- (a) Yes. Multiplicity `0..*` at the `Order` end means a customer can have zero or more orders.
- (b) No. Multiplicity `1` at the `Customer` end means each order belongs to exactly one customer.
- (c) Yes. Multiplicity `0..*` at the `OrderLine` end means a `MenuItem` can be referenced by zero or more order lines.
- (d) No. Multiplicity `1` at the `MenuItem` end means each order line refers to exactly one menu item.

## Step 6

If an order only kept a list of `MenuItem`s without `OrderLine`, there would be no clean place to store per-item attributes like `quantity` (or item-specific notes) without duplicating `MenuItem` entries or mutating shared menu items.

## Step 7

Composition (`*--`) is used between `Order` and `OrderLine` because an `Order` owns its lines and they have no meaning/lifecycle outside that order, whereas `OrderLine` only references a shared `MenuItem` (association `-->`) that exists independently in the menu.

## Step 8

- (a) No, the code is not wrong. The association `Customer "1" -- "0..*" Order` only requires `Order` to hold a reference to `Customer` (navigability from `Order` to `Customer` is enough to model the link unless bidirectional navigation is needed).
- (b) Neither is strictly wrong as a starting state vs. valid state, or the diagram can be seen as slightly loose about an empty draft order. A clean fix is to change the multiplicity at the `OrderLine` end from `1..*` to `0..*` in the diagram (since a newly created order starts with 0 lines before `addLine` is called).

## Part B diagram

```mermaid
classDiagram
    class Trackable {
        <<interface>>
        +location() string
    }
    class Courier {
        -name: string
        -position: string
        +getName() string
        +moveTo(place: string) void
        +location() string
    }
    class DeliveryBike {
        -plate: string
        -gpsFix: string
        +location() string
    }
    class DeliveryZone {
        -name: string
        -couriers: Courier[]
        +getName() string
        +addCourier(courier: Courier) void
        +removeCourier(courier: Courier) boolean
        +firstAvailable() Courier
    }
    class Dispatcher {
        +assign(orderRef: string, zone: DeliveryZone) string
    }
    Trackable <|.. Courier : realizes
    Trackable <|.. DeliveryBike : realizes
    DeliveryZone "1" o-- "0..*" Courier : has
    Dispatcher ..> DeliveryZone : uses
    Dispatcher ..> Courier : uses
```

## Step 10 — Prediction 2

```text
Moussa
undefined Moussa Médina
```

## Step 10 — Question 5

`plateau.removeCourier(moussa); medina.addCourier(moussa);` and `console.log(plateau.firstAvailable()?.getName(), medina.firstAvailable()?.getName(), ...)` show that a courier is not destroyed when removed from `plateau` and can be moved to `medina` and still exist independently. Composition would imply exclusive ownership and destruction/lifecycle tie to a single container.

## Step 11 — Question 6

`Dispatcher` would need a field/attribute storing a `DeliveryZone` (e.g., `private zone: DeliveryZone` initialized in a constructor or kept as state) rather than only receiving `zone: DeliveryZone` as a method parameter.

## Step 12 — Question 7

| Relationship | Line number in `dispatch.ts` | That line of code |
|---|---|---|
| `Courier` realizes `Trackable` | 5 | `class Courier implements Trackable {` |
| `DeliveryBike` realizes `Trackable` | 28 | `class DeliveryBike implements Trackable {` |
| `DeliveryZone` aggregates `Courier` | 43 | `private couriers: Courier[] = [];` |
| `Dispatcher` depends on `DeliveryZone` | 70 | `assign(orderRef: string, zone: DeliveryZone): string \| undefined {` |
| `Dispatcher` depends on `Courier` | 73 | `return `${courier.getName()} takes ${orderRef} in${zone.getName()}`;` |

## Step 13 — Prediction 3

```text
6500 6500
26500 26500
```

## Step 13 — Checkpoint 13

Both `order` and `copy` pointed to the exact same `OrderLine` object instance in memory, so mutating its quantity through `order.getLines()[0].changeQuantity(10)` updated that shared object seen by `copy`.

## Step 14 — Question 8

The rule that each `OrderLine` belongs to a single owning `Order` (composition) is broken: `getLines()` exposes internal `OrderLine` instances outside `Order`, and `addExistingLine()` lets another `Order` insert an already-existing `OrderLine` belonging to another order.

## Step 16 — Question 9

The **is-a** (and **substitution**) test fails first: a `Courier` is not a kind of `Customer` (you cannot substitute a `Courier` wherever a `Customer` is expected in order placement logic, and a courier's name/phone is staff/dispatch data rather than customer identity). Instead, extract a shared helper/value object or interface (such as `ContactInfo` / `Person` or separate fields) and keep `Customer` and `Courier` as distinct types.

## Step 17 — Question 10

```mermaid
classDiagram
    direction LR
    class PromoCalculator
    class Order
    class Menu
    class MenuSection
    class MenuItem
    class Restaurant
    class Courier

    PromoCalculator ..> Order : uses
    Menu "1" *-- "1..*" MenuSection : contains
    MenuSection "0..*" o-- "0..*" MenuItem : lists
    Restaurant "0..*" o-- "0..*" Courier : works with
```

| # | Relationship | Reason, in one sentence |
|---|---|---|
| 1 | Dependency (`..>`) | `PromoCalculator.apply` takes an `Order` as a parameter to compute a discount without storing it as a field. |
| 2 | Composition (`*--`) | `Menu` creates `MenuSection`s and sections have no meaning or existence outside their `Menu`. |
| 3 | Aggregation (`o--`) | `MenuSection` groups `MenuItem`s, while items like `Bissap` exist independently and can appear in multiple sections. |
| 4 | Aggregation (`o--`) | A `Restaurant` has couriers and couriers can work across multiple restaurants independently. |

## Part E — working diagram

```mermaid
classDiagram
    direction TB
    class Vehicle {
        <<abstract>>
        -plateNumber: string
        -seatingCapacity: number
        +insuranceExpiry() Date
    }
    class Minibus {
        -fixedRoute: string
        +insuranceExpiry() Date
    }
    class Taxi {
        -farePerKm: number
        +insuranceExpiry() Date
    }
    class Route {
        -name: string
    }
    class Stop {
        -name: string
    }
    class Driver {
        -name: string
        -licenceNumber: string
        +insuranceExpiry() Date
    }
    class Trip {
        -date: Date
    }
    class Ticket {
        -number: string
        -price: number
    }
    class FareCalculator {
        +computeFare(route: Route, stopsTravelled: number) number
    }
    class Insurable {
        <<interface>>
        +insuranceExpiry() Date
    }

    Vehicle <|-- Minibus
    Vehicle <|-- Taxi
    Insurable <|.. Vehicle
    Insurable <|.. Driver

    Minibus "0..*" -- "1" Route : serves
    Trip "0..*" -- "1" Driver : records
    Trip "0..*" -- "1" Vehicle : records
    Trip "0..*" -- "1" Route : records

    Trip "1" *-- "0..*" Ticket : issues
    Route "1" o-- "0..*" Stop : ordered stops
    FareCalculator ..> Route : uses
```

## Part E — first draft

```mermaid
classDiagram
    direction TB
    class Vehicle {
        <<abstract>>
        -plateNumber: string
        -seatingCapacity: number
        +insuranceExpiry() Date
    }
    class Minibus {
        -fixedRoute: string
        +insuranceExpiry() Date
    }
    class Taxi {
        -farePerKm: number
        +insuranceExpiry() Date
    }
    class Route {
        -name: string
    }
    class Stop {
        -name: string
    }
    class Driver {
        -name: string
        -licenceNumber: string
        +insuranceExpiry() Date
    }
    class Trip {
        -date: Date
    }
    class Ticket {
        -number: string
        -price: number
    }
    class FareCalculator {
        +computeFare(route: Route, stopsTravelled: number) number
    }
    class Insurable {
        <<interface>>
        +insuranceExpiry() Date
    }

    Vehicle <|-- Minibus
    Vehicle <|-- Taxi
    Insurable <|.. Vehicle
    Insurable <|.. Driver

    Minibus "0..*" -- "1" Route : serves
    Trip "0..*" -- "1" Driver : records
    Trip "0..*" -- "1" Vehicle : records
    Trip "0..*" -- "1" Route : records

    Trip "1" *-- "0..*" Ticket : issues
    Route "1" o-- "0..*" Stop : ordered stops
    FareCalculator ..> Route : uses
```

## Part E — final

```mermaid
classDiagram
    direction TB
    class Vehicle {
        <<abstract>>
        -plateNumber: string
        -seatingCapacity: number
        +insuranceExpiry() Date
    }
    class Minibus {
        -fixedRoute: string
        +insuranceExpiry() Date
    }
    class Taxi {
        -farePerKm: number
        +insuranceExpiry() Date
    }
    class Route {
        -name: string
    }
    class Stop {
        -name: string
    }
    class Driver {
        -name: string
        -licenceNumber: string
        +insuranceExpiry() Date
    }
    class Trip {
        -date: Date
    }
    class Ticket {
        -number: string
        -price: number
    }
    class FareCalculator {
        +computeFare(route: Route, stopsTravelled: number) number
    }
    class Insurable {
        <<interface>>
        +insuranceExpiry() Date
    }

    Vehicle <|-- Minibus
    Vehicle <|-- Taxi
    Insurable <|.. Vehicle
    Insurable <|.. Driver

    Minibus "0..*" -- "1" Route : serves
    Trip "0..*" -- "1" Driver : records
    Trip "0..*" -- "1" Vehicle : records
    Trip "0..*" -- "1" Route : records

    Trip "1" *-- "0..*" Ticket : issues
    Route "1" o-- "0..*" Stop : ordered stops
    FareCalculator ..> Route : uses
```

| Classes | Relationship | Requirement sentence that justifies it |
|---|---|---|
| `Minibus`, `Vehicle` | Generalization | "Each vehicle is either a minibus (which serves one fixed route) or a taxi (which has a fare per kilometre)." |
| `Taxi`, `Vehicle` | Generalization | "Each vehicle is either a minibus (which serves one fixed route) or a taxi (which has a fare per kilometre)." |
| `Vehicle`, `Insurable` | Realization | "Vehicles and drivers must both be able to report insuranceExpiry(): Date." |
| `Driver`, `Insurable` | Realization | "Vehicles and drivers must both be able to report insuranceExpiry(): Date." |
| `Minibus`, `Route` | Association | "Each vehicle is either a minibus (which serves one fixed route)..." |
| `Trip`, `Driver` | Association | "A trip records a date, the driver, the vehicle and the route. A driver makes many trips..." |
| `Trip`, `Vehicle` | Association | "A trip records a date, the driver, the vehicle and the route. ...and so does a vehicle." |
| `Trip`, `Route` | Association | "A trip records a date, the driver, the vehicle and the route." |
| `Trip`, `Ticket` | Composition | "A ticket has a number and a price, belongs to exactly one trip, and means nothing without it." |
| `Route`, `Stop` | Aggregation | "A route has a name and an ordered list of stops. The same stop, for example Colobane, is used by several routes." |
| `FareCalculator`, `Route` | Dependency | "A fare calculator computes a ticket price from a route and a number of stops travelled. It keeps nothing." |

- (a) Choosing between aggregation and association/composition for `Route` and `Stop` was the trickiest because a route has an ordered sequence of stops, yet stops are shared across multiple routes so aggregation (`o--`) fits best rather than composition.
- (b) Verified that `Vehicle` is abstract (`<<abstract>>`), `Insurable` is realized by both `Vehicle` and `Driver` without a common superclass, `Ticket` is composed inside `Trip` (`1 *-- 0..*`), and `FareCalculator` has a dependency (`..>`) on `Route` without holding state.