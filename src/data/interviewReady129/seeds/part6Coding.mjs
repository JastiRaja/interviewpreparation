/** @type {import('../makeConcept.ts').InterviewReadyEntry[]} */
export const PART6_CODING = [
  {
    num: 120,
    title: "Reverse a string without using reverse() (Java).",
    summary: "Iterate from end to start; use StringBuilder in production.",
    answer:
      "Loop from last index to 0 appending chars. Teaching version uses string concatenation in loop (O(n²)); production uses StringBuilder for O(n) time and space.",
    keyPoints: ["Two-pointer / loop", "StringBuilder for prod"],
    code: {
      title: "Reverse string",
      code: `String str = "Java";
StringBuilder sb = new StringBuilder();
for (int i = str.length() - 1; i >= 0; i--) {
    sb.append(str.charAt(i));
}
System.out.println(sb); // avaJ`,
    },
    priority: "🔥",
  },
  {
    num: 121,
    title: "Find duplicate elements in an array.",
    summary: "HashSet tracks seen; second occurrence goes to duplicates set.",
    answer:
      "Single pass: add to seen; if add returns false, element is duplicate. Time O(n), space O(n). Mention sorting alternative if memory constrained.",
    keyPoints: ["HashSet", "O(n)", "getOrDefault for counts"],
    code: {
      title: "Duplicates with HashSet",
      code: `Set<Integer> seen = new HashSet<>();
Set<Integer> duplicates = new HashSet<>();
for (int n : arr) {
    if (!seen.add(n)) duplicates.add(n);
}`,
    },
    priority: "🔥",
  },
  {
    num: 122,
    title: "Find the second-highest distinct number in an array.",
    summary: "Track highest and second highest in one pass.",
    answer:
      "Maintain highest and second (initialized to MIN_VALUE). Update when seeing new max or value between second and highest. Handles distinct second-highest requirement.",
    keyPoints: ["One pass", "Distinct second", "Edge: <2 values"],
    code: {
      title: "Second highest",
      code: `int highest = Integer.MIN_VALUE;
int second = Integer.MIN_VALUE;
for (int n : arr) {
    if (n > highest) {
        second = highest;
        highest = n;
    } else if (n > second && n < highest) {
        second = n;
    }
}`,
    },
    priority: "🔥",
  },
  {
    num: 123,
    title: "Count character occurrences using HashMap.",
    summary: "getOrDefault or merge to tally frequencies.",
    answer:
      "Iterate chars; map char → count using getOrDefault(c,0)+1 or merge. Useful for anagram checks and compression interview variants.",
    keyPoints: ["Frequency map", "getOrDefault"],
    code: {
      title: "Char frequency",
      code: `Map<Character, Integer> map = new HashMap<>();
for (char c : str.toCharArray()) {
    map.put(c, map.getOrDefault(c, 0) + 1);
}`,
    },
  },
  {
    num: 124,
    title: "Sort employees by salary using Streams.",
    summary: "stream().sorted(Comparator.comparing(Employee::getSalary)).",
    answer:
      "Use Comparator.comparing on salary getter; reversed() for descending. Mention null-safe comparator if nullable salaries.",
    keyPoints: ["Comparator.comparing", "reversed()"],
    code: {
      title: "Sort by salary",
      code: `List<Employee> sorted = employees.stream()
    .sorted(Comparator.comparing(Employee::getSalary))
    .collect(Collectors.toList());`,
    },
  },
  {
    num: 125,
    title: "Find highest-paid employee in each department.",
    summary: "groupingBy + maxBy comparator on salary.",
    answer:
      "Collectors.groupingBy(Employee::getDepartment, Collectors.maxBy(Comparator.comparing(Employee::getSalary))) returns Map<String, Optional<Employee>>.",
    keyPoints: ["groupingBy", "maxBy"],
    code: {
      title: "Max per department",
      code: `Map<String, Optional<Employee>> top =
    employees.stream().collect(Collectors.groupingBy(
        Employee::getDepartment,
        Collectors.maxBy(Comparator.comparing(Employee::getSalary))
    ));`,
    },
  },
  {
    num: 126,
    title: "Create a REST API for employee CRUD operations.",
    summary: "Controller → Service → Repository → DB; add validation and DTOs in production.",
    answer:
      "Layered Spring Boot: @RestController delegates to @Service with @Transactional boundaries, JpaRepository for persistence. Return proper HTTP codes, DTOs not entities, @Valid on inputs, global exception handler, and authorization for mutating operations.",
    keyPoints: ["Layered architecture", "DTO + validation", "HTTP status codes"],
    code: {
      title: "CRUD sketch",
      code: `@RestController
@RequestMapping("/api/employees")
class EmployeeController {
    private final EmployeeService service;
    EmployeeController(EmployeeService service) { this.service = service; }

    @GetMapping
    List<Employee> getAll() { return service.getAll(); }

    @PostMapping
    Employee create(@RequestBody Employee e) { return service.save(e); }

    @DeleteMapping("/{id}")
    void delete(@PathVariable Long id) { service.delete(id); }
}`,
    },
    priority: "🔥",
  },
  {
    num: 127,
    title: "Implement JWT authentication (overview).",
    summary: "UserDetailsService + AuthenticationManager + token service + JWT filter + SecurityFilterChain.",
    answer:
      "Pieces: login endpoint authenticates via AuthenticationManager; JwtService signs claims with secret/key pair; OncePerRequestFilter parses Bearer token and sets SecurityContext; SecurityFilterChain orders filters and authorization rules; use strong keys, short TTL, refresh strategy, and never log tokens.",
    keyPoints: ["Filter order", "Sign + verify", "Key management"],
    code: {
      title: "Token generation sketch",
      code: `return Jwts.builder()
    .subject(userDetails.getUsername())
    .issuedAt(new Date())
    .expiration(new Date(System.currentTimeMillis() + 15 * 60 * 1000))
    .signWith(secretKey)
    .compact();`,
    },
    priority: "🔥",
  },
  {
    num: 128,
    title: "SQL: find the second-highest salary.",
    summary: "ORDER BY salary DESC OFFSET 1 LIMIT 1 (Postgres/MySQL 8).",
    answer:
      "SELECT DISTINCT salary FROM employees ORDER BY salary DESC OFFSET 1 LIMIT 1. Alternative: MAX subquery or DENSE_RANK. Mention handling fewer than two rows (empty result).",
    keyPoints: ["OFFSET 1", "DISTINCT salaries", "Subquery alt"],
    code: {
      title: "PostgreSQL",
      code: `SELECT DISTINCT salary
FROM employees
ORDER BY salary DESC
OFFSET 1
LIMIT 1;`,
    },
  },
  {
    num: 129,
    title: "How would you optimize an API that takes 5 seconds?",
    summary: "Measure first: APM, logs, EXPLAIN, N+1, indexes, caching, pagination.",
    answer:
      "Do not guess. Check traces/metrics to see DB vs external API vs serialization. Fix N+1, add indexes, cache read-heavy data, paginate large payloads, parallelize only when safe, re-test p95. Mention feature flags for risky changes.",
    keyPoints: ["Profile bottleneck", "DB + N+1", "Re-measure p95"],
    priority: "🔥",
  },
];