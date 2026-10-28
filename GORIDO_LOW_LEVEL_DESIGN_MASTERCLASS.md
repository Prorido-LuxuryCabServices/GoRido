<link rel="stylesheet" href="./gorido_docs_style.css">

# 🚗 Gorido Low-Level Design (LLD) Masterclass & System Architecture Blueprint

> **Language**: Hinglish (Professional Technical & Engineering Mix)  
> **Target Audience**: Software Engineers, Technical Interview Candidates, LLD Examiners & System Architects  
> **Core Repository**: `Hussain-2025/Gorido` (`c:\Users\SKY\Desktop\CarRental-fullstack-main`)  
> **Companion Stylesheet**: [`gorido_docs_style.css`](./gorido_docs_style.css)  
> **Standalone Interactive HTML Portal**: [`gorido_lld_masterclass.html`](./gorido_lld_masterclass.html)

---

## 📌 Master Table of Contents

1. [Executive Overview: What is LLD & Why It Filters Software Engineers](#1-executive-overview-what-is-lld--why-it-filters-software-engineers)
2. [Gorido Codebase Deep Audit (LLD Perspective)](#2-gorido-codebase-deep-audit-lld-perspective)
   - 2.1 [Subsystems, Monoliths & Modules](#21-subsystems-monoliths--modules)
   - 2.2 [Execution Flow & Sequence Diagram](#22-execution-flow--sequence-diagram)
   - 2.3 [Top 8 Real LLD Interview Questions on Gorido](#23-top-8-real-lld-interview-questions-on-gorido)
3. [Foundational OOP & System Modeling](#3-foundational-oop--system-modeling)
   - 3.1 [Concept 1: LLD vs HLD vs System Design](#31-concept-1-lld-vs-hld-vs-system-design)
   - 3.2 [Concept 2: Classes, Objects, Attributes, Methods & Memory Lifecycle (Stack vs Heap)](#32-concept-2-classes-objects-attributes-methods--memory-lifecycle)
   - 3.3 [Concept 3: Procedural Programming vs Object-Oriented Programming (Bundling State & Behavior)](#33-concept-3-procedural-programming-vs-object-oriented-programming)
   - 3.4 [Concept 4: Encapsulation & Data Hiding (Access Modifiers & Invariants)](#34-concept-4-encapsulation--data-hiding)
   - 3.5 [Concept 5: Abstraction & Pure Interfaces (Virtual Functions in C++)](#35-concept-5-abstraction--pure-interfaces)
4. [Object Relationships & Structural Architecture](#4-object-relationships--structural-architecture)
   - 4.1 [Concept 6: Object Relationships (Association, Aggregation, Composition, Dependency)](#41-concept-6-object-relationships)
   - 4.2 [Concept 7: Inheritance vs Composition ("Favor Composition Over Inheritance")](#42-concept-7-inheritance-vs-composition)
   - 4.3 [Concept 8: Coupling, Cohesion, Separation of Concerns & Modularity](#43-concept-8-coupling-cohesion-separation-of-concerns--modularity)
5. [SOLID Principles Masterclass](#5-solid-principles-masterclass)
   - 5.1 [Concept 9: Single Responsibility Principle (SRP) & Open-Closed Principle (OCP)](#51-concept-9-single-responsibility-principle-srp--open-closed-principle-ocp)
   - 5.2 [Concept 10: Liskov Substitution (LSP), Interface Segregation (ISP) & Dependency Inversion (DIP)](#52-concept-10-liskov-substitution-lsp-interface-segregation-isp--dependency-inversion-dip)
6. [Visual Modeling & UML Diagrams](#6-visual-modeling--uml-diagrams)
   - 6.1 [Concept 11: UML Mastery (Class Diagrams, Sequence Diagrams, State Transition Diagrams)](#61-concept-11-uml-mastery-class-sequence--state-diagrams)
7. [Gang of Four (GoF) Design Patterns Masterclass](#7-gang-of-four-gof-design-patterns-masterclass)
   - 7.1 [Concept 12.1: Singleton Pattern (Thread-Safe Meyers' Singleton in C++)](#71-concept-121-singleton-pattern)
   - 7.2 [Concept 12.2: Factory Method Pattern (Decoupling Concrete Instantiations)](#72-concept-122-factory-method-pattern)
   - 7.3 [Concept 13.1: Adapter Pattern (Incompatible Interfaces Translator)](#73-concept-131-adapter-pattern)
   - 7.4 [Concept 13.2: Decorator Pattern (Dynamic Feature & Add-on Augmentation)](#74-concept-132-decorator-pattern)
   - 7.5 [Concept 14.1: Strategy Pattern (Interchangeable Fare & Calculation Algorithms)](#75-concept-141-strategy-pattern)
   - 7.6 [Concept 14.2: Observer Pattern (Publish-Subscribe for Decoupled Notifications)](#76-concept-142-observer-pattern)
8. [Production Engineering & Concurrency](#8-production-engineering--concurrency)
   - 8.1 [Concept 15: Concurrency Safety, Race Conditions & The Double Booking Problem](#81-concept-15-concurrency-safety-race-conditions--the-double-booking-problem)
9. [Complete LLD Interview Problem: Design a Car Rental System](#9-complete-lld-interview-problem-design-a-car-rental-system)
   - 9.1 [Step 1: Clarify Requirements](#step-1-clarify-requirements)
   - 9.2 [Step 2: Identify Actors and Entities](#step-2-identify-actors-and-entities)
   - 9.3 [Step 3: Define Classes & Responsibilities](#step-3-define-classes--responsibilities)
   - 9.4 [Step 4: Establish Relationships](#step-4-establish-relationships)
   - 9.5 [Step 5: UML Class Diagram](#step-5-uml-class-diagram)
   - 9.6 [Step 6: Sequence Diagram (Trip Reservation Flow)](#step-6-sequence-diagram-trip-reservation-flow)
   - 9.7 [Step 7: Complete Production C++ Implementation](#step-7-complete-production-c-implementation)
   - 9.8 [Step 8: Execution Walkthrough & Output Trace](#step-8-execution-walkthrough--output-trace)
   - 9.9 [Step 9: Edge Cases (Concurrency, Mutex, Cancellation Release)](#step-9-edge-cases)
   - 9.10 [Step 10: 2-Minute Spoken Defense Script](#step-10-2-minute-spoken-defense-script)
10. [Master Revision Matrix & Interview Cheat-Sheet](#10-master-revision-matrix--interview-cheat-sheet)

---

# 1. Executive Overview: What is LLD & Why It Filters Software Engineers

Low-Level Design (LLD) software interviews ka sabse definitive filter hota hai. Interviewer sirf syntax check nahi karta—woh yeh dekhta hai ki **kya candidate scalable, decoupled, clean aur maintainable code likhna aur defend karna jaanta hai ya nahi**.

- **High-Level Design (HLD)** batata hai ki system ke macro components (Load Balancers, Microservices, Caching clusters, Databases) kya honge.
- **Low-Level Design (LLD)** batata hai ki ek single process / server ke andar jo code chalega, uske **Classes, Interfaces, Methods, Attributes, aur Design Patterns** kaise arrange honge taaki code change-resilient aur unit-testable rahe.

---

# 2. Gorido Codebase Deep Audit (LLD Perspective)

### 2.1 Subsystems, Monoliths & Modules

Aapka actual full-stack project (`CarRental-fullstack-main`) layered MERN stack par based hai:

```
CarRental-fullstack-main/
│
├── client/                     # Frontend (React 19 + Vite + Context API)
│   ├── src/context/AppContext.jsx   # Global client state (Booking Draft, User, Cars)
│   └── src/pages/                   # UI Views (Home, Cars, Booking, MyBookings)
│
└── server/                     # Backend (Node.js + Express 5 + MongoDB Atlas)
    ├── server.js               # Entry point, Security (Helmet, CORS, Rate Limiters)
    ├── models/                 # Mongoose Schemas (Booking.js, Car.js, PricingRule.js)
    ├── controllers/            # Monolithic Controllers (bookingController.js, pricingController.js)
    ├── services/               # Background Integrations (crmSync.js, captureService.js)
    └── utils/                  # Domain Helpers (invoiceGenerator.js, emailService.js, gstUtils.js)
```

#### Core LLD Subsystems:
1. **Inventory & Availability Engine**: [`bookingController.js: checkAvailability`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/server/controllers/bookingController.js#L12-L26).
2. **Dynamic Pricing Engine**: [`pricingController.js: computeFareBreakdown`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/server/controllers/pricingController.js#L34-L161).
3. **Booking Lifecycle State Machine**: [`Booking.js: status & paymentStatus`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/server/models/Booking.js#L95-L132).
4. **Payment Gateway Integration**: [`paymentController.js: Razorpay Order & Webhooks`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/server/controllers/paymentController.js).
5. **Decoupled Event Side-Effects**: Nodemailer Email, PDFKit Invoice generation, Zoho CRM synchronization.

---

### 2.2 Execution Flow & Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    actor Customer as User / Client App
    participant Route as Express Router (/api/bookings)
    participant Ctrl as bookingController.js
    participant Price as pricingController.js
    participant DB as MongoDB (Models: Car, Booking)
    participant Pay as paymentController.js
    participant Ext as Razorpay Gateway
    participant Async as Async Pipeline (Email, PDF, CRM)

    Customer->>Route: POST /api/bookings/create (tripDetails, carId)
    Route->>Ctrl: createBooking(req, res)
    Ctrl->>DB: checkAvailability(carId, pickupDate, returnDate)
    DB-->>Ctrl: Available (true)
    Ctrl->>Price: computeFareBreakdown(...)
    Price-->>Ctrl: fareBreakdown (baseFare, tax, totalPayable)
    Ctrl->>DB: Booking.create({ status: "pending", fareBreakdown })
    DB-->>Ctrl: newBooking Object
    Ctrl-->>Customer: { success: true, bookingId }

    Customer->>Pay: POST /api/payment/create-order { bookingId }
    Pay->>Ext: razorpay.orders.create({ amount, receipt })
    Ext-->>Pay: { order_id: "order_xyz" }
    Pay-->>Customer: { order: "order_xyz" }

    Customer->>Ext: Completes UPI / NetBanking
    Ext-->>Customer: { razorpay_payment_id, signature }

    Customer->>Pay: POST /api/payment/verify-payment { orderId, paymentId, signature }
    Pay->>Pay: crypto.createHmac("sha256").digest("hex") === signature
    Pay->>DB: Booking.findByIdAndUpdate(status: "confirmed", paymentStatus: "paid")
    Pay-->>Customer: { success: true, verified: true }

    Pay-)Async: Fire-and-forget: Email Voucher + PDF Invoice + Zoho CRM Sync
```

---

### 2.3 Top 8 Real LLD Interview Questions on Gorido

1. **The Double Booking Concurrency Defect**: In `bookingController.js`, `checkAvailability()` is queried via `Booking.find(...)` before `Booking.create(...)`. How do you protect against TOCTOU (Time-of-Check to Time-of-Use) race conditions when 100 concurrent requests reserve the same vehicle?
2. **Strategy Pattern Refactor**: `pricingController.js` branches using procedural `if-else` blocks for Airport, Outstation, and Hourly rentals. How do you refactor this to the Strategy Pattern so new vehicle categories don't violate OCP?
3. **State Machine Lifecycle Enforcement**: `Booking.js` uses string enums for statuses. How do you implement a formal State Machine so a `cancelled` booking cannot be illegally updated to `completed`?
4. **Payment Gateway Abstraction**: `paymentController.js` currently hardcodes Razorpay despite the schema declaring PhonePe and GPay enums. How do you design an extensible Factory + Adapter architecture?
5. **Decomposing the Monolithic Controller**: `bookingController.js` exceeds 660 lines and violates SRP by handling HTTP parsing, DB mutations, tax calculation, PDF invoicing, CRM synchronization, and email dispatch. How do you decompose this into a clean 3-tier Layered Architecture?
6. **Observer Pattern for Post-Payment Side Effects**: If Zoho CRM API hangs, should booking confirmation fail? How do you implement an event-driven pub-sub pipeline to decouple secondary integrations?
7. **Inventory Representation (Inheritance vs Composition)**: `Car.js` uses a flat schema where physical car specs are mingled with 6 commercial pricing packages. How do you decompose this using Composition?
8. **DTO & Validation Boundaries**: How do you prevent clients from sending tampered fare amounts or negative passenger counts using class-validator / schema invariants?

---

# 3. Foundational OOP & System Modeling

---

## 3.1: Concept 1: LLD vs HLD vs System Design

### A. Simple Definition (Aasan Hinglish Mein)
- **High-Level Design (HLD)**: System ka macro architecture (Servers, Databases, Load Balancers, Caches, Microservices).
- **Low-Level Design (LLD)**: Ek single process ke andar code ki internal structure (Classes, Methods, Interfaces, Design Patterns, Memory Layout).

### B. Real-Life Analogy
- **HLD**: Ghar ka master civil architecture (Kahan bedroom hoga, kahan water tank hogi).
- **LLD**: Interior plumber aur carpenter ka blueprint (Pipes ka diameter, door hinge ka load capacity, independent cutoff valves).

### C. Why Do We Need It?
Bina LLD ke direct coding start karne se **God Classes**, tight coupling, zero testability, aur regression bugs create hote hain jahan ek discount rule badalne se payment gateway crash ho jata hai.

### D. Step-by-Step Working
Requirements Clarification ➔ Entity Identification ➔ Contract/Interface Definition ➔ Object Relationships ➔ SOLID Principles ➔ UML Diagrams ➔ Compilable Code.

### E. Visual Explanation
```mermaid
graph TD
    subgraph HLD["HIGH LEVEL DESIGN (Cloud Infrastructure)"]
        Client["React App"] --> Nginx["Nginx Reverse Proxy"]
        Nginx --> Express["Express.js Server Cluster"]
        Express --> Mongo[("MongoDB Atlas")]
        Express --> Razorpay["Razorpay API"]
    end

    subgraph LLD["LOW LEVEL DESIGN (Inside Server Process)"]
        BookingCtrl["BookingController"] --> IPricing["«interface» IPricingStrategy"]
        IPricing <|.. AirportPricing["AirportPricingStrategy"]
        IPricing <|.. OutstationPricing["OutstationPricingStrategy"]
        BookingCtrl --> IPay["«interface» IPaymentGateway"]
        IPay <|.. RzpAdapter["RazorpayAdapter"]
    end
```

### F. C++ Code Example
```cpp
#include <iostream>
#include <memory>

class IPricingStrategy {
public:
    virtual ~IPricingStrategy() = default;
    virtual double calculateFare(double km) const = 0;
};

class AirportPricingStrategy : public IPricingStrategy {
public:
    double calculateFare(double km) const override {
        return km <= 50.0 ? 3800.0 : 3800.0 + ((km - 50.0) * 23.0);
    }
};

int main() {
    std::shared_ptr<IPricingStrategy> strategy = std::make_shared<AirportPricingStrategy>();
    std::cout << "Fare for 65 km: Rs. " << strategy->calculateFare(65.0) << std::endl;
    return 0;
}
```

### G. What Happens Without This Concept?
Monster `if-else` spaghetti code jahan har naya trip format poore codebase ko modify karne par majboor karta hai.

### H. Common Confusions
- *Confusion*: Kya LLD sirf design patterns ka naam hai?
- *Reality*: Nahi! LLD ka goal hai simplicity, separation of concerns aur testability. Unnecessary patterns use karna overengineering hai.

### I. Interview-Ready Answer
> **English**: *"High-Level Design outlines system scalability and distributed component topologies, whereas Low-Level Design defines module-level class diagrams, contracts, and design patterns to ensure high cohesion, loose coupling, and unit testability."*  
> **Hinglish**: *"HLD servers aur databases ki baat karta hai, jabki LLD classes, interfaces, aur patterns ko design karta hai taaki code robust aur testable bane."*

### J. Quick Revision
- HLD = Scale & Macro blocks; LLD = Code structure & Micro contracts.
- Common mistake: Jumping straight to coding without identifying entities and edge cases.
- Practice: ATM system ke core entities identify karo.

### Project Application (GoRido)
- **Actual File**: [`server/controllers/bookingController.js: lines 123-161`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/server/controllers/bookingController.js#L123-L161).
- **Code Evidence**: Controller branches using `if (serviceType === "airport_transfer")` vs `else` for general fares.
- **Improved Design**: Abstract pricing into `IPricingStrategy` so new trip formats plug in without modifying controller code.

---

## 3.2: Concept 2: Classes, Objects, Attributes, Methods & Memory Lifecycle

### A. Simple Definition
- **Class**: Blueprint / Template (Car ka engineering diagram; takes zero RAM until instantiated).
- **Object**: Us blueprint se bana physical instance (`Toyota Fortuner, HR-26-XXXX`).
- **Attributes**: State / Properties (`fuelLevel = 45L`, `isAvailable = true`).
- **Methods**: Behavior / Operations (`accelerate()`, `calculateFare()`).
- **Constructor**: Initialization routine jo object ko valid initial state deta hai.

### B. Real-Life Analogy
Bank account opening form (Class) vs Rahul ka real bank account with Account #100452 (Object).

### C. Why Do We Need It?
Without classes, parallel arrays ya global variables maintain karne padte hain jo desynchronization aur memory leaks create karte hain.

### D. Step-by-Step Memory Lifecycle
- **Stack Allocation**: `Car localCar;` -> Fast, automatically popped when leaving scope (RAII).
- **Heap Allocation**: `auto heapCar = std::make_unique<Car>();` -> Pointer stack par, actual object heap par.

### E. Visual Explanation
```
        STACK MEMORY                               HEAP MEMORY
+----------------------------+             +----------------------------------+
| main() Frame:              |             |                                  |
| [ stackCar (local) ]       |             |  [ Heap Car Object via unique_ptr]
| [ ptrCar (8-byte pointer) ]=============>|    - brand: "Toyota Innova"      |
+----------------------------+             +----------------------------------+
```

### F. C++ Code Example
```cpp
#include <iostream>
#include <memory>
#include <string>

class VehicleFleet {
private:
    std::string plate;
    double odometer;
public:
    VehicleFleet(std::string p, double odo) : plate(p), odometer(odo) {
        std::cout << "[CONSTRUCTOR] " << plate << " initialized.\n";
    }
    ~VehicleFleet() {
        std::cout << "[DESTRUCTOR] " << plate << " destroyed.\n";
    }
    void recordTrip(double km) {
        if (km > 0) odometer += km;
    }
    void print() const {
        std::cout << "Vehicle: " << plate << " | Odo: " << odometer << " km\n";
    }
};

int main() {
    {
        VehicleFleet stackCar("DL-01-A-100", 12000.0);
        stackCar.recordTrip(150.0);
        stackCar.print();
    } // stackCar auto-destroyed here
    return 0;
}
```

### G. What Happens Without It?
Procedural data corruption jahan ek variable delete hua lekin dusra memory mein bacha reh gaya.

### H. Common Confusions
- *Confusion*: Kya constructor memory allocate karta hai?
- *Reality*: Nahi! OS/Runtime memory reserve karta hai; constructor sirf allocated memory mein initial values populate karta hai.

### I. Interview-Ready Answer
> **English**: *"A class defines the contract and memory layout of an entity, while an object is a concrete runtime instance. Managing object lifecycles via RAII guarantees deterministic resource cleanup."*  
> **Hinglish**: *"Class ek blueprint hoti hai aur object uska live memory instance. RAII follow karne se memory leaks eliminate ho jaate hain."*

### J. Quick Revision
- Methods .text segment mein rehte hain; har object sirf apne instance variables store karta hai.
- Common mistake: Making attributes public, destroying encapsulation.

### Project Application (GoRido)
- **Actual File**: [`server/models/Car.js`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/server/models/Car.js).
- **Evidence**: `carSchema` acts as the class definition, and `carSchema.pre("save")` acts as a pre-commit invariant hook to sync `isAvailable` with `isAvaliable`.

---

## 3.3: Concept 3: Procedural Programming vs Object-Oriented Programming

### A. Simple Definition
- **Procedural (POP)**: Functions alag, Data alag. Data open aur vulnerable hota hai; koi bhi function data corrupt kar sakta hai.
- **Object-Oriented (OOP)**: Data (State) aur Functions (Behavior) ko ek capsule (Class) mein pack kiya jata hai taaki business rules hamesha guard rahein.

### B. Real-Life Analogy
Roadside Dhaba (Customer kitchen mein ghus kar gas stove chala sakta hai) vs 5-Star Restaurant (Kitchen strictly private; customer interacts only via Waiter interface).

### C. Why Do We Need It?
In procedural code, cancellation rules can be bypassed by simply doing `booking.status = 'cancelled'` without deducting cancellation fees or releasing car locks.

### D. Step-by-Step Working
`booking.cancel("Flight Delayed")` encapsulates:
1. Verify state invariant (cannot cancel completed trip).
2. Deduct cancellation penalty from advance.
3. Release vehicle hold atomically.

### E. Visual Explanation
```
PROCEDURAL (Unprotected Shared Data):
[ Func 1 ] ──┬──> [ GLOBAL RAW DATA ] <── [ Func 2 ] (High risk of corruption)

OBJECT-ORIENTED (Encapsulated Autonomous Unit):
+-------------------------------+
|       Object: Booking         |
|  - private status: confirmed  |
|  + cancelTrip(reason)         | <── Invariant checked before mutation!
+-------------------------------+
```

### F. C++ Code Example
```cpp
#include <iostream>
#include <string>

class RentalBooking {
private:
    std::string id;
    std::string status;
    double advancePaid;
public:
    RentalBooking(std::string bid, double adv) : id(bid), advancePaid(adv), status("confirmed") {}

    bool cancel(double& refundAmount) {
        if (status != "confirmed") return false;
        status = "cancelled";
        refundAmount = advancePaid * 0.80; // 20% penalty rule
        return true;
    }
};

int main() {
    RentalBooking b("BK-10", 1000.0);
    double refund = 0;
    b.cancel(refund);
    std::cout << "Refund Issued: Rs. " << refund << std::endl;
    return 0;
}
```

### G. What Happens Without It?
Leaked business invariants across 15 different controller files.

### H. Common Confusions
- *Confusion*: Kya utility functions ko bhi class mein wrap karna chahiye?
- *Reality*: Pure stateless functions (math, hashing) procedural/functional hi hone chahiye; unhe dummy class mein wrap karna overengineering hai.

### I. Interview-Ready Answer
> **English**: *"Procedural code separates passive data structures from active procedures, leading to leaked invariants. OOP encapsulates state and operations together, ensuring domain business rules are strictly enforced."*

### Project Application (GoRido)
- **Actual File**: [`server/controllers/bookingController.js: lines 450-480`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/server/controllers/bookingController.js).
- **Limitation**: Currently follows procedural transaction scripts (`booking.status = "cancelled"; await booking.save()`).
- **Improvement**: Move cancellation invariants into Mongoose Schema Instance Methods (`bookingSchema.methods.cancelWithRefund()`).

---

## 3.4: Concept 4: Encapsulation & Data Hiding

### A. Simple Definition
Data attributes ko private rakhna aur bahar ki duniya ko access sirf strictly validated methods (Getters/Setters/Mutators) ke through dena.

### B. Real-Life Analogy
Car Fuel Tank & Fuel Injector. Customer direct injection pipe ko chhed nahi sakta; woh sirf fuel nozzle se petrol bhar sakta hai (`refuel(litres)`), jo check karta hai tank overflow na ho.

### C. Why Do We Need It?
Without encapsulation, client code can set `booking.distanceKm = -500` or `booking.price = 0`, corrupting financial ledgers.

### D. Step-by-Step Working & Access Modifiers
- `private`: Only inside the class.
- `protected`: Inside the class and derived child classes.
- `public`: Open to external world.

### E. Visual Explanation
```
+------------------------------------------------------+
|                   CLASS: Booking                     |
|  [ PRIVATE VAULT ]                                   |
|    - double baseFare;                                |
|    - double maxDiscountCap = 10.0;                   |
|  [ PUBLIC GATEWAYS ]                                 |
|    + applyCoupon(code) <--- Validates discount cap!  |
|    + getPayableAmount() const <--- Read-only access  |
+------------------------------------------------------+
```

### F. C++ Code Example
```cpp
#include <iostream>
#include <stdexcept>

class BookingAccount {
private:
    double totalFare;
    double amountCollected;
public:
    BookingAccount(double fare) : totalFare(fare), amountCollected(0) {
        if (fare <= 0) throw std::invalid_argument("Fare must be positive!");
    }
    void recordPayment(double amount) {
        if (amount <= 0 || amountCollected + amount > totalFare) {
            std::cout << "[ERROR] Invalid payment amount!\n";
            return;
        }
        amountCollected += amount;
        std::cout << "[SUCCESS] Paid: Rs. " << amount 
                  << " | Due: Rs. " << (totalFare - amountCollected) << "\n";
    }
};

int main() {
    BookingAccount acc(5000.0);
    acc.recordPayment(1000.0);
    acc.recordPayment(-500.0); // Safely rejected!
    return 0;
}
```

### G. What Happens Without It?
Broken class invariants and implementation lock-in.

### H. Common Confusions
- *Confusion*: Kya har variable ka Getter aur Setter banana chahiye?
- *Reality*: Nahi! Blindly get/set banana encapsulation ko destroy kar deta hai. Sirf wahi methods do jo domain business operations represent karte hon.

### I. Interview-Ready Answer
> **English**: *"Encapsulation establishes boundaries around object state, preventing unauthorized mutations and ensuring class invariants remain mathematically valid throughout runtime execution."*

### Project Application (GoRido)
- **Actual File**: [`server/controllers/pricingController.js: line 10`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/server/controllers/pricingController.js#L10).
- **Evidence**: `const MAX_COUPON_PERCENT = 10;` is encapsulated in backend logic to prevent client-side discount manipulation.

---

## 3.5: Concept 5: Abstraction & Pure Interfaces

### A. Simple Definition
- **Abstraction**: Complex background details ko chhipa kar user ko sirf zaroori interface dikhana (WHAT it does vs HOW it does it).
- **Interface**: Pure abstract contract jo batata hai ki class ko kaunse methods implement karne hi honge.

### B. Real-Life Analogy
Car ka Foot Brake Pedal. Driver pedal dabata hai car ruk jaati hai. Andar hydraulic brake fluid ka pressure kaise badha, ABS pump kaise chala—yeh driver se completely abstracted hai.

### C. Why Do We Need It?
Agar controller direct Razorpay SDK ke method names call karega, toh kal PhonePe ya Stripe add karne par poora controller code rewrite karna padega.

### D. Step-by-Step VTable Internals
C++ mein abstract class with `virtual void method() = 0` runtime polymorphism ke liye **VTable (Virtual Table)** aur hidden **`vptr` (Virtual Pointer)** generate karti hai.

### E. Visual Explanation
```mermaid
classDiagram
    class IPaymentGateway {
        <<interface>>
        +createOrder(double amount)* String
        +verifySignature(String orderId, String sig)* bool
    }
    class RazorpayGateway {
        +createOrder(double amount) String
        +verifySignature(String orderId, String sig) bool
    }
    class PhonePeGateway {
        +createOrder(double amount) String
        +verifySignature(String orderId, String sig) bool
    }
    IPaymentGateway <|.. RazorpayGateway : implements
    IPaymentGateway <|.. PhonePeGateway : implements
```

### F. C++ Code Example
```cpp
#include <iostream>
#include <memory>

class IPaymentGateway {
public:
    virtual ~IPaymentGateway() = default;
    virtual std::string createOrder(double amount) = 0;
};

class RazorpayGateway : public IPaymentGateway {
public:
    std::string createOrder(double amount) override {
        std::cout << "[RAZORPAY API] Order created for Rs. " << amount << "\n";
        return "rzp_order_123";
    }
};

int main() {
    std::shared_ptr<IPaymentGateway> gateway = std::make_shared<RazorpayGateway>();
    gateway->createOrder(3800.0);
    return 0;
}
```

### G. What Happens Without It?
Tight coupling to a single 3rd-party vendor.

### H. Common Confusions
- *Confusion*: Abstract Class vs Interface mein kya difference hai?
- *Reality*: Interface ke paas koi member variables nahi hote aur saare methods pure virtual hote hain. Abstract class ke paas common state aur concrete utility methods ho sakte hain.

### I. Interview-Ready Answer
> **English**: *"Abstraction hides implementation details behind interfaces. In C++, pure abstract classes achieve dynamic dispatch via VTables, decoupling consumers from volatile low-level implementations."*

### Project Application (GoRido)
- **Actual File**: [`server/controllers/paymentController.js: lines 69-71`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/server/controllers/paymentController.js#L69-L71).
- **Limitation**: Hardcoded check `if (gateway !== "razorpay")` rejects other options.
- **Improvement**: Introduce `IPaymentGateway` interface to dynamically support PhonePe and OpenBook.

---

# 4. Object Relationships & Structural Architecture

---

## 4.1: Concept 6: Object Relationships (Association, Aggregation, Composition, Dependency)

### A. Simple Definition
- **Dependency ("Uses-A")**: Temporary method-scope connection (Method parameter).
- **Association ("Has-A")**: General relationship with independent lifecycles.
- **Aggregation ("Has-A Weak")**: Whole-part relationship jahan child parent ke marne ke baad bhi zinda rehta hai (Car & Driver).
- **Composition ("Part-Of Strong")**: Whole-part relationship jahan child ka wajood parent ke bina impossible hai (Car & Engine).

### B. Real-Life Analogy
- **Composition**: Car & built-in Engine (Car scrap hui, toh engine bhi crush ho gaya).
- **Aggregation**: Car & Driver (Car crash ho gayi, toh Driver bahar nikal kar dusri car chala sakta hai).
- **Dependency**: Car & Petrol Pump Swipe Machine (Sirf 10 second ke payment ke liye use hoti hai).

### C. Why Do We Need It?
Database mein agar Aggregation ko galat samajh kar `CASCADE DELETE` laga diya, toh booking delete hone par company ka Car record ya Driver record database se delete ho jayega!

### D. UML Master Notation
- Dependency: `- - - >` (Dashed arrow)
- Association: `──────>` (Solid arrow)
- Aggregation: `◇─────` (Hollow diamond at container)
- Composition: `◆─────` (Solid diamond at container)

### E. Visual Explanation
```mermaid
classDiagram
    direction LR
    Car *-- Engine : Composition (◆ Strong)
    Car o-- Driver : Aggregation (◇ Weak)
    Car ..> GPSDevice : Dependency (- - > Temporary)
```

### F. C++ Code Example
```cpp
#include <iostream>
#include <memory>
#include <string>

class Driver {
public:
    std::string name;
    Driver(std::string n) : name(n) {}
    ~Driver() { std::cout << "[DRIVER DESTROYED] " << name << "\n"; }
};

class Engine {
public:
    ~Engine() { std::cout << "[ENGINE DESTROYED] Melted for scrap.\n"; }
};

class Car {
private:
    Engine engine; // COMPOSITION: Lifetime bound to Car
    std::shared_ptr<Driver> driver; // AGGREGATION: Injected reference
public:
    Car(std::shared_ptr<Driver> d) : driver(d) {
        std::cout << "[CAR CREATED]\n";
    }
    ~Car() { std::cout << "[CAR DESTROYED]\n"; }
};

int main() {
    auto d = std::make_shared<Driver>("Ramesh");
    {
        Car c(d);
    } // c destroyed: Engine dies, but Driver Ramesh SURVIVES!
    std::cout << "Driver " << d->name << " is still alive!\n";
    return 0;
}
```

### G. What Happens Without It?
Dangling pointers and unintended cascading database deletes.

### H. Common Confusions
- *Confusion*: Aggregation aur Composition code mein kaise dikhte hain?
- *Reality*: Composition mein child object by-value hold hota hai (`Engine engine;`). Aggregation mein pointer ya smart pointer hold hota hai (`shared_ptr<Driver>`).

### I. Interview-Ready Answer
> **English**: *"Aggregation represents a weak whole-part relationship where components exist independently. Composition represents strong ownership where child lifecycles are strictly coupled to the container."*

### Project Application (GoRido)
- **Actual File**: [`server/models/Booking.js`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/server/models/Booking.js).
- **Evidence**:
  - `car: { type: ObjectId, ref: "Car" }` is **Aggregation** (Car lives independently of Booking).
  - `fareBreakdown: { baseFare, totalPayable }` is **Composition** (Embedded sub-document destroyed if Booking is deleted).

---

## 4.2: Concept 7: Inheritance vs Composition ("Favor Composition Over Inheritance")

### A. Simple Definition
- **Inheritance ("Is-A")**: Child parent se code inherit karta hai (Compile-time coupling).
- **Composition ("Has-A")**: Classes chhote reusable components ko apne andar embed karti hain (Runtime flexibility).
- **Golden Rule**: *"Favor Object Composition over Class Inheritance."*

### B. Real-Life Analogy
Smartphone making: Har naye feature ke liye nayi phone class inherit karne ke badle (CameraPhone, GPSPhone), modular chips plug-in karo (`CellularRadio` + `CameraSensor` + `GPSModule`).

### C. Why Do We Need It?
- **Fragile Base Class Problem**: Base class ka ek function badla toh 15 derived classes silent crash hone lagti hain.
- **Class Explosion**: 3 car types × 3 fuel types = 9 alag classes banani padengi! Composition se sirf 1 Car class aur interchangeable fuel strategy chahiye.

### D. Visual Explanation
```
INHERITANCE CLASS EXPLOSION (Rigid):
           Vehicle
         ┌────┴────┐
       Sedan      SUV
      ┌──┴──┐    ┌──┴──┐
    Petrol EV  Petrol EV (Combinatorial explosion!)

COMPOSITION (Modular):
+------------------------------------------+
|                 Vehicle                  |
|  - powertrain: IPowertrain (Petrol / EV) |
+------------------------------------------+
```

### E. C++ Code Example
```cpp
#include <iostream>
#include <memory>

class IPowertrain {
public:
    virtual ~IPowertrain() = default;
    virtual double getFuelCost(double km) const = 0;
};

class ElectricMotor : public IPowertrain {
public:
    double getFuelCost(double km) const override { return km * 2.5; }
};

class PetrolEngine : public IPowertrain {
public:
    double getFuelCost(double km) const override { return km * 8.5; }
};

class FleetCar {
private:
    std::shared_ptr<IPowertrain> motor;
public:
    FleetCar(std::shared_ptr<IPowertrain> m) : motor(m) {}
    void setMotor(std::shared_ptr<IPowertrain> m) { motor = m; }
    double cost(double km) const { return motor->getFuelCost(km); }
};

int main() {
    auto ev = std::make_shared<ElectricMotor>();
    FleetCar car(ev);
    std::cout << "EV Cost for 100km: Rs. " << car.cost(100) << std::endl;
    return 0;
}
```

### F. When SHOULD You Still Use Inheritance?
Jab undisputed unchanging "IS-A" relation ho aur child strictly Liskov Substitution Principle conform kare.

### G. Interview-Ready Answer
> **English**: *"Inheritance introduces rigid compile-time coupling and breaks encapsulation. Composition promotes loose coupling, eliminates class hierarchy explosion, and allows behaviors to be swapped dynamically at runtime."*

### Project Application (GoRido)
- **Actual File**: [`server/models/Car.js`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/server/models/Car.js).
- **Limitation**: Flat schema stores 15+ rate fields inside every car record.
- **Improvement**: Compose `Car` entity with independent `PricingPolicy` components.

---

## 4.3: Concept 8: Coupling, Cohesion, Separation of Concerns & Modularity

### A. Simple Definition
- **High Cohesion (Good)**: Class sirf apne ek specific kaam par focused hai (e.g., `InvoiceGenerator` sirf PDF render karta hai).
- **Loose Coupling (Good)**: Modules aapas mein kam se kam dependent hain aur interfaces ke through interact karte hain.
- **Separation of Concerns (SoC)**: Presentation, Business Logic, aur Data Persistence ko distinct layers mein todna.

### B. Real-Life Analogy
One-Man Band (ek hi aadmi guitar bhi bajaye, drum bhi mare, gaana bhi gaaye -> if leg cramps, whole concert fails) vs Professional Symphony Orchestra (drummer focuses on drums; swappable without stopping the concert).

### C. Visual Explanation
```
TIGHT COUPLING (Spaghetti):
[ UI ] ───> [ Direct MongoDB Queries ] ───> [ Direct Razorpay SDK ]

CLEAN LAYERED SEPARATION:
[ UI View ] ──> [ Controller ] ──> [ Service Layer ] ──> [ Repository Layer ]
```

### D. C++ Code Example
```cpp
#include <iostream>
#include <memory>

class INotifier {
public:
    virtual ~INotifier() = default;
    virtual void send(const std::string& msg) = 0;
};

class EmailNotifier : public INotifier {
public:
    void send(const std::string& msg) override {
        std::cout << "[EMAIL DISPATCH] " << msg << std::endl;
    }
};

class BookingService {
private:
    std::shared_ptr<INotifier> notifier;
public:
    BookingService(std::shared_ptr<INotifier> n) : notifier(n) {}
    void confirm() {
        notifier->send("Your GoRido cab is confirmed!");
    }
};

int main() {
    auto mail = std::make_shared<EmailNotifier>();
    BookingService service(mail);
    service.confirm();
    return 0;
}
```

### E. Interview-Ready Answer
> **English**: *"High cohesion ensures a class fulfills a singular responsibility. Loose coupling ensures interacting classes depend on abstractions, enabling independent refactoring and isolated unit test mocking."*

### Project Application (GoRido)
- **Actual File**: [`server/controllers/bookingController.js`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/server/controllers/bookingController.js).
- **Analysis**: Low cohesion because it mingles HTTP parsing, DB mutations, invoice generation, Zoho CRM synchronization, and email sending in one 660-line file.

---

# 5. SOLID Principles Masterclass

---

## 5.1: Concept 9: Single Responsibility Principle (SRP) & Open-Closed Principle (OCP)

### A. SRP: "One Class = One Reason to Change"
- **Analogy**: Hospital Doctor vs Accountant vs Janitor.
- **Violation**: Ek hi class fare calculate kare, PDF banaye, aur MongoDB query execute kare.
- **Fix**: `BookingEntity` (Domain rules), `BookingRepository` (Database), `InvoiceGenerator` (PDF export).

### B. OCP: "Open for Extension, Closed for Modification"
- **Analogy**: Electric Wall Socket (Closed for modification, open for extension via standard 3-pin plugs).
- **Violation**: Every new promo requires adding an `else-if` branch inside `calculateDiscount()`.
- **Fix**: Strategy Pattern with `IDiscountStrategy` derived classes.

### C. C++ Code Example (OCP Refactoring)
```cpp
#include <iostream>
#include <memory>

class IDiscountStrategy {
public:
    virtual ~IDiscountStrategy() = default;
    virtual double getDiscount(double fare) const = 0;
};

class FlatDiscount : public IDiscountStrategy {
public:
    double getDiscount(double fare) const override { return 300.0; }
};

class PercentageDiscount : public IDiscountStrategy {
public:
    double getDiscount(double fare) const override { return fare * 0.10; }
};

class FareEngine {
public:
    double compute(double base, const IDiscountStrategy& strategy) const {
        return base - strategy.getDiscount(base);
    }
};

int main() {
    FareEngine engine;
    PercentageDiscount promo10;
    std::cout << "Net Fare: Rs. " << engine.compute(5000.0, promo10) << std::endl;
    return 0;
}
```

### Project Application (GoRido)
- **Actual File**: [`server/controllers/bookingController.js: lines 102-104`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/server/controllers/bookingController.js#L102-L104).
- **Evidence**: Hardcoded service checks violate both SRP and OCP.

---

## 5.2: Concept 10: Liskov Substitution (LSP), Interface Segregation (ISP) & Dependency Inversion (DIP)

### A. LSP: "Subtypes Must Honor Base Contracts"
- **Analogy**: Rubber Duck inheriting from `Duck` and throwing an exception on `fly()`.
- **C++ Rule**: Child classes must not throw unexpected exceptions for base class virtual methods.

### B. ISP: "No Client Forced to Depend on Unused Interfaces"
- **Analogy**: Pure Veg restaurant forced to implement a 50-page non-veg menu.
- **Fix**: Split fat interfaces into lean role interfaces (`IFlightTrackable`, `IWeddingDecoratable`).

### C. DIP: "Depend on Abstractions, Not Details"
- **Analogy**: Laptop uses universal USB Type-C port rather than a hardwired wall charger.
- **Fix**: Inject `IPaymentGateway` interface into controllers rather than calling `new Razorpay()`.

### D. C++ Code Example (DIP in Action)
```cpp
#include <iostream>
#include <memory>

class IStorageEngine {
public:
    virtual ~IStorageEngine() = default;
    virtual void save(const std::string& data) = 0;
};

class CloudS3Storage : public IStorageEngine {
public:
    void save(const std::string& data) override {
        std::cout << "[S3] Uploaded: " << data << "\n";
    }
};

class InvoiceManager {
private:
    std::shared_ptr<IStorageEngine> storage;
public:
    InvoiceManager(std::shared_ptr<IStorageEngine> s) : storage(s) {}
    void archive(std::string inv) { storage->save(inv); }
};

int main() {
    auto s3 = std::make_shared<CloudS3Storage>();
    InvoiceManager mgr(s3);
    mgr.archive("INV-2026-001");
    return 0;
}
```

### Project Application (GoRido)
- **Actual File**: [`server/controllers/paymentController.js: line 17`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/server/controllers/paymentController.js#L17) calls `new Razorpay({ key_id, key_secret })`, directly violating DIP.
- **Actual File**: [`server/models/Booking.js`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/server/models/Booking.js) forces `airportEntryFee` and `flightNumber` on all non-airport trips, violating ISP at the schema level.

---

# 6. Visual Modeling & UML Diagrams

---

## 6.1: Concept 11: UML Mastery (Class, Sequence & State Diagrams)

### A. Simple Definition (Aasan Hinglish Mein)
UML software engineering ka universal drawing language hai jo static class hierarchies, dynamic runtime interactions, aur entity lifecycle transitions ko graphically document karta hai.

### B. The 3 Primary Diagrams Tested in Interviews
1. **Class Diagram (Static View)**: Classes, attributes, methods, visibility (`+`, `-`, `#`), aur relationships (`*--`, `o--`, `<|--`).
2. **Sequence Diagram (Dynamic Flow)**: Chronological message passing during a specific use case.
3. **State Machine Diagram (Lifecycle)**: Valid state transitions for domain entities.

### C. Visual Explanation 1: UML Class Diagram for GoRido
```mermaid
classDiagram
    class Booking {
        -String bookingId
        -BookingStatus status
        -FareBreakdown fare
        -Vehicle* vehicle
        +confirm() bool
        +cancel() bool
    }
    class Vehicle {
        -String plateNumber
        -bool isAvailable
        +reserve() void
        +release() void
    }
    class FareBreakdown {
        -double baseFare
        -double tax
        -double total
    }
    Booking o-- Vehicle : Aggregates (◇)
    Booking *-- FareBreakdown : Composes (◆)
```

### D. Visual Explanation 2: Sequence Diagram (Payment Verification Flow)
```mermaid
sequenceDiagram
    autonumber
    actor Customer as User / App
    participant Controller as bookingController
    participant BookingModel as Booking Entity
    participant Gateway as RazorpayGateway
    participant Notifier as emailService

    Customer->>Controller: POST /api/payment/verify { orderId, paymentId, signature }
    activate Controller
    Controller->>Gateway: verifySignature(orderId, signature)
    activate Gateway
    Gateway-->>Controller: true (Signature Verified)
    deactivate Gateway

    Controller->>BookingModel: updateStatus("confirmed", "paid")
    activate BookingModel
    BookingModel-->>Controller: Updated Booking Document
    deactivate BookingModel

    Controller-)Notifier: sendBookingConfirmationEmail(booking)
    Controller-->>Customer: 200 OK { success: true, bookingId }
    deactivate Controller
```

### E. Visual Explanation 3: State Machine Diagram (Booking Invariants)
```mermaid
stateDiagram-v2
    [*] --> Pending : Reservation Initiated
    Pending --> Confirmed : Payment Signature Verified
    Pending --> Cancelled : 30-min Hold Timeout
    Confirmed --> InProgress : Driver Dispatched & Trip Started
    Confirmed --> Cancelled : Customer Cancelled (20% fee)
    InProgress --> Completed : Odometer Signed & Trip Ended
    Completed --> [*]
    Cancelled --> [*] : Inventory Released
```

### F. Complete C++ Code Example (Validating the UML Class Model)
```cpp
#include <iostream>
#include <string>
#include <memory>

class FareBreakdown {
public:
    double baseFare;
    double taxAmount;
    double totalPayable;
    FareBreakdown(double base, double tax) 
        : baseFare(base), taxAmount(tax), totalPayable(base + tax) {}
};

class Vehicle {
private:
    std::string plate;
    bool isAvailable;
public:
    Vehicle(std::string p) : plate(p), isAvailable(true) {}
    void reserve() { isAvailable = false; }
    void release() { isAvailable = true; }
    bool checkAvailable() const { return isAvailable; }
    std::string getPlate() const { return plate; }
};

class Booking {
private:
    std::string id;
    std::string status;
    std::shared_ptr<Vehicle> assignedCar; // Aggregation (◇)
    FareBreakdown fare;                   // Composition (◆)
public:
    Booking(std::string bid, std::shared_ptr<Vehicle> v, double b, double t)
        : id(bid), status("pending"), assignedCar(v), fare(b, t) {
        if (assignedCar) assignedCar->reserve();
    }
    bool confirm() {
        if (status != "pending") return false;
        status = "confirmed";
        return true;
    }
    bool cancel() {
        if (status != "confirmed" && status != "pending") return false;
        status = "cancelled";
        if (assignedCar) assignedCar->release();
        return true;
    }
    void print() const {
        std::cout << "Booking: " << id << " | Status: " << status 
                  << " | Car: " << (assignedCar ? assignedCar->getPlate() : "None") 
                  << " | Total: Rs. " << fare.totalPayable << std::endl;
    }
};

int main() {
    auto car = std::make_shared<Vehicle>("DL-01-EXP-5544");
    Booking b1("BK-UML-001", car, 3500.0, 175.0);
    b1.print();
    b1.confirm();
    b1.cancel();
    std::cout << "Car Availability after cancellation: " 
              << (car->checkAvailable() ? "YES" : "NO") << std::endl;
    return 0;
}
```

---

# 7. Gang of Four (GoF) Design Patterns Masterclass

---

## 7.1: Concept 12.1: Singleton Pattern

### A. Simple Definition (Aasan Hinglish Mein)
Poori application ke andar kisi ek class ka **sirf aur sirf ek akela object (Single Instance)** banna chahiye, aur sabhi modules usi single object ko share karein (e.g., Database Connection Pool, Logger, Config Manager).

### B. Real-Life Analogy
President of a country: Desh mein hazaron ministers ho sakte hain lekin President ka office ek waqt par sirf ek hi vyakti hold karta hai.

### C. Why Do We Need It?
Agar database connection class Singleton na ho, toh 500 API calls 500 separate sockets open kar denge, leading to `Too Many Connections Error` and server crash.

### D. Visual Explanation
```mermaid
classDiagram
    class DatabaseConnectionPool {
        -static DatabaseConnectionPool instance
        -DatabaseConnectionPool()
        +static getInstance() DatabaseConnectionPool&
        +executeQuery(String sql) void
    }
```

### E. Complete C++ Code Example (Thread-Safe Meyers' Singleton)
```cpp
#include <iostream>
#include <string>
#include <thread>

class DatabaseConnectionPool {
private:
    std::string connectionURI;
    // Step 1: Private Constructor
    DatabaseConnectionPool() : connectionURI("mongodb+srv://gorido-cluster") {
        std::cout << "[SINGLETON] Connection pool instantiated.\n";
    }

public:
    // Step 2: Delete copy constructor and assignment operator
    DatabaseConnectionPool(const DatabaseConnectionPool&) = delete;
    DatabaseConnectionPool& operator=(const DatabaseConnectionPool&) = delete;

    // Step 3: Thread-safe Meyers' Singleton
    static DatabaseConnectionPool& getInstance() {
        static DatabaseConnectionPool instance; // Initialized once thread-safely
        return instance;
    }

    void executeQuery(const std::string& query) {
        std::cout << "[QUERY] Pool Address: " << this << " | Query: " << query << "\n";
    }
};

void runWorker(std::string name) {
    DatabaseConnectionPool& pool = DatabaseConnectionPool::getInstance();
    pool.executeQuery("SELECT * FROM cars FOR " + name);
}

int main() {
    std::thread t1(runWorker, "Thread A");
    std::thread t2(runWorker, "Thread B");
    t1.join();
    t2.join();
    return 0;
}
```

### Project Application (GoRido)
- **Actual File**: [`server/configs/db.js`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/server/configs/db.js).
- **Evidence**: Mongoose connection pool leverages V8's ES Module caching as a runtime Singleton.

---

## 7.2: Concept 12.2: Factory Method Pattern

### A. Simple Definition (Aasan Hinglish Mein)
Client ko direct `new LuxuryCar()` ya `new ElectricCar()` likhne ke jhanjhat se azaad karo. Ek central **Factory** ko segment ka naam do, aur Factory pre-configured object instantiate karke return karti hai.

### B. Real-Life Analogy
Car Dealership: Aap assembly line par khud engine assemble nahi karte; dealer se SUV maangte ho aur ready key mil jaati hai.

### C. Visual Explanation
```mermaid
classDiagram
    class IVehicle {
        <<interface>>
        +showDetails()* void
    }
    class StandardSedan { +showDetails() void }
    class LuxurySUV { +showDetails() void }
    class VehicleFactory {
        +static createVehicle(String segment) IVehicle*
    }
    IVehicle <|.. StandardSedan
    IVehicle <|.. LuxurySUV
    VehicleFactory ..> IVehicle : instantiates
```

### D. Complete C++ Code Example
```cpp
#include <iostream>
#include <memory>
#include <string>

class IVehicle {
public:
    virtual ~IVehicle() = default;
    virtual void showSpecs() const = 0;
};

class SedanVehicle : public IVehicle {
public:
    void showSpecs() const override {
        std::cout << "[VEHICLE] Sedan Dzire | 4 Seats | Luggage: 2 Bags\n";
    }
};

class LuxurySUVVehicle : public IVehicle {
public:
    void showSpecs() const override {
        std::cout << "[VEHICLE] Luxury SUV Innova Crysta | 7 Seats | Luggage: 4 Bags\n";
    }
};

class VehicleFactory {
public:
    static std::unique_ptr<IVehicle> createVehicle(const std::string& segment) {
        if (segment == "sedan") return std::make_unique<SedanVehicle>();
        if (segment == "suv") return std::make_unique<LuxurySUVVehicle>();
        throw std::invalid_argument("Unknown vehicle segment!");
    }
};

int main() {
    auto v1 = VehicleFactory::createVehicle("sedan");
    v1->showSpecs();
    auto v2 = VehicleFactory::createVehicle("suv");
    v2->showSpecs();
    return 0;
}
```

---

## 7.3: Concept 13.1: Adapter Pattern

### A. Simple Definition (Aasan Hinglish Mein)
Incompatible interfaces ke beech **Translator / Wrapper** khada karna taaki bina unka code change kiye do modules seamlessly aapas mein baat kar sakein.

### B. Real-Life Analogy
International travel plug adapter: Indian 3-pin plug ko American 2-pin flat socket ke sath bridge karta hai.

### C. Visual Explanation
```mermaid
classDiagram
    class IPaymentGateway {
        <<interface>>
        +pay(double rupees)* bool
    }
    class BankSDKAdapter {
        -LegacyBankSDK* sdk
        +pay(double rupees) bool
    }
    class LegacyBankSDK {
        +transferPaise(long paise) int
    }
    IPaymentGateway <|.. BankSDKAdapter
    BankSDKAdapter o--> LegacyBankSDK : wraps & translates
```

### D. Complete C++ Code Example
```cpp
#include <iostream>
#include <memory>
#include <string>

class IPaymentGateway {
public:
    virtual ~IPaymentGateway() = default;
    virtual bool pay(double rupees) = 0;
};

// 3rd-party incompatible SDK
class LegacyBankSDK {
public:
    int transferPaise(long paise) {
        std::cout << "[3rd-PARTY BANK] Debited Paise: " << paise 
                  << " (" << (paise / 100.0) << " Rupees)\n";
        return 200;
    }
};

// Adapter translating Rupees to Paise
class BankSDKAdapter : public IPaymentGateway {
private:
    std::shared_ptr<LegacyBankSDK> sdk;
public:
    BankSDKAdapter(std::shared_ptr<LegacyBankSDK> s) : sdk(s) {}
    bool pay(double rupees) override {
        long paise = static_cast<long>(rupees * 100.0);
        return sdk->transferPaise(paise) == 200;
    }
};

int main() {
    auto bank = std::make_shared<LegacyBankSDK>();
    auto adapter = std::make_shared<BankSDKAdapter>(bank);
    adapter->pay(3800.50);
    return 0;
}
```

### Project Application (GoRido)
- **Actual File**: [`server/services/crmSync.js`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/server/services/crmSync.js).
- **Evidence**: Translates GoRido's internal Booking schema into Zoho CRM v2 REST API payload format.

---

## 7.4: Concept 13.2: Decorator Pattern

### A. Simple Definition (Aasan Hinglish Mein)
Subclassing explosion kiye bina kisi base object ke upar **dynamically naye features ya add-ons ki layers chadhana** (like onion layers).

### B. Real-Life Analogy
Pizza Toppings: Plain Margherita pizza ke upar Extra Cheese (+Rs. 50), Black Olives (+Rs. 40), aur Paneer (+Rs. 60) add karna without creating 20 pizza factory classes.

### C. Visual Explanation
```mermaid
classDiagram
    class IRentalPackage {
        <<interface>>
        +getCost()* double
    }
    class BaseRental { +getCost() double }
    class AddonDecorator {
        #IRentalPackage* pkg
        +getCost() double
    }
    class FlowerDecorAddon { +getCost() double }
    class PetFriendlyAddon { +getCost() double }
    IRentalPackage <|.. BaseRental
    IRentalPackage <|.. AddonDecorator
    AddonDecorator o--> IRentalPackage : wraps
    AddonDecorator <|-- FlowerDecorAddon
    AddonDecorator <|-- PetFriendlyAddon
```

### D. Complete C++ Code Example
```cpp
#include <iostream>
#include <memory>
#include <string>

class IRentalPackage {
public:
    virtual ~IRentalPackage() = default;
    virtual std::string getDesc() const = 0;
    virtual double getCost() const = 0;
};

class BaseRental : public IRentalPackage {
public:
    std::string getDesc() const override { return "Base Dzire Rental"; }
    double getCost() const override { return 3800.0; }
};

class RentalDecorator : public IRentalPackage {
protected:
    std::shared_ptr<IRentalPackage> inner;
public:
    RentalDecorator(std::shared_ptr<IRentalPackage> p) : inner(p) {}
    std::string getDesc() const override { return inner->getDesc(); }
    double getCost() const override { return inner->getCost(); }
};

class FlowerAddon : public RentalDecorator {
public:
    FlowerAddon(std::shared_ptr<IRentalPackage> p) : RentalDecorator(p) {}
    std::string getDesc() const override { return inner->getDesc() + " + [Floral Decor]"; }
    double getCost() const override { return inner->getCost() + 1500.0; }
};

class PetAddon : public RentalDecorator {
public:
    PetAddon(std::shared_ptr<IRentalPackage> p) : RentalDecorator(p) {}
    std::string getDesc() const override { return inner->getDesc() + " + [Pet Sanitization]"; }
    double getCost() const override { return inner->getCost() + 600.0; }
};

int main() {
    std::shared_ptr<IRentalPackage> booking = std::make_shared<BaseRental>();
    booking = std::make_shared<FlowerAddon>(booking);
    booking = std::make_shared<PetAddon>(booking);
    std::cout << booking->getDesc() << " | Total: Rs. " << booking->getCost() << std::endl;
    return 0;
}
```

---

## 7.5: Concept 14.1: Strategy Pattern

### A. Simple Definition (Aasan Hinglish Mein)
Ek hi operation ke multiple algorithms (Airport vs Outstation pricing) ko alag-alag interchangeable classes mein encapsulate karna taaki bina `if-else` branching ke runtime par calculation logic swap ho sake.

### B. Real-Life Analogy
Google Maps transport modes: Car vs Train vs Flight route selection without modifying the map UI.

### C. Visual Explanation
```mermaid
classDiagram
    class FareEngine {
        -IFareStrategy* strategy
        +compute(TripDetails) double
    }
    class IFareStrategy {
        <<interface>>
        +calculate(TripDetails)* double
    }
    class AirportStrategy { +calculate(TripDetails) double }
    class OutstationStrategy { +calculate(TripDetails) double }
    FareEngine o--> IFareStrategy : delegates
    IFareStrategy <|.. AirportStrategy
    IFareStrategy <|.. OutstationStrategy
```

### D. Complete C++ Code Example
```cpp
#include <iostream>
#include <memory>
#include <algorithm>

struct Trip {
    double distanceKm;
    int days;
};

class IFareStrategy {
public:
    virtual ~IFareStrategy() = default;
    virtual double calculate(const Trip& t) const = 0;
};

class AirportStrategy : public IFareStrategy {
public:
    double calculate(const Trip& t) const override {
        double extraKm = std::max(0.0, t.distanceKm - 50.0);
        return 3800.0 + (extraKm * 23.0);
    }
};

class OutstationStrategy : public IFareStrategy {
public:
    double calculate(const Trip& t) const override {
        double billableKm = std::max(t.distanceKm, t.days * 250.0);
        return (billableKm * 18.0) + (t.days * 600.0);
    }
};

class FareEngine {
private:
    std::shared_ptr<IFareStrategy> strategy;
public:
    FareEngine(std::shared_ptr<IFareStrategy> s) : strategy(s) {}
    void setStrategy(std::shared_ptr<IFareStrategy> s) { strategy = s; }
    double execute(const Trip& t) const { return strategy->calculate(t); }
};

int main() {
    Trip t{120.0, 2};
    auto airport = std::make_shared<AirportStrategy>();
    FareEngine engine(airport);
    std::cout << "Airport Fare: Rs. " << engine.execute(t) << std::endl;

    auto outstation = std::make_shared<OutstationStrategy>();
    engine.setStrategy(outstation);
    std::cout << "Outstation Fare: Rs. " << engine.execute(t) << std::endl;
    return 0;
}
```

---

## 7.6: Concept 14.2: Observer Pattern

### A. Simple Definition (Aasan Hinglish Mein)
1-to-Many dependency jahan Subject ke state change hone par (Booking Confirmed) saare registered Observers (Email, PDF Invoice, Zoho CRM) automatically notify hote hain without tight coupling.

### B. Real-Life Analogy
YouTube channel subscribers: Video upload hone par sabhi subscribed users ko push notification mil jata hai.

### C. Visual Explanation
```mermaid
classDiagram
    class IBookingObserver {
        <<interface>>
        +onConfirmed(BookingId)* void
    }
    class BookingSubject {
        -vector~IBookingObserver*~ observers
        +attach(IBookingObserver*)
        +notify(BookingId)
    }
    class EmailObserver { +onConfirmed(BookingId) void }
    class InvoiceObserver { +onConfirmed(BookingId) void }
    BookingSubject o--> IBookingObserver : broadcasts
    IBookingObserver <|.. EmailObserver
    IBookingObserver <|.. InvoiceObserver
```

### D. Complete C++ Code Example
```cpp
#include <iostream>
#include <vector>
#include <memory>
#include <string>

class IBookingObserver {
public:
    virtual ~IBookingObserver() = default;
    virtual void onConfirmed(const std::string& bookingId) = 0;
};

class EmailObserver : public IBookingObserver {
public:
    void onConfirmed(const std::string& id) override {
        std::cout << "[OBSERVER - EMAIL] Dispatched voucher for " << id << "\n";
    }
};

class InvoiceObserver : public IBookingObserver {
public:
    void onConfirmed(const std::string& id) override {
        std::cout << "[OBSERVER - INVOICE] Generated PDF for " << id << "\n";
    }
};

class BookingSubject {
private:
    std::vector<std::shared_ptr<IBookingObserver>> observers;
public:
    void attach(std::shared_ptr<IBookingObserver> obs) { observers.push_back(obs); }
    void confirmBooking(const std::string& id) {
        std::cout << "[SUBJECT] Booking " << id << " payment confirmed!\n";
        for (const auto& o : observers) o->onConfirmed(id);
    }
};

int main() {
    BookingSubject subject;
    subject.attach(std::make_shared<EmailObserver>());
    subject.attach(std::make_shared<InvoiceObserver>());
    subject.confirmBooking("BK-9941");
    return 0;
}
```

---

# 8. Production Engineering & Concurrency

---

## 8.1: Concept 15: Concurrency Safety, Race Conditions & The Double Booking Problem

### A. The TOCTOU Race Condition in GoRido
In [`bookingController.js`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/server/controllers/bookingController.js#L12-L26), checking availability via `Booking.find()` and inserting via `Booking.create()` are two non-atomic operations. If two users check simultaneously, both receive `isAvailable: true` and double-book the same vehicle slot.

### B. Production Solutions
1. **Atomic Conditional Updates**: `Car.findOneAndUpdate({ _id: carId, isLocked: false }, { isLocked: true })`.
2. **Compound Unique Index**: `bookingSchema.index({ car: 1, pickupDate: 1, status: 1 }, { unique: true })`.
3. **In-Memory Mutex / Redis Distributed Lock (Redlock)**.

### C. Complete C++ Code Example (Repository Pattern + Thread-Safe Mutex Lock)
```cpp
#include <iostream>
#include <string>
#include <vector>
#include <memory>
#include <mutex>

struct BookingRecord {
    std::string bookingId;
    std::string carId;
    std::string date;
};

class IBookingRepository {
public:
    virtual ~IBookingRepository() = default;
    virtual bool isSlotAvailable(const std::string& carId, const std::string& date) = 0;
    virtual void save(const BookingRecord& r) = 0;
};

class ThreadSafeRepository : public IBookingRepository {
private:
    std::vector<BookingRecord> store;
    std::mutex mtx; // MUTEX: Guarantees Mutual Exclusion
public:
    bool isSlotAvailable(const std::string& carId, const std::string& date) override {
        std::lock_guard<std::mutex> lock(mtx);
        for (const auto& b : store) {
            if (b.carId == carId && b.date == date) return false;
        }
        return true;
    }
    void save(const BookingRecord& r) override {
        std::lock_guard<std::mutex> lock(mtx);
        store.push_back(r);
    }
};

int main() {
    auto repo = std::make_shared<ThreadSafeRepository>();
    std::cout << "Slot Available: " << (repo->isSlotAvailable("CAR-101", "2026-11-01") ? "YES" : "NO") << "\n";
    repo->save({"B1", "CAR-101", "2026-11-01"});
    std::cout << "Slot Available after booking: " << (repo->isSlotAvailable("CAR-101", "2026-11-01") ? "YES" : "NO") << "\n";
    return 0;
}
```

---

# 9. Complete LLD Interview Problem: Design a Car Rental System

---

### Step 1: Clarify Requirements
- **Functional**: Support Airport transfers, Outstation trips, and Local hourly rentals. Allow vehicle reservation, dynamic pricing, advance payment, and cancellations.
- **Non-Functional**: Concurrency safe (no double bookings), unit-testable, extensible pricing rules.

---

### Step 2: Identify Actors and Entities
- **Actors**: Customer, Fleet Manager, Driver.
- **Entities**: `Vehicle`, `Booking`, `FareBreakdown`, `IPricingStrategy`, `RentalSystemFacade`.

---

### Step 3: Define Classes & Responsibilities
- `Vehicle`: Manages physical state and atomic slot locking.
- `Booking`: Manages lifecycle states and fare breakdown.
- `IPricingStrategy`: Computes fare dynamically.
- `RentalSystemFacade`: Central orchestrator.

---

### Step 4: Establish Relationships
- `Booking` **Aggregates** `Vehicle` (`o--`).
- `Booking` **Composes** `FareBreakdown` (`*--`).
- `RentalSystemFacade` **Uses** `IPricingStrategy` (`..>`).

---

### Step 5: UML Class Diagram
```mermaid
classDiagram
    direction TB
    class RentalSystemFacade {
        -vector~Vehicle*~ fleet
        +bookRental(TripDetails) Booking
    }
    class Vehicle {
        -String plate
        -bool isAvailable
        +tryReserve() bool
        +release() void
    }
    class Booking {
        -String bookingId
        -BookingStatus status
        -FareBreakdown fare
        +confirm() bool
        +cancel() bool
    }
    class FareBreakdown {
        +double baseFare
        +double taxGST
        +double totalPayable
    }
    class IPricingStrategy {
        <<interface>>
        +computeFare(TripDetails)* double
    }
    RentalSystemFacade o--> Vehicle
    RentalSystemFacade o--> Booking
    Booking o-- Vehicle : aggregates
    Booking *-- FareBreakdown : composes
    RentalSystemFacade ..> IPricingStrategy : delegates
```

---

### Step 6: Sequence Diagram (Trip Reservation Flow)
```mermaid
sequenceDiagram
    autonumber
    actor User
    participant Facade as RentalSystemFacade
    participant Car as Vehicle Entity
    participant Strategy as IPricingStrategy
    participant Booking as Booking Entity

    User->>Facade: bookRental(tripDetails)
    Facade->>Car: tryReserve() (Atomic Mutex Lock)
    Car-->>Facade: Lock Granted (true)
    Facade->>Strategy: computeFare(tripDetails)
    Strategy-->>Facade: Total Fare: Rs. 15750
    Facade->>Booking: new Booking(car, fare)
    Booking-->>Facade: Booking Created (Pending)
    Facade-->>User: Reservation Confirmed (GR-901)
```

---

### Step 7: Complete Production C++ Implementation

```cpp
#include <iostream>
#include <string>
#include <vector>
#include <memory>
#include <map>
#include <algorithm>
#include <mutex>

enum class VehicleType { SEDAN, SUV, LUXURY, EV };
enum class BookingStatus { PENDING, CONFIRMED, COMPLETED, CANCELLED };

struct TripDetails {
    std::string serviceType; // "airport", "outstation"
    double distanceKm;
    int durationDays;
};

// ==========================================
// 1. VEHICLE ENTITY (With Mutex Concurrency Guard)
// ==========================================
class Vehicle {
private:
    std::string licensePlate;
    std::string model;
    VehicleType type;
    double pricePerKm;
    bool isAvailable;
    std::mutex vehicleMutex;

public:
    Vehicle(std::string plate, std::string mdl, VehicleType t, double rate)
        : licensePlate(plate), model(mdl), type(t), pricePerKm(rate), isAvailable(true) {}

    bool tryReserve() {
        std::lock_guard<std::mutex> lock(vehicleMutex);
        if (!isAvailable) return false;
        isAvailable = false;
        return true;
    }

    void release() {
        std::lock_guard<std::mutex> lock(vehicleMutex);
        isAvailable = true;
    }

    std::string getPlate() const { return licensePlate; }
    std::string getModel() const { return model; }
    double getRate() const { return pricePerKm; }
    bool checkAvailable() const { return isAvailable; }
};

// ==========================================
// 2. PRICING STRATEGY INTERFACE
// ==========================================
class IPricingStrategy {
public:
    virtual ~IPricingStrategy() = default;
    virtual double computeFare(const TripDetails& trip, double rate) const = 0;
};

class AirportPricingStrategy : public IPricingStrategy {
public:
    double computeFare(const TripDetails& trip, double rate) const override {
        double extraKm = std::max(0.0, trip.distanceKm - 50.0);
        return 3800.0 + (extraKm * rate);
    }
};

class OutstationPricingStrategy : public IPricingStrategy {
public:
    double computeFare(const TripDetails& trip, double rate) const override {
        double billedKm = std::max(trip.distanceKm, trip.durationDays * 250.0);
        return (billedKm * rate) + (trip.durationDays * 600.0);
    }
};

// ==========================================
// 3. FARE BREAKDOWN (Composition)
// ==========================================
class FareBreakdown {
public:
    double baseFare;
    double taxGST;
    double totalPayable;
    FareBreakdown(double base) : baseFare(base), taxGST(base * 0.05), totalPayable(base + taxGST) {}
};

// ==========================================
// 4. BOOKING ENTITY
// ==========================================
class Booking {
private:
    std::string bookingId;
    std::string customerName;
    std::shared_ptr<Vehicle> assignedVehicle;
    BookingStatus status;
    FareBreakdown fare;

public:
    Booking(std::string id, std::string customer, std::shared_ptr<Vehicle> car, double grossFare)
        : bookingId(id), customerName(customer), assignedVehicle(car), 
          status(BookingStatus::PENDING), fare(grossFare) {}

    bool confirm() {
        if (status != BookingStatus::PENDING) return false;
        status = BookingStatus::CONFIRMED;
        return true;
    }

    bool cancel() {
        if (status == BookingStatus::COMPLETED || status == BookingStatus::CANCELLED) return false;
        status = BookingStatus::CANCELLED;
        if (assignedVehicle) assignedVehicle->release();
        return true;
    }

    void print() const {
        std::cout << "Booking ID: " << bookingId << " | Customer: " << customerName 
                  << " | Vehicle: " << assignedVehicle->getModel() 
                  << " | Total: Rs. " << fare.totalPayable 
                  << " | Status: " << (status == BookingStatus::CONFIRMED ? "CONFIRMED" : "PENDING") << "\n";
    }
};

// ==========================================
// 5. SYSTEM FACADE
// ==========================================
class CarRentalSystem {
private:
    std::vector<std::shared_ptr<Vehicle>> fleet;
    std::map<std::string, std::shared_ptr<IPricingStrategy>> pricingStrategies;

public:
    CarRentalSystem() {
        pricingStrategies["airport"] = std::make_shared<AirportPricingStrategy>();
        pricingStrategies["outstation"] = std::make_shared<OutstationPricingStrategy>();
    }

    void addVehicle(std::shared_ptr<Vehicle> v) { fleet.push_back(v); }

    std::shared_ptr<Booking> book(std::string bId, std::string customer, std::string plate, TripDetails trip) {
        auto it = std::find_if(fleet.begin(), fleet.end(), [&](const auto& v) { return v->getPlate() == plate; });
        if (it == fleet.end()) return nullptr;

        std::shared_ptr<Vehicle> car = *it;
        if (!car->tryReserve()) {
            std::cout << "[CONCURRENCY ALERT] Vehicle " << plate << " is already locked/booked!\n";
            return nullptr;
        }

        double gross = pricingStrategies[trip.serviceType]->computeFare(trip, car->getRate());
        return std::make_shared<Booking>(bId, customer, car, gross);
    }
};

int main() {
    CarRentalSystem system;
    auto innova = std::make_shared<Vehicle>("DL-01-TA-1001", "Toyota Innova Crysta", VehicleType::SUV, 23.0);
    system.addVehicle(innova);

    // User 1 books Innova for outstation
    TripDetails t1{"outstation", 600.0, 2};
    auto b1 = system.book("GR-901", "Vikram Malhotra", "DL-01-TA-1001", t1);
    if (b1) {
        b1->confirm();
        b1->print();
    }

    // User 2 attempts concurrent booking for same Innova (Safely rejected!)
    TripDetails t2{"airport", 50.0, 1};
    auto b2 = system.book("GR-902", "Pooja Hegde", "DL-01-TA-1001", t2);

    // User 1 cancels -> Vehicle released
    b1->cancel();

    // User 2 retries -> Succeeds!
    auto b3 = system.book("GR-903", "Pooja Hegde", "DL-01-TA-1001", t2);
    if (b3) {
        b3->confirm();
        b3->print();
    }

    return 0;
}
```

### Step 8: Execution Walkthrough & Output Trace
```text
Booking ID: GR-901 | Customer: Vikram Malhotra | Vehicle: Toyota Innova Crysta | Total: Rs. 15750 | Status: CONFIRMED
[CONCURRENCY ALERT] Vehicle DL-01-TA-1001 is already locked/booked!
Booking ID: GR-903 | Customer: Pooja Hegde | Vehicle: Toyota Innova Crysta | Total: Rs. 3990 | Status: CONFIRMED
```

### Step 9: Edge Cases
- **Double Booking**: Mitigated via atomic mutex locks and conditional check-and-set.
- **Resource Cleanup on Cancellation**: Handled via `assignedVehicle->release()`.

### Step 10: 2-Minute Spoken Defense Script
> *"In this Car Rental design, I separated concerns across four pillars: Domain Entities own their lifecycle states; Object Relationships model vehicles via Aggregation and fare breakdowns via Composition; Behavioral algorithms leverage the Strategy Pattern following the Open-Closed Principle; and Concurrency safety is guaranteed by acquiring atomic mutex locks on vehicle inventory prior to persisting reservations."*

---

# 10. Master Revision Matrix & Interview Cheat-Sheet

| Concept / Pattern | Real-Life Analogy | Primary Problem Solved | Key Code Signifier |
| :--- | :--- | :--- | :--- |
| **Encapsulation** | Car Fuel Cap | Protects state invariants against illegal external tampering | `private:` variables with validated mutators |
| **Abstraction** | Car Brake Pedal | Hides complex background hydraulics behind minimal controls | `virtual void method() = 0` (Pure virtual) |
| **Aggregation** | Car & Driver | Independent whole-part lifetime (Driver survives car crash) | `std::shared_ptr<Component>` / Foreign ID ref |
| **Composition** | Car & Engine | Co-dependent whole-part lifetime (Engine dies with car) | Direct by-value member (`Component comp;`) |
| **SRP** | Hospital Specialist | Prevents divergent change across unrelated business actors | One class = One single responsibility |
| **OCP** | Wall Electric Plug | Allows new features without mutating tested production logic | Abstract base contract + Derived strategies |
| **LSP** | Rubber Duck | Ensures child subtypes don't break base polymorphic promises | Child honors base contracts without exceptions |
| **ISP** | Veg vs Non-Veg Menu| Eliminates bloated fat interfaces | Lean, focused role interfaces |
| **DIP** | USB Type-C Cable | Decouples high-level domain rules from volatile 3rd-party SDKs| Dependency Injection via interfaces |
| **Singleton** | President of Country| Centralizes connection pools and configuration state | Private constructor + Static `getInstance()` |
| **Factory Method** | Car Dealership | Centralizes object creation and decouples `new` operators | `VehicleFactory::create(segment)` |
| **Adapter** | Travel Plug Adapter| Translates incompatible 3rd-party SDK formats into domain API| Wrapper class translating function calls |
| **Decorator** | Pizza Toppings | Dynamically augments object behaviors without subclass explosion| Recursive component wrapping (`o--> Component`) |
| **Strategy** | Google Maps Routes | Encapsulates interchangeable algorithms without `if-else` hell| Injected `IFareStrategy` reference |
| **Observer** | YouTube Subscriber | Decouples 1-to-many event notifications (Email, PDF, CRM) | Subject broadcasts to registered subscribers |
