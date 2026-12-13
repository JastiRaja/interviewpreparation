/** @type {import('../makeConcept.ts').InterviewReadyEntry[]} */
export const PART3_JPA_SQL = [
  {
    num: 41,
    title: "What is Hibernate?",
    summary: "Java ORM mapping entities to tables and simplifying persistence operations.",
    answer:
      "Hibernate is an ORM framework mapping Java classes to relational tables. @Entity classes become tables; Hibernate handles SQL generation, caching, and session management. Often used via Spring Data JPA.",
    keyPoints: ["ORM", "@Entity mapping", "Used with Spring Data"],
    code: {
      title: "Entity example",
      code: `@Entity
public class Employee {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private String email;
}`,
    },
  },
  {
    num: 42,
    title: "Difference between JPA and Hibernate.",
    summary: "JPA is the specification; Hibernate is a popular implementation.",
    answer:
      "JPA defines standard persistence annotations and APIs (EntityManager, repositories). Hibernate implements JPA and adds provider-specific features. In Spring Boot you typically code to JPA interfaces with Hibernate as the provider.",
    keyPoints: ["Spec vs impl", "Portable JPA APIs"],
  },
  {
    num: 43,
    title: "What is ORM?",
    summary: "Maps object models to relational schemas so developers work with objects instead of raw SQL for CRUD.",
    answer:
      "Object-Relational Mapping connects OO classes to database tables. Fields map to columns; instances map to rows. Trade-offs: productivity vs complex query control — use JPQL/native SQL/DTO projections when needed.",
    keyPoints: ["Objects ↔ tables", "Productivity", "Know when to drop to SQL"],
  },
  {
    num: 44,
    title: "Difference between save() and saveAndFlush().",
    summary: "save may defer SQL until flush/commit; saveAndFlush forces persistence context flush immediately.",
    answer:
      "save() queues changes in the persistence context; SQL may run at flush time or transaction commit. saveAndFlush() persists and flushes immediately so subsequent SQL in the same transaction sees changes. Flush ≠ commit.",
    keyPoints: ["Persistence context", "Flush vs commit"],
  },
  {
    num: 45,
    title: "Explain entity lifecycle states.",
    summary: "Transient, managed, detached, removed — managed entities tracked in persistence context.",
    answer:
      "Transient: new object not persisted. Managed: associated with persistence context (after save/find). Detached: was managed, context closed. Removed: scheduled for deletion on flush. Understanding states explains LazyInitializationException and merge behavior.",
    keyPoints: ["Transient Managed Detached Removed", "Persistence context"],
  },
  {
    num: 46,
    title: "Difference between lazy loading and eager loading.",
    summary: "Lazy loads associations on access; eager fetches with parent — design to avoid N+1 and session issues.",
    answer:
      "LAZY: related data loaded when accessed (default for collections). EAGER: fetched with parent. Lazy reduces over-fetching but can cause N+1 or LazyInitializationException outside a session. Use fetch joins, @EntityGraph, or DTO projections for read APIs.",
    keyPoints: ["LAZY default @OneToMany", "N+1 risk", "Fetch join / DTO"],
    priority: "🔥",
  },
  {
    num: 47,
    title: "What is the N+1 query problem?",
    summary: "One query for N parents plus N queries for children — kills latency.",
    answer:
      "Load 100 employees (1 query), then each department lazy-loads (100 queries) → 101 queries. Fix with join fetch, @EntityGraph, batch size, or DTO projection query returning flat data in one round trip.",
    keyPoints: ["1 + N queries", "JOIN FETCH", "Measure in logs"],
    priority: "🔥",
  },
  {
    num: 48,
    title: "How did you resolve the N+1 problem in your project?",
    summary: "Resume-style: DTO projections + targeted fetch instead of loading full entity graphs.",
    answer:
      "In my project I identified repeated queries when fetching employees with department names. I optimized the data access layer using DTO projections and targeted fetch strategies instead of loading unnecessary relationships. This reduced database round trips and improved API response time. Only cite measured gains if you have numbers.",
    keyPoints: ["DTO projection", "JOIN in JPQL", "Measure before/after"],
    priority: "🔥",
    code: {
      title: "DTO projection",
      code: `public interface EmployeeDTO {
    Long getId();
    String getName();
    String getDepartmentName();
}

@Query("""
    SELECT e.id AS id, e.name AS name, d.name AS departmentName
    FROM Employee e JOIN e.department d
""")
List<EmployeeDTO> findEmployeeDetails();`,
    },
  },
  {
    num: 49,
    title: "What are DTO projections?",
    summary: "Fetch only fields needed for API responses — less data, clearer contracts.",
    answer:
      "DTOs decouple persistence entities from API contracts. Interface/class-based projections in Spring Data JPA select specific columns. Benefits: smaller payloads, avoids lazy loading surprises, stable API when entities change.",
    keyPoints: ["API ≠ entity", "Interface projections", "Performance"],
  },
  {
    num: 50,
    title: "Difference between CascadeType.ALL and orphanRemoval.",
    summary: "Cascade propagates operations parent→child; orphanRemoval deletes child removed from collection.",
    answer:
      "CascadeType.ALL propagates persist/merge/remove/etc. to children. orphanRemoval=true deletes child row when removed from parent's collection mapping. Use carefully — easy to accidentally delete data.",
    keyPoints: ["Cascade lifecycle", "orphanRemoval deletes", "Use deliberately"],
  },
  {
    num: 51,
    title: "Difference between INNER JOIN and LEFT JOIN.",
    summary: "INNER: matches only. LEFT: all left rows, nulls when no right match.",
    answer:
      "INNER JOIN returns rows with matches in both tables. LEFT JOIN returns all left-table rows plus matching right rows or NULL. Use LEFT when you need parents without children (customers with no orders).",
    keyPoints: ["INNER = intersection", "LEFT = preserve left"],
  },
  {
    num: 52,
    title: "What is database normalization?",
    summary: "Organize tables to reduce duplication and update anomalies (1NF, 2NF, 3NF).",
    answer:
      "Normalization structures data to minimize redundancy. 1NF: atomic values. 2NF: no partial key dependencies. 3NF: no transitive dependencies on non-keys. Example: separate departments table instead of repeating dept columns on every employee row.",
    keyPoints: ["Less duplication", "FK relationships", "Trade-off vs denormalize for read perf"],
  },
  {
    num: 53,
    title: "What is an index?",
    summary: "Structure (often B-tree) speeding lookups; costs writes and storage.",
    answer:
      "Indexes help queries find rows faster (WHERE email = ?, JOIN keys). CREATE INDEX on selective columns used in filters/joins. Too many indexes slow INSERT/UPDATE. Use EXPLAIN to verify usage.",
    keyPoints: ["B-tree", "EXPLAIN", "Write overhead"],
  },
  {
    num: 54,
    title: "What is a database transaction?",
    summary: "Atomic unit of work — all statements commit together or roll back.",
    answer:
      "A transaction groups operations that must succeed or fail together (transfer: debit + credit). @Transactional in Spring marks service boundaries; DB COMMIT/ROLLBACK enforces atomicity.",
    keyPoints: ["All or nothing", "@Transactional", "Rollback on runtime exceptions"],
  },
  {
    num: 55,
    title: "Explain ACID properties.",
    summary: "Atomicity, Consistency, Isolation, Durability — reliable transactional behavior.",
    answer:
      "Atomicity: all ops succeed or none. Consistency: constraints remain valid. Isolation: concurrent txs controlled (READ COMMITTED, etc.). Durability: committed data survives crashes. Mention isolation levels when discussing lost updates/phantoms.",
    keyPoints: ["A C I D", "Isolation levels", "Locks"],
  },
  {
    num: 56,
    title: "Difference between DELETE, TRUNCATE and DROP.",
    summary: "DELETE rows (optional WHERE); TRUNCATE all rows; DROP removes table object.",
    answer:
      "DELETE removes rows, can use WHERE, triggers fire row-by-row. TRUNCATE removes all rows quickly, minimal row-level triggers. DROP removes table definition and data. Behavior varies slightly by DB — TRUNCATE is transactional in PostgreSQL.",
    keyPoints: ["DELETE selective", "TRUNCATE fast clear", "DROP structure"],
  },
  {
    num: 57,
    title: "Write a query to find the second-highest salary.",
    summary: "Subquery on MAX, or DENSE_RANK window, or ORDER BY OFFSET.",
    answer:
      "Subquery: SELECT MAX(salary) FROM employees WHERE salary < (SELECT MAX(salary) FROM employees). Or DENSE_RANK() OVER (ORDER BY salary DESC) = 2 for second distinct rank. PostgreSQL: ORDER BY salary DESC OFFSET 1 LIMIT 1.",
    keyPoints: ["Subquery vs rank", "DISTINCT salaries"],
    code: {
      title: "Second highest salary",
      code: `SELECT MAX(salary) FROM employees
WHERE salary < (SELECT MAX(salary) FROM employees);`,
    },
  },
  {
    num: 58,
    title: "How do you identify duplicate records?",
    summary: "GROUP BY + HAVING COUNT(*) > 1 on the duplicate key.",
    answer:
      "SELECT email, COUNT(*) FROM employees GROUP BY email HAVING COUNT(*) > 1 finds duplicate emails. Extend with MIN(id) to choose survivor row for cleanup.",
    keyPoints: ["GROUP BY", "HAVING", "Cleanup strategy"],
  },
  {
    num: 59,
    title: "What is a composite index?",
    summary: "Index on multiple columns; leftmost prefix matters for B-tree usage.",
    answer:
      "Composite index spans columns (department_id, status). Helps queries filtering on leading columns. Order matters: index (a,b) supports WHERE a and WHERE a,b more than WHERE b alone.",
    keyPoints: ["Column order", "Leftmost prefix", "Covering indexes"],
  },
  {
    num: 60,
    title: "How do you optimize a slow SQL query?",
    summary: "EXPLAIN, indexes, fewer round trips, avoid SELECT *, fix N+1, paginate.",
    answer:
      "1) Find slow query in logs/APM. 2) EXPLAIN ANALYZE. 3) Add/adjust indexes. 4) Avoid SELECT *. 5) Tune JOIN/WHERE. 6) Reduce app round trips (N+1). 7) Paginate large sets. 8) Update statistics. 9) Re-measure.",
    keyPoints: ["EXPLAIN", "Indexes", "N+1 at app layer", "Pagination"],
    priority: "🔥",
  },
];