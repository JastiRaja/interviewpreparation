export type ResumeTaskStack =
  | "Java"
  | "Spring"
  | "React"
  | "Next.js"
  | "TypeScript"
  | "SQL"
  | "Node"
  | "Git"
  | "Docker"
  | "QA";

export interface ResumeCodingTask {
  id: string;
  stack: ResumeTaskStack;
  /** Typical live-coding window */
  minutes: number;
  difficulty: "warm-up" | "common" | "stretch";
  prompt: string;
  whatTheyCheck: string[];
  approach: string[];
  solution: { title: string; code: string };
}

/** Short tasks interviewers assign when your resume lists Java / Spring / React / SQL / Node. */
export const RESUME_CODING_TASKS: ResumeCodingTask[] = [
  {
    id: "java-fizzbuzz",
    stack: "Java",
    minutes: 10,
    difficulty: "warm-up",
    prompt: "Print numbers 1–100; for multiples of 3 print Fizz, 5 Buzz, both FizzBuzz.",
    whatTheyCheck: ["Clean loops", "Readable conditions", "Edge cases (15)"],
    approach: ["Modulo checks: 15 first, then 3, then 5", "Or build string per number"],
    solution: {
      title: "Java",
      code: `for (int i = 1; i <= 100; i++) {
  boolean f = i % 3 == 0, b = i % 5 == 0;
  if (f && b) System.out.println("FizzBuzz");
  else if (f) System.out.println("Fizz");
  else if (b) System.out.println("Buzz");
  else System.out.println(i);
}`,
    },
  },
  {
    id: "java-duplicates",
    stack: "Java",
    minutes: 12,
    difficulty: "common",
    prompt: "Given an int array, return true if any value appears twice.",
    whatTheyCheck: ["HashSet use", "O(n) reasoning", "Null/empty handling"],
    approach: ["Iterate; add to Set; if add returns false → duplicate"],
    solution: {
      title: "Java",
      code: `boolean hasDuplicate(int[] nums) {
  Set<Integer> seen = new HashSet<>();
  for (int n : nums) {
    if (!seen.add(n)) return true;
  }
  return false;
}`,
    },
  },
  {
    id: "java-reverse-words",
    stack: "Java",
    minutes: 12,
    difficulty: "common",
    prompt: 'Reverse words in a sentence: "hello world" → "world hello".',
    whatTheyCheck: ["String split/trim", "StringBuilder or two-pointer"],
    approach: ["split on whitespace", "iterate from end, append words"],
    solution: {
      title: "Java",
      code: `String reverseWords(String s) {
  String[] parts = s.trim().split("\\s+");
  StringBuilder sb = new StringBuilder();
  for (int i = parts.length - 1; i >= 0; i--) {
    sb.append(parts[i]);
    if (i > 0) sb.append(' ');
  }
  return sb.toString();
}`,
    },
  },
  {
    id: "spring-get-user",
    stack: "Spring",
    minutes: 15,
    difficulty: "common",
    prompt: "Create GET /api/users/{id} that returns a user JSON or 404.",
    whatTheyCheck: ["@RestController", "@PathVariable", "ResponseEntity status"],
    approach: ["DTO record/class", "Optional from service", "404 if empty"],
    solution: {
      title: "Spring Boot 3",
      code: `record UserDto(Long id, String email) {}

@RestController
@RequestMapping("/api/users")
class UserController {
  private final UserService users;
  UserController(UserService users) { this.users = users; }

  @GetMapping("/{id}")
  ResponseEntity<UserDto> get(@PathVariable Long id) {
    return users.findById(id)
      .map(ResponseEntity::ok)
      .orElse(ResponseEntity.notFound().build());
  }
}`,
    },
  },
  {
    id: "spring-post-validate",
    stack: "Spring",
    minutes: 15,
    difficulty: "common",
    prompt: "POST /api/users with JSON body; validate email not blank; return 201.",
    whatTheyCheck: ["@RequestBody", "@Valid", "Jakarta validation annotations"],
    approach: ["CreateRequest with @NotBlank @Email", "201 + Location header optional"],
    solution: {
      title: "Spring Boot 3",
      code: `record CreateUserRequest(
  @NotBlank @Email String email,
  @NotBlank String name
) {}

@PostMapping
ResponseEntity<UserDto> create(@Valid @RequestBody CreateUserRequest req) {
  UserDto created = users.create(req);
  return ResponseEntity.status(HttpStatus.CREATED).body(created);
}`,
    },
  },
  {
    id: "spring-service-tx",
    stack: "Spring",
    minutes: 10,
    difficulty: "common",
    prompt: "Sketch a service method that transfers balance between two accounts.",
    whatTheyCheck: ["@Transactional on service", "Business logic not in controller"],
    approach: ["Load both accounts", "debit/credit", "throw if insufficient funds → rollback"],
    solution: {
      title: "Service sketch",
      code: `@Service
class TransferService {
  @Transactional
  void transfer(Long fromId, Long toId, BigDecimal amount) {
    Account from = accounts.lockById(fromId);
    Account to = accounts.lockById(toId);
    if (from.getBalance().compareTo(amount) < 0)
      throw new InsufficientFundsException();
    from.debit(amount);
    to.credit(amount);
  }
}`,
    },
  },
  {
    id: "react-counter",
    stack: "React",
    minutes: 8,
    difficulty: "warm-up",
    prompt: "Build a counter with increment and decrement buttons.",
    whatTheyCheck: ["useState", "Event handlers", "No direct DOM mutation"],
    approach: ["const [count, setCount] = useState(0)", "onClick={() => setCount(c => c + 1)}"],
    solution: {
      title: "React + TS",
      code: `import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <p>{count}</p>
      <button onClick={() => setCount((c) => c - 1)}>-</button>
      <button onClick={() => setCount((c) => c + 1)}>+</button>
    </div>
  );
}`,
    },
  },
  {
    id: "react-fetch-list",
    stack: "React",
    minutes: 15,
    difficulty: "common",
    prompt: "Fetch users from /api/users and show a loading state, then a list.",
    whatTheyCheck: ["useEffect", "loading/error state", "cleanup or abort optional"],
    approach: ["useState for data, loading, error", "fetch in useEffect", "map to <li key={id}>"],
    solution: {
      title: "React + fetch",
      code: `type User = { id: number; name: string };

export function UserList() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/users")
      .then((r) => r.json())
      .then((data) => { if (!cancelled) setUsers(data); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  if (loading) return <p>Loading…</p>;
  return <ul>{users.map((u) => <li key={u.id}>{u.name}</li>)}</ul>;
}`,
    },
  },
  {
    id: "react-filter-search",
    stack: "React",
    minutes: 12,
    difficulty: "common",
    prompt: "Search box that filters a list of names as the user types.",
    whatTheyCheck: ["Controlled input", "Derived filter", "case insensitive"],
    approach: ["query state", "filtered = items.filter includes query.toLowerCase()"],
    solution: {
      title: "Controlled filter",
      code: `const [query, setQuery] = useState("");
const filtered = names.filter((n) =>
  n.toLowerCase().includes(query.toLowerCase())
);
return (
  <>
    <input value={query} onChange={(e) => setQuery(e.target.value)} />
    <ul>{filtered.map((n) => <li key={n}>{n}</li>)}</ul>
  </>
);`,
    },
  },
  {
    id: "ts-user-type",
    stack: "TypeScript",
    minutes: 8,
    difficulty: "warm-up",
    prompt: "Type a User with id, email, optional phone; write a function that formats display name.",
    whatTheyCheck: ["interface vs type", "optional ?", "Return type"],
    approach: ["interface User { ... phone?: string }", "explicit return string"],
    solution: {
      title: "TypeScript",
      code: `interface User {
  id: string;
  email: string;
  phone?: string;
}

function displayName(user: User): string {
  return user.email.split("@")[0];
}`,
    },
  },
  {
    id: "sql-second-salary",
    stack: "SQL",
    minutes: 10,
    difficulty: "common",
    prompt: "Find the second highest salary from an employees table.",
    whatTheyCheck: ["DISTINCT", "ORDER BY DESC", "LIMIT/OFFSET or subquery"],
    approach: ["Postgres: ORDER BY salary DESC LIMIT 1 OFFSET 1", "Or MAX subquery"],
    solution: {
      title: "PostgreSQL",
      code: `-- Distinct salaries, skip top one
SELECT DISTINCT salary
FROM employees
ORDER BY salary DESC
OFFSET 1
LIMIT 1;

-- Or subquery
SELECT MAX(salary) AS second_highest
FROM employees
WHERE salary < (SELECT MAX(salary) FROM employees);`,
    },
  },
  {
    id: "sql-join-orders",
    stack: "SQL",
    minutes: 12,
    difficulty: "common",
    prompt: "List customer names with total order amount in 2024.",
    whatTheyCheck: ["JOIN", "GROUP BY", "SUM", "WHERE on date"],
    approach: ["customers c JOIN orders o", "filter year", "group by customer"],
    solution: {
      title: "SQL",
      code: `SELECT c.name, SUM(o.total_cents) AS revenue_cents
FROM customers c
INNER JOIN orders o ON o.customer_id = c.id
WHERE o.created_at >= DATE '2024-01-01'
  AND o.created_at < DATE '2025-01-01'
GROUP BY c.id, c.name
ORDER BY revenue_cents DESC;`,
    },
  },
  {
    id: "node-express-health",
    stack: "Node",
    minutes: 10,
    difficulty: "warm-up",
    prompt: "Express server with GET /health returning { status: 'ok' }.",
    whatTheyCheck: ["express()", "app.get", "listen", "json()"],
    approach: ["npm install express", "app.get('/health', ...)", "res.json"],
    solution: {
      title: "Express",
      code: `import express from "express";

const app = express();

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.listen(3000, () => console.log("listening on 3000"));`,
    },
  },
  {
    id: "node-middleware-logger",
    stack: "Node",
    minutes: 12,
    difficulty: "common",
    prompt: "Write middleware that logs method and URL for every request.",
    whatTheyCheck: ["(req, res, next)", "call next()", "app.use order"],
    approach: ["console.log before next()", "register with app.use(logger)"],
    solution: {
      title: "Express middleware",
      code: `function requestLogger(req, res, next) {
  console.log(\`\${req.method} \${req.url}\`);
  next();
}

app.use(requestLogger);
app.use(express.json());`,
    },
  },
  {
    id: "git-wrong-branch",
    stack: "Git",
    minutes: 8,
    difficulty: "common",
    prompt: "You committed on main by mistake but haven't pushed. Move the commit to a feature branch.",
    whatTheyCheck: ["branch create", "reset", "cherry-pick or branch before reset"],
    approach: ["git branch feature", "git reset --hard HEAD~1 on main", "checkout feature"],
    solution: {
      title: "Git commands",
      code: `# Save commit on new branch (HEAD still on main)
git branch feature/my-work

# Move main back one commit
git reset --hard HEAD~1

# Continue on feature branch
git switch feature/my-work`,
    },
  },
  {
    id: "docker-node-dockerfile",
    stack: "Docker",
    minutes: 12,
    difficulty: "common",
    prompt: "Minimal Dockerfile for a Node app (package.json + app.js, port 3000).",
    whatTheyCheck: ["WORKDIR", "COPY package*", "npm ci", "EXPOSE", "CMD"],
    approach: ["Use LTS alpine", "copy lockfile first for cache", "production deps"],
    solution: {
      title: "Dockerfile",
      code: `FROM node:20-alpine
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY . .
EXPOSE 3000
CMD ["node", "app.js"]`,
    },
  },
  {
    id: "java-two-sum",
    stack: "Java",
    minutes: 12,
    difficulty: "common",
    prompt: "Given int[] nums and target, return indices of two numbers that add up to target (exactly one solution).",
    whatTheyCheck: ["HashMap for complement", "Single pass O(n)", "Return int[] not values"],
    approach: ["Map value → index", "For each n check if target-n exists", "Store n after check"],
    solution: {
      title: "Java",
      code: `int[] twoSum(int[] nums, int target) {
  Map<Integer, Integer> idx = new HashMap<>();
  for (int i = 0; i < nums.length; i++) {
    int need = target - nums[i];
    if (idx.containsKey(need)) {
      return new int[] { idx.get(need), i };
    }
    idx.put(nums[i], i);
  }
  throw new IllegalArgumentException("no pair");
}`,
    },
  },
  {
    id: "java-anagram",
    stack: "Java",
    minutes: 10,
    difficulty: "common",
    prompt: "Return true if two strings are anagrams (same letters, different order).",
    whatTheyCheck: ["char frequency", "Arrays.sort or int[26]", "Case handling if asked"],
    approach: ["Early exit on length mismatch", "Count chars in first, decrement on second"],
    solution: {
      title: "Java",
      code: `boolean isAnagram(String a, String b) {
  if (a.length() != b.length()) return false;
  int[] count = new int[26];
  for (int i = 0; i < a.length(); i++) {
    count[a.charAt(i) - 'a']++;
    count[b.charAt(i) - 'a']--;
  }
  for (int c : count) if (c != 0) return false;
  return true;
}`,
    },
  },
  {
    id: "java-stream-adults",
    stack: "Java",
    minutes: 10,
    difficulty: "common",
    prompt: "From a List<Person> (name, age), return names of people aged 18+ sorted A–Z.",
    whatTheyCheck: ["Streams", "filter/map/sorted/collect", "Method references"],
    approach: ["persons.stream().filter(p -> p.age() >= 18)", "map name, sorted, toList()"],
    solution: {
      title: "Java 17+ streams",
      code: `record Person(String name, int age) {}

List<String> adultNamesSorted(List<Person> persons) {
  return persons.stream()
    .filter(p -> p.age() >= 18)
    .map(Person::name)
    .sorted()
  .toList();
}`,
    },
  },
  {
    id: "java-palindrome",
    stack: "Java",
    minutes: 10,
    difficulty: "warm-up",
    prompt: "Check if a string is a palindrome (ignore case and non-alphanumeric).",
    whatTheyCheck: ["Two pointers", "Character.isLetterOrDigit", "Edge: empty string"],
    approach: ["left/right move inward", "Skip non-alphanumeric", "tolower compare"],
    solution: {
      title: "Java",
      code: `boolean isPalindrome(String s) {
  int l = 0, r = s.length() - 1;
  while (l < r) {
    while (l < r && !Character.isLetterOrDigit(s.charAt(l))) l++;
    while (l < r && !Character.isLetterOrDigit(s.charAt(r))) r--;
    if (Character.toLowerCase(s.charAt(l)) != Character.toLowerCase(s.charAt(r)))
      return false;
    l++; r--;
  }
  return true;
}`,
    },
  },
  {
    id: "spring-jpa-entity-repo",
    stack: "Spring",
    minutes: 15,
    difficulty: "common",
    prompt: "Define JPA User entity (id, email unique) and a repository method findByEmail.",
    whatTheyCheck: ["@Entity @Id", "Optional return", "Spring Data naming convention"],
    approach: ["@Table unique on email", "interface extends JpaRepository", "Optional<User> findByEmail(String email)"],
    solution: {
      title: "Spring Data JPA",
      code: `@Entity
@Table(name = "users", uniqueConstraints = @UniqueConstraint(columnNames = "email"))
class User {
  @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;
  @Column(nullable = false)
  private String email;
  // getters/setters or use Lombok @Getter @Setter
}

interface UserRepository extends JpaRepository<User, Long> {
  Optional<User> findByEmail(String email);
}`,
    },
  },
  {
    id: "spring-preauthorize",
    stack: "Spring",
    minutes: 10,
    difficulty: "common",
    prompt: "Only users with ROLE_ADMIN may DELETE /api/users/{id}.",
    whatTheyCheck: ["@PreAuthorize", "method security", "hasRole vs hasAuthority"],
    approach: ["@EnableMethodSecurity on config", "@PreAuthorize on delete method", "mention 403 if forbidden"],
    solution: {
      title: "Spring Security method security",
      code: `@Configuration
@EnableMethodSecurity
class SecurityConfig {}

@RestController
@RequestMapping("/api/users")
class UserController {
  @DeleteMapping("/{id}")
  @PreAuthorize("hasRole('ADMIN')")
  ResponseEntity<Void> delete(@PathVariable Long id) {
    users.deleteById(id);
    return ResponseEntity.noContent().build();
  }
}`,
    },
  },
  {
    id: "spring-jwt-filter",
    stack: "Spring",
    minutes: 15,
    difficulty: "stretch",
    prompt: "Sketch a filter that reads Bearer JWT from Authorization header and sets SecurityContext.",
    whatTheyCheck: ["OncePerRequestFilter", "Bearer prefix", "no token → continue chain (or 401 policy)"],
    approach: ["Parse Authorization", "validate JWT → UserDetails", "UsernamePasswordAuthenticationToken in context"],
    solution: {
      title: "JWT filter sketch",
      code: `class JwtAuthFilter extends OncePerRequestFilter {
  private final JwtService jwt;

  @Override
  protected void doFilterInternal(HttpServletRequest req, HttpServletResponse res, FilterChain chain)
      throws ServletException, IOException {
    String header = req.getHeader("Authorization");
    if (header != null && header.startsWith("Bearer ")) {
      String token = header.substring(7);
      Authentication auth = jwt.parse(token); // validates + builds Authentication
      SecurityContextHolder.getContext().setAuthentication(auth);
    }
    chain.doFilter(req, res);
  }
}`,
    },
  },
  {
    id: "spring-controller-advice",
    stack: "Spring",
    minutes: 12,
    difficulty: "common",
    prompt: "Return JSON { message } with 400 when validation fails on @Valid request body.",
    whatTheyCheck: ["@RestControllerAdvice", "MethodArgumentNotValidException", "Problem details optional"],
    approach: ["@ExceptionHandler on advice class", "extract first FieldError message", "ResponseEntity.badRequest()"],
    solution: {
      title: "@ControllerAdvice",
      code: `record ApiError(String message) {}

@RestControllerAdvice
class GlobalErrors {
  @ExceptionHandler(MethodArgumentNotValidException.class)
  ResponseEntity<ApiError> validation(MethodArgumentNotValidException ex) {
    String msg = ex.getBindingResult().getFieldErrors().stream()
      .findFirst()
      .map(err -> err.getField() + ": " + err.getDefaultMessage())
      .orElse("Validation failed");
    return ResponseEntity.badRequest().body(new ApiError(msg));
  }
}`,
    },
  },
  {
    id: "spring-patch-partial",
    stack: "Spring",
    minutes: 12,
    difficulty: "common",
    prompt: "PATCH /api/users/{id} accepts optional name/email fields; update only provided values.",
    whatTheyCheck: ["PATCH semantics", "Map or DTO with Optional", "404 if user missing"],
    approach: ["Load entity", "if name != null set", "save and return DTO"],
    solution: {
      title: "Partial update",
      code: `record PatchUserRequest(String name, String email) {}

@PatchMapping("/{id}")
ResponseEntity<UserDto> patch(@PathVariable Long id, @RequestBody PatchUserRequest patch) {
  return users.findById(id)
    .map(user -> {
      if (patch.name() != null) user.setName(patch.name());
      if (patch.email() != null) user.setEmail(patch.email());
      return ResponseEntity.ok(users.save(user));
    })
    .orElse(ResponseEntity.notFound().build());
}`,
    },
  },
  {
    id: "react-todo-list",
    stack: "React",
    minutes: 15,
    difficulty: "common",
    prompt: "Todo list: add item from input, checkbox to complete, delete button per row.",
    whatTheyCheck: ["immutable state updates", "key on list items", "controlled input"],
    approach: ["todos: {id, text, done}[]", "add appends", "toggle maps id", "filter delete"],
    solution: {
      title: "React todo",
      code: `type Todo = { id: string; text: string; done: boolean };

export function TodoList() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState<Todo[]>([]);

  const add = () => {
    if (!text.trim()) return;
    setTodos((t) => [...t, { id: crypto.randomUUID(), text: text.trim(), done: false }]);
    setText("");
  };

  return (
    <>
      <input value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && add()} />
      <button onClick={add}>Add</button>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <input
              type="checkbox"
              checked={todo.done}
              onChange={() =>
                setTodos((all) => all.map((x) => (x.id === todo.id ? { ...x, done: !x.done } : x)))
              }
            />
            {todo.text}
            <button onClick={() => setTodos((all) => all.filter((x) => x.id !== todo.id))}>×</button>
          </li>
        ))}
      </ul>
    </>
  );
}`,
    },
  },
  {
    id: "react-usedebounce",
    stack: "React",
    minutes: 12,
    difficulty: "common",
    prompt: "Implement useDebounce(value, ms) and use it so search only runs 300ms after typing stops.",
    whatTheyCheck: ["useEffect + setTimeout cleanup", "custom hook returns debounced value"],
    approach: ["useState for debounced", "useEffect depends on value, ms", "return debounced"],
    solution: {
      title: "useDebounce",
      code: `function useDebounce<T>(value: T, delayMs: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = window.setTimeout(() => setDebounced(value), delayMs);
    return () => window.clearTimeout(id);
  }, [value, delayMs]);
  return debounced;
}

// usage: const q = useDebounce(query, 300); useEffect(() => fetch(q), [q]);`,
    },
  },
  {
    id: "react-form-submit",
    stack: "React",
    minutes: 10,
    difficulty: "common",
    prompt: "Login form: email + password, prevent full page reload, log payload on submit.",
    whatTheyCheck: ["onSubmit on form", "preventDefault", "controlled inputs"],
    approach: ["handleSubmit(e) { e.preventDefault() }", "read state", "optional basic validation"],
    solution: {
      title: "Controlled form",
      code: `export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    console.log({ email, password });
  }

  return (
    <form onSubmit={handleSubmit}>
      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
      <button type="submit">Sign in</button>
    </form>
  );
}`,
    },
  },
  {
    id: "next-api-route",
    stack: "Next.js",
    minutes: 12,
    difficulty: "common",
    prompt: "App Router: GET /api/hello returns { message: 'Hello' } as JSON.",
    whatTheyCheck: ["route.ts in app/api", "NextResponse.json", "export async function GET"],
    approach: ["app/api/hello/route.ts", "return NextResponse.json({ message: 'Hello' })"],
    solution: {
      title: "Next.js 13+ route handler",
      code: `// app/api/hello/route.ts
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ message: "Hello" });
}`,
    },
  },
  {
    id: "next-fetch-server",
    stack: "Next.js",
    minutes: 15,
    difficulty: "common",
    prompt: "Server component page that fetches users from your API and renders a list (no useEffect).",
    whatTheyCheck: ["async Server Component", "fetch cache/revalidate mention", "map with key"],
    approach: ["export default async function Page()", "await fetch(..., { next: { revalidate: 60 } })", "render ul"],
    solution: {
      title: "Server Component",
      code: `type User = { id: string; name: string };

async function getUsers(): Promise<User[]> {
  const res = await fetch("https://api.example.com/users", {
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error("Failed to load users");
  return res.json();
}

export default async function UsersPage() {
  const users = await getUsers();
  return (
    <ul>
      {users.map((u) => (
        <li key={u.id}>{u.name}</li>
      ))}
    </ul>
  );
}`,
    },
  },
  {
    id: "ts-generic-identity",
    stack: "TypeScript",
    minutes: 8,
    difficulty: "warm-up",
    prompt: "Write a generic identity function and a type-safe getProperty(obj, key).",
    whatTheyCheck: ["Generics <T>", "keyof T", "Return types inferred"],
    approach: ["function identity<T>(x: T): T", "K extends keyof T for second param"],
    solution: {
      title: "TypeScript generics",
      code: `function identity<T>(value: T): T {
  return value;
}

function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const user = { id: 1, email: "a@b.com" };
getProperty(user, "email"); // string`,
    },
  },
  {
    id: "ts-union-narrowing",
    stack: "TypeScript",
    minutes: 10,
    difficulty: "common",
    prompt: "API returns ApiResult = { ok: true; data: T } | { ok: false; error: string }. Narrow before using data.",
    whatTheyCheck: ["Discriminated union", "if (result.ok)", "Exhaustiveness"],
    approach: ["Check result.ok branch", "TypeScript narrows data vs error"],
    solution: {
      title: "Discriminated union",
      code: `type ApiResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };

function handle<T>(result: ApiResult<T>) {
  if (!result.ok) {
    console.error(result.error);
    return;
  }
  console.log(result.data); // T
}`,
    },
  },
  {
    id: "ts-partial-user-update",
    stack: "TypeScript",
    minutes: 8,
    difficulty: "common",
    prompt: "Type for PATCH body: only some User fields allowed to change.",
    whatTheyCheck: ["Partial", "Pick", "Readonly on id"],
    approach: ["type PatchUser = Partial<Pick<User, 'email' | 'name'>>"],
    solution: {
      title: "Utility types",
      code: `interface User {
  readonly id: string;
  email: string;
  name: string;
  role: "USER" | "ADMIN";
}

type PatchUser = Partial<Pick<User, "email" | "name">>;

function applyPatch(user: User, patch: PatchUser): User {
  return { ...user, ...patch };
}`,
    },
  },
  {
    id: "sql-employees-no-orders",
    stack: "SQL",
    minutes: 10,
    difficulty: "common",
    prompt: "Find customers who have never placed an order.",
    whatTheyCheck: ["LEFT JOIN", "WHERE o.id IS NULL", "NOT EXISTS alternative"],
    approach: ["customers LEFT JOIN orders", "filter null order id", "DISTINCT customer"],
    solution: {
      title: "PostgreSQL",
      code: `SELECT c.id, c.name
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.id IS NULL;

-- Or NOT EXISTS
SELECT c.id, c.name
FROM customers c
WHERE NOT EXISTS (
  SELECT 1 FROM orders o WHERE o.customer_id = c.id
);`,
    },
  },
  {
    id: "sql-delete-duplicates",
    stack: "SQL",
    minutes: 12,
    difficulty: "stretch",
    prompt: "Table emails(user_id, email) has duplicates on email—delete extras, keep smallest id.",
    whatTheyCheck: ["CTEs or self-join", "ROW_NUMBER()", "safe delete pattern"],
    approach: ["Rank by email order by id", "delete where rn > 1", "mention transaction"],
    solution: {
      title: "PostgreSQL (ROW_NUMBER)",
      code: `WITH ranked AS (
  SELECT id,
         ROW_NUMBER() OVER (PARTITION BY email ORDER BY id) AS rn
  FROM emails
)
DELETE FROM emails e
USING ranked r
WHERE e.id = r.id AND r.rn > 1;`,
    },
  },
  {
    id: "sql-n-plus-one-fix",
    stack: "SQL",
    minutes: 10,
    difficulty: "common",
    prompt: "You load 100 orders then query customer per order (N+1). One SQL to list orders with customer name.",
    whatTheyCheck: ["JOIN instead of loop", "SELECT columns needed", "ORM fetch join mention"],
    approach: ["orders o JOIN customers c", "single query", "Hibernate @EntityGraph optional"],
    solution: {
      title: "Single JOIN query",
      code: `SELECT o.id,
       o.total_cents,
       o.created_at,
       c.name AS customer_name
FROM orders o
INNER JOIN customers c ON c.id = o.customer_id
ORDER BY o.created_at DESC
LIMIT 100;`,
    },
  },
  {
    id: "node-express-crud-get",
    stack: "Node",
    minutes: 12,
    difficulty: "common",
    prompt: "Express GET /users/:id returns JSON user or 404.",
    whatTheyCheck: ["req.params", "parseInt id", "status codes"],
    approach: ["Map or array mock store", "find by id", "res.status(404).json({ error })"],
    solution: {
      title: "Express route",
      code: `const users = new Map<number, { id: number; name: string }>([
  [1, { id: 1, name: "Ada" }],
]);

app.get("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const user = users.get(id);
  if (!user) return res.status(404).json({ error: "Not found" });
  return res.json(user);
});`,
    },
  },
  {
    id: "node-express-async-error",
    stack: "Node",
    minutes: 12,
    difficulty: "common",
    prompt: "Async route that reads DB; errors should return 500 JSON without crashing the process.",
    whatTheyCheck: ["try/catch or wrapper", "next(err) pattern", "central error middleware"],
    approach: ["wrap async handler", "catch → next(e)", "error middleware at end"],
    solution: {
      title: "Async + error middleware",
      code: `const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

app.get("/users/:id", asyncHandler(async (req, res) => {
  const user = await db.findUser(req.params.id);
  if (!user) return res.status(404).json({ error: "Not found" });
  res.json(user);
}));

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});`,
    },
  },
  {
    id: "node-jwt-sign-verify",
    stack: "Node",
    minutes: 12,
    difficulty: "common",
    prompt: "Using jsonwebtoken, sign a payload { sub: userId } and verify Bearer token in middleware.",
    whatTheyCheck: ["process.env.JWT_SECRET", "exp claim", "401 on invalid token"],
    approach: ["jwt.sign({ sub }, secret, { expiresIn: '1h' })", "middleware splits Bearer", "jwt.verify"],
    solution: {
      title: "jsonwebtoken middleware",
      code: `import jwt from "jsonwebtoken";

function auth(req, res, next) {
  const header = req.headers.authorization ?? "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) return res.status(401).json({ error: "Missing token" });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET!);
    next();
  } catch {
    return res.status(401).json({ error: "Invalid token" });
  }
}`,
    },
  },
  {
    id: "git-stash",
    stack: "Git",
    minutes: 8,
    difficulty: "common",
    prompt: "You have uncommitted changes but must switch branches to fix a hotfix. Safe workflow?",
    whatTheyCheck: ["git stash", "pop/apply", "don't lose work"],
    approach: ["git stash push -m 'wip'", "switch branch, fix", "stash pop on return"],
    solution: {
      title: "Git stash",
      code: `git stash push -m "wip feature"
git switch main
# ... hotfix, commit ...
git switch feature/my-work
git stash pop`,
    },
  },
  {
    id: "git-rebase-onto-main",
    stack: "Git",
    minutes: 10,
    difficulty: "common",
    prompt: "Feature branch is 5 commits behind main. Update feature with linear history before PR.",
    whatTheyCheck: ["fetch", "rebase vs merge tradeoff", "force-with-lease if already pushed"],
    approach: ["git fetch origin", "git rebase origin/main", "resolve conflicts continue"],
    solution: {
      title: "Rebase onto main",
      code: `git fetch origin
git switch feature/my-work
git rebase origin/main
# fix conflicts → git add . → git rebase --continue
git push --force-with-lease`,
    },
  },
  {
    id: "git-revert-commit",
    stack: "Git",
    minutes: 8,
    difficulty: "common",
    prompt: "A bad commit is already on main and pushed. Undo it without rewriting shared history.",
    whatTheyCheck: ["git revert", "new commit that undoes", "not reset on shared branch"],
    approach: ["git revert <sha>", "push revert commit", "explain vs rebase"],
    solution: {
      title: "git revert",
      code: `git switch main
git pull
git revert abc1234   # creates inverse commit
git push origin main`,
    },
  },
  {
    id: "docker-compose-app-db",
    stack: "Docker",
    minutes: 15,
    difficulty: "common",
    prompt: "docker-compose: Node app on 3000 + PostgreSQL with env DATABASE_URL for the app.",
    whatTheyCheck: ["services", "depends_on", "environment", "ports mapping"],
    approach: ["postgres image + volume", "app build .", "pass jdbc url host=db"],
    solution: {
      title: "docker-compose.yml",
      code: `services:
  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_USER: app
      POSTGRES_PASSWORD: secret
      POSTGRES_DB: appdb
    ports:
      - "5432:5432"
  api:
    build: .
    ports:
      - "3000:3000"
    environment:
      DATABASE_URL: postgres://app:secret@db:5432/appdb
    depends_on:
      - db`,
    },
  },
  {
    id: "docker-multi-stage-java",
    stack: "Docker",
    minutes: 12,
    difficulty: "stretch",
    prompt: "Multi-stage Dockerfile for Spring Boot JAR (smaller runtime image).",
    whatTheyCheck: ["build stage Maven/Gradle", "runtime JRE only", "COPY --from"],
    approach: ["Stage 1: mvn package", "Stage 2: eclipse-temurin jre", "copy jar only"],
    solution: {
      title: "Multi-stage Spring Boot",
      code: `# build
FROM eclipse-temurin:21-jdk AS build
WORKDIR /app
COPY pom.xml .
COPY src ./src
RUN ./mvnw -q -DskipTests package

# run
FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=build /app/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]`,
    },
  },
  {
    id: "qa-rest-assured-status",
    stack: "QA",
    minutes: 12,
    difficulty: "common",
    prompt: "Write a REST Assured test: GET /api/users/1 returns 200 and JSON field `email` equals expected.",
    whatTheyCheck: ["given/when/then", "status + body assertions", "test naming"],
    approach: ["Start Spring with random port or @SpringBootTest", "given().when().get().then()", "hamcrest matchers"],
    solution: {
      title: "REST Assured (JUnit 5)",
      code: `given()
  .header("Authorization", "Bearer " + token)
.when()
  .get("/api/users/1")
.then()
  .statusCode(200)
  .body("email", equalTo("user@example.com"));`,
    },
  },
  {
    id: "qa-playwright-login",
    stack: "QA",
    minutes: 15,
    difficulty: "common",
    prompt: "Playwright: open login page, fill credentials, assert dashboard heading visible.",
    whatTheyCheck: ["locators", "await expect", "no brittle sleeps"],
    approach: ["getByRole/getByLabel", "await expect(...).toBeVisible()", "use test data factory"],
    solution: {
      title: "Playwright TypeScript",
      code: `test("login shows dashboard", async ({ page }) => {
  await page.goto("/login");
  await page.getByLabel("Email").fill("user@example.com");
  await page.getByLabel("Password").fill("secret");
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();
});`,
    },
  },
  {
    id: "qa-karate-health",
    stack: "QA",
    minutes: 10,
    difficulty: "warm-up",
    prompt: "Karate feature: GET /actuator/health returns status 200 and status UP.",
    whatTheyCheck: ["Feature syntax", "match keywords", "readable BDD"],
    approach: ["Background url", "Scenario outline if needed", "match response status + json"],
    solution: {
      title: "Karate feature",
      code: `Feature: health
  Background:
    * url baseUrl
  Scenario: actuator health
    Given path 'actuator', 'health'
    When method get
    Then status 200
    And match response.status == 'UP'`,
    },
  },
  {
    id: "qa-appium-login",
    stack: "QA",
    minutes: 15,
    difficulty: "stretch",
    prompt: "Appium: launch Android app, enter username/password, tap Login, assert home screen element is displayed.",
    whatTheyCheck: ["capabilities", "locator strategy", "explicit wait not Thread.sleep"],
    approach: ["UiAutomator2 capabilities", "findElement AppiumBy.id/accessibilityId", "WebDriverWait or driver.findElement with timeout"],
    solution: {
      title: "Appium Java (JUnit)",
      code: `UiAutomator2Options options = new UiAutomator2Options()
    .setDeviceName("emulator-5554")
    .setAppPackage("com.example.hrms")
    .setAppActivity(".ui.LoginActivity");
AndroidDriver driver = new AndroidDriver(new URL("http://127.0.0.1:4723"), options);
driver.findElement(AppiumBy.accessibilityId("username")).sendKeys("user@test.com");
driver.findElement(AppiumBy.accessibilityId("password")).sendKeys("secret");
driver.findElement(AppiumBy.accessibilityId("login-button")).click();
assertTrue(driver.findElement(AppiumBy.id("home-dashboard")).isDisplayed());`,
    },
  },
];

export const RESUME_TASK_STACKS: ResumeTaskStack[] = [
  "Java",
  "Spring",
  "React",
  "Next.js",
  "TypeScript",
  "SQL",
  "Node",
  "Git",
  "Docker",
  "QA",
];