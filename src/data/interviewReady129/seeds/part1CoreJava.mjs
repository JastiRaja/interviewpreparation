/** @typedef {import('../makeConcept.ts').InterviewReadyEntry} InterviewReadyEntry */

/** @type {InterviewReadyEntry[]} */
export const PART1_CORE_JAVA = [
  {
    num: 1,
    title: "What are the four pillars of OOP?",
    summary:
      "OOP models software as objects. The four pillars are encapsulation, inheritance, polymorphism, and abstraction.",
    answer:
      "OOP stands for Object-Oriented Programming. It is a programming approach based on objects and classes. The four pillars are: (1) Encapsulation — wrapping data and methods into a single unit and restricting direct access to data. (2) Inheritance — one class acquiring properties and methods from another class. (3) Polymorphism — one method or interface having multiple implementations. (4) Abstraction — hiding implementation details and exposing only essential functionality. Example: private fields with public getters/setters demonstrate encapsulation.",
    keyPoints: ["Encapsulation", "Inheritance", "Polymorphism", "Abstraction"],
    code: {
      title: "Encapsulation example",
      code: `class Employee {
    private String name;

    public void setName(String name) {
        this.name = name;
    }

    public String getName() {
        return name;
    }
}`,
    },
  },
  {
    num: 2,
    title: "Explain abstraction and encapsulation with real-world examples.",
    summary:
      "Abstraction hides how something works; encapsulation hides and protects data behind a controlled API.",
    answer:
      "Abstraction hides internal implementation and shows only necessary functionality. Real-world: driving a car using wheel, accelerator, and brakes without knowing engine internals. Java: interface Payment with pay(amount); implementations hide UPI vs card details. Encapsulation protects data by restricting direct access — e.g. a bank account balance changed only through deposit/withdraw methods. Difference: abstraction hides implementation; encapsulation protects data.",
    keyPoints: [
      "Abstraction = what you can do",
      "Encapsulation = guarded fields + methods",
      "Use interfaces for abstraction",
    ],
    code: {
      title: "Abstraction + encapsulation",
      code: `interface Payment {
    void pay(double amount);
}

class BankAccount {
    private double balance;

    public void deposit(double amount) {
        if (amount > 0) balance += amount;
    }

    public double getBalance() {
        return balance;
    }
}`,
    },
  },
  {
    num: 3,
    title: "Difference between method overloading and overriding.",
    summary:
      "Overloading: same name, different parameters, same class, compile-time. Overriding: same signature in subclass, runtime polymorphism.",
    answer:
      "Overloading: same method name, different parameter lists, usually in the same class; compile-time polymorphism; return type alone cannot distinguish overloads. Overriding: same method signature in parent and child, requires inheritance; runtime polymorphism; @Override annotation; return type must be compatible. Override is used when a subclass provides a specific behavior (Animal.sound() vs Dog.sound()).",
    keyPoints: ["Overload = compile time", "Override = runtime", "Override needs inheritance"],
    code: {
      title: "Overload vs override",
      code: `// Overloading
class Calculator {
    int add(int a, int b) { return a + b; }
    double add(double a, double b) { return a + b; }
}

// Overriding
class Dog extends Animal {
    @Override
    void sound() { System.out.println("Bark"); }
}`,
    },
  },
  {
    num: 4,
    title: "Difference between abstract class and interface.",
    summary:
      "Abstract class: shared state + partial implementation, single inheritance. Interface: contract, multiple implementation.",
    answer:
      "Abstract class can have fields, constructors, abstract and concrete methods; a class extends only one. Interface defines a contract; fields are public static final; supports default/static/private methods; a class can implement multiple interfaces. Use abstract class when related types share state or base behavior. Use interface when unrelated classes share a capability (Payable, Serializable). Example: Developer extends Employee (abstract work()) and implements Payable.",
    keyPoints: ["Abstract class = IS-A with shared code", "Interface = capability contract", "implements many"],
  },
  {
    num: 5,
    title: "Can we override a static method?",
    summary: "No — static methods belong to the class; subclass redefinition is method hiding, not overriding.",
    answer:
      "Static methods belong to the class rather than an object. If a subclass defines a static method with the same signature, it is method hiding, not overriding. Dispatch uses the reference's declared class at compile time, not the runtime object type.",
    keyPoints: ["Static = class-level", "Hiding not overriding", "Compile-time dispatch"],
  },
  {
    num: 6,
    title: "What is runtime polymorphism?",
    summary: "Overridden instance methods are resolved from the actual object type at runtime.",
    answer:
      "Runtime polymorphism occurs when an overridden method is selected based on the actual object type at runtime. Example: Animal ref = new Dog(); ref.sound() prints Bark because the JVM uses virtual method dispatch on the real object type.",
    keyPoints: ["Instance methods", "Virtual dispatch", "Reference type vs object type"],
    code: {
      title: "Runtime polymorphism",
      code: `Animal animal = new Dog();
animal.sound(); // Bark`,
    },
  },
  {
    num: 7,
    title: "Difference between composition and inheritance.",
    summary: "Inheritance is IS-A; composition is HAS-A. Favor composition to reduce tight coupling.",
    answer:
      "Inheritance represents an IS-A relationship (Dog IS-AN Animal). Composition represents HAS-A (Car HAS-A Engine). Composition is often preferred when you want flexible reuse without deep inheritance hierarchies.",
    keyPoints: ["IS-A vs HAS-A", "Composition for reuse", "Avoid deep trees"],
  },
  {
    num: 8,
    title: "Difference between == and .equals()?",
    summary: "== compares references (or primitives); equals() compares logical value when properly implemented.",
    answer:
      "== compares primitive values or object references. equals() compares logical equality when the class overrides it (e.g. String content). Two new String objects with the same text: == is false, equals is true. Always override hashCode when overriding equals for hash collections.",
    keyPoints: ["== reference", "equals value", "hashCode contract"],
  },
  {
    num: 9,
    title: "Difference between String, StringBuilder and StringBuffer.",
    summary: "String is immutable; StringBuilder mutable and fast single-threaded; StringBuffer synchronized.",
    answer:
      "String is immutable — good for fixed text. StringBuilder is mutable, not thread-safe, faster for repeated concatenation in one thread. StringBuffer is mutable and synchronized — use when multiple threads mutate the same buffer. In modern code prefer StringBuilder over string + in loops.",
    keyPoints: ["Immutable String", "StringBuilder perf", "StringBuffer synchronized"],
  },
  {
    num: 10,
    title: "Explain Java Collections Framework.",
    summary: "Unified APIs to store and process groups: List, Set, Queue, Map with standard implementations.",
    answer:
      "The Java Collections Framework provides classes and interfaces to store, manage and manipulate groups of objects. Main interfaces: List (ordered, duplicates), Set (no duplicates), Queue (FIFO/priority), Map (key-value, not a Collection subtype). Common implementations: ArrayList/LinkedList, HashSet/TreeSet, PriorityQueue, HashMap/TreeMap.",
    keyPoints: ["List Set Queue Map", "Pick by access pattern", "ArrayList default list"],
  },
  {
    num: 11,
    title: "Difference between ArrayList and LinkedList.",
    summary: "ArrayList: fast random access. LinkedList: better for frequent insert/delete at ends or with iterators.",
    answer:
      "ArrayList uses a dynamic array — fast get(i), slower middle insert due to shifting. LinkedList uses doubly linked nodes — slow random access, efficient insert/remove once positioned. For typical CRUD APIs, ArrayList is the default unless you have a specific deque/queue use case.",
    keyPoints: ["ArrayList O(1) get", "LinkedList node overhead", "Default ArrayList"],
  },
  {
    num: 12,
    title: "Difference between HashMap and ConcurrentHashMap.",
    summary: "HashMap is not thread-safe; ConcurrentHashMap supports safe concurrent reads/writes without locking whole map.",
    answer:
      "HashMap is not thread-safe; allows one null key (JDK). ConcurrentHashMap is thread-safe for concurrent access, does not allow null keys/values, and uses finer-grained locking / CAS for scalability. Use ConcurrentHashMap in multi-threaded caches or shared registries.",
    keyPoints: ["Not thread-safe vs concurrent", "No nulls in CHM", "Segmented concurrency"],
  },
  {
    num: 13,
    title: "How does HashMap internally work?",
    summary: "Hash code → bucket → entry; collisions via linked nodes or tree; get/put average O(1).",
    answer:
      "HashMap stores key-value pairs. On put: compute key hash, map to bucket index, store entry; collisions chain in bucket (tree after threshold). On get: recompute hash, find bucket, equality-check keys. Average O(1) put/get with good hash distribution; degrades if hashCode is poor or many collisions.",
    keyPoints: ["hashCode + equals", "Buckets + collisions", "Resizing load factor"],
  },
  {
    num: 14,
    title: "What are checked and unchecked exceptions?",
    summary: "Checked: compile-time, must catch/declare. Unchecked: RuntimeException, optional handling.",
    answer:
      "Checked exceptions are verified by the compiler — must catch or declare throws (IOException, SQLException). Unchecked exceptions extend RuntimeException — no mandatory handling (NullPointerException, IllegalArgumentException). In APIs, prefer clear unchecked for programming errors and checked or wrapped exceptions for recoverable external failures.",
    keyPoints: ["Checked = compile time", "Unchecked = runtime", "try/catch or throws"],
  },
  {
    num: 15,
    title: "Explain Java Stream API and lambda expressions.",
    summary: "Streams process collections declaratively; lambdas implement functional interfaces succinctly.",
    answer:
      "Stream API processes collections with filter, map, sorted, collect without manual loops. Lambda expressions provide concise implementations of functional interfaces (single abstract method). Example pipeline: filter n>20, map double, collect to list — useful for employee DTO transforms and reporting.",
    keyPoints: ["filter map collect", "Functional interfaces", "Avoid side effects in streams"],
    code: {
      title: "Stream + lambda",
      code: `List<Integer> result = numbers.stream()
    .filter(n -> n > 20)
    .map(n -> n * 2)
    .collect(Collectors.toList());`,
    },
  },
];