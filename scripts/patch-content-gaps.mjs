/**
 * Adds missing code examples and React demo hooks identified in track audit.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

function loadJson(rel) {
  return JSON.parse(fs.readFileSync(path.join(root, rel), "utf8"));
}

function saveJson(rel, data) {
  fs.writeFileSync(path.join(root, rel), JSON.stringify(data, null, 2) + "\n");
}

function ensureCode(concept, patch) {
  if (concept.codeExamples?.length || concept.codeExample) return;
  concept.codeExamples = [{ title: patch.title, code: patch.code }];
}

function patchTrack(rel, patchesById) {
  const data = loadJson(rel);
  for (const sec of data) {
    for (const c of sec.concepts) {
      const patch = patchesById[c.id];
      if (patch) ensureCode(c, patch);
    }
  }
  saveJson(rel, data);
}

// --- React: wire interactive Todo demo on Lists & Keys ---
const react = loadJson("src/data/fullstackTracks/react/sections.json");
for (const sec of react) {
  for (const c of sec.concepts) {
    if (c.id === "7") {
      c.demo = "todo";
    }
  }
}
saveJson("src/data/fullstackTracks/react/sections.json", react);

const nextjsPatches = {
  "6": {
    title: "App Router file structure",
    code: `app/
  layout.tsx          # root layout
  page.tsx            # /
  about/page.tsx      # /about
  blog/[slug]/page.tsx # dynamic /blog/:slug
  api/health/route.ts # GET /api/health`,
  },
  "9": {
    title: "Root and nested layouts",
    code: `// app/layout.tsx
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

// app/dashboard/layout.tsx
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex">
      <aside>Nav</aside>
      <main>{children}</main>
    </div>
  );
}`,
  },
  "15": {
    title: "next/image",
    code: `import Image from "next/image";

export function Hero() {
  return (
    <Image
      src="/hero.jpg"
      alt="Team"
      width={1200}
      height={630}
      priority
      sizes="(max-width: 768px) 100vw, 50vw"
    />
  );
}`,
  },
  "16": {
    title: "Server vs Client components",
    code: `// Server Component (default) — app/page.tsx
export default async function Page() {
  const data = await fetch("https://api.example.com/posts").then((r) => r.json());
  return <ul>{data.map((p) => <li key={p.id}>{p.title}</li>)}</ul>;
}

// Client Component — app/Counter.tsx
"use client";
import { useState } from "react";
export function Counter() {
  const [n, setN] = useState(0);
  return <button onClick={() => setN((v) => v + 1)}>{n}</button>;
}`,
  },
  "17": {
    title: "Metadata API",
    code: `// app/blog/[slug]/page.tsx
import type { Metadata } from "next";

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  return { title: \`Post: \${params.slug}\`, description: "Interview-ready Next.js SEO" };
}

export default function Page() {
  return <article>...</article>;
}`,
  },
  "18": {
    title: "Deploy to Vercel (typical flow)",
    code: `# package.json scripts
# "build": "next build"
# "start": "next start"

# Vercel
# 1. Push to GitHub
# 2. Import repo → framework preset: Next.js
# 3. Env vars in dashboard → Production deploy on main

# Self-host
npm run build && npm run start`,
  },
  "19": {
    title: "Performance checklist",
    code: `// Prefer Server Components for data-heavy UI
// Use dynamic(() => import("./Heavy"), { ssr: false }) for rare client-only widgets
// Use next/image + next/font
// Tag fetches: fetch(url, { next: { revalidate: 60 } })

export const revalidate = 60; // segment-level ISR`,
  },
  "20": {
    title: "TypeScript + testing snippet",
    code: `// tsconfig: "strict": true, "paths": { "@/*": ["./src/*"] }

// jest.config + next/jest or Vitest + @testing-library/react
import { render, screen } from "@testing-library/react";
import Home from "@/app/page";

test("renders heading", () => {
  render(<Home />);
  expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
});`,
  },
  "21": {
    title: "Suspense + streaming",
    code: `import { Suspense } from "react";

async function SlowPosts() {
  const posts = await fetch("https://api.example.com/posts", { cache: "no-store" }).then((r) => r.json());
  return <ul>{posts.map((p) => <li key={p.id}>{p.title}</li>)}</ul>;
}

export default function Page() {
  return (
  <Suspense fallback={<p>Loading posts…</p>}>
    <SlowPosts />
  </Suspense>
  );
}`,
  },
  "24": {
    title: "Intercepting route (modal pattern)",
    code: `app/
  photos/[id]/page.tsx           # full page /photos/123
  @modal/(.)photos/[id]/page.tsx  # intercept → show modal over gallery

// (.) = same level intercept; (..) = one level up`,
  },
};

const tailwindPatches = {
  "53": {
    title: "tailwind.config content + JIT",
    code: `// tailwind.config.ts
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: { extend: {} },
  plugins: [],
};

// ✅ Static classes: className="md:flex gap-4"
// ❌ Avoid: className={\`text-\${color}-500\`}  // breaks purge`,
  },
};

const javaPatches = {
  "3": {
    title: "Operators",
    code: `int a = 10, b = 3;\nSystem.out.println(a / b); // 3\nboolean ok = (a > 5) && (b < 10);\nString label = (a % 2 == 0) ? "even" : "odd";`,
  },
  "10": {
    title: "Constructors",
    code: `class User {\n  private final String name;\n  User(String name) { this.name = name; }\n  User() { this("anonymous"); }\n}`,
  },
  "11": {
    title: "Encapsulation",
    code: `class Account {\n  private double balance;\n  public void deposit(double amount) {\n    if (amount > 0) balance += amount;\n  }\n  public double getBalance() { return balance; }\n}`,
  },
  "12": {
    title: "Inheritance",
    code: `class Animal { void speak() { System.out.println("..."); } }\nclass Dog extends Animal {\n  @Override void speak() { System.out.println("woof"); }\n}`,
  },
  "13": {
    title: "Polymorphism",
    code: `void greet(Animal a) { a.speak(); }\n// greet(new Dog());  // woof at runtime`,
  },
  "14": {
    title: "Abstract class",
    code: `abstract class Shape { abstract double area(); }\nclass Circle extends Shape {\n  double r; Circle(double r) { this.r = r; }\n  double area() { return Math.PI * r * r; }\n}`,
  },
  "15": {
    title: "Interface",
    code: `interface Repository<T> {\n  Optional<T> findById(String id);\n  void save(T entity);\n}`,
  },
  "16": {
    title: "equals & hashCode",
    code: `@Override public boolean equals(Object o) {\n  if (this == o) return true;\n  if (!(o instanceof User u)) return false;\n  return Objects.equals(id, u.id);\n}\n@Override public int hashCode() { return Objects.hash(id); }`,
  },
  "19": {
    title: "ArrayList vs LinkedList",
    code: `List<String> array = new ArrayList<>();\nList<String> linked = new LinkedList<>();\narray.add("a"); // fast random access\nlinked.addFirst("head"); // fast ends`,
  },
  "20": {
    title: "Set implementations",
    code: `Set<Integer> hash = new HashSet<>();\nSet<Integer> tree = new TreeSet<>(); // sorted\nhash.add(3); hash.add(1); // iteration order undefined`,
  },
  "21": {
    title: "Map implementations",
    code: `Map<String, Integer> scores = new HashMap<>();\nscores.put("ada", 95);\nscores.putIfAbsent("bob", 88);`,
  },
  "22": {
    title: "Iterator",
    code: `for (String s : list) { /* enhanced for uses iterator */ }\nIterator<String> it = list.iterator();\nwhile (it.hasNext()) { System.out.println(it.next()); }`,
  },
  "24": {
    title: "Generics",
    code: `class Box<T> {\n  private T value;\n  Box(T value) { this.value = value; }\n  T get() { return value; }\n}`,
  },
  "25": {
    title: "try/catch/finally",
    code: `try (BufferedReader br = new BufferedReader(new FileReader(path))) {\n  return br.readLine();\n} catch (IOException e) {\n  throw new UncheckedIOException(e);\n}`,
  },
  "26": {
    title: "throw vs throws",
    code: `void parse(String input) throws ParseException {\n  if (input.isBlank()) throw new ParseException("empty", 0);\n}`,
  },
  "27": {
    title: "Custom exception",
    code: `class OrderNotFoundException extends RuntimeException {\n  OrderNotFoundException(String id) { super("Order not found: " + id); }\n}`,
  },
  "30": {
    title: "Functional interface",
    code: `@FunctionalInterface\ninterface Operation {\n  int apply(int a, int b);\n}\nOperation add = (a, b) -> a + b;`,
  },
  "32": {
    title: "Optional",
    code: `Optional<User> user = repo.findById(id);\nString name = user.map(User::getName).orElse("guest");`,
  },
  "34": {
    title: "Synchronization",
    code: `private final Object lock = new Object();\nvoid increment() {\n  synchronized (lock) { count++; }\n}`,
  },
  "35": {
    title: "Thread states",
    code: `Thread t = new Thread(() -> System.out.println("run"));\nt.start(); // NEW -> RUNNABLE -> TERMINATED\nt.join();`,
  },
  "38": {
    title: "Buffered I/O",
    code: `try (BufferedWriter w = Files.newBufferedWriter(path)) {\n  w.write("hello");\n}`,
  },
  "39": {
    title: "Serialization",
    code: `class User implements Serializable {\n  private static final long serialVersionUID = 1L;\n  private String name;\n}`,
  },
  "41": {
    title: "PreparedStatement",
    code: `String sql = "INSERT INTO users(name) VALUES (?)";\ntry (PreparedStatement ps = conn.prepareStatement(sql)) {\n  ps.setString(1, name);\n  ps.executeUpdate();\n}`,
  },
  "42": {
    title: "Transaction",
    code: `conn.setAutoCommit(false);\ntry {\n  // statements...\n  conn.commit();\n} catch (SQLException e) {\n  conn.rollback();\n  throw e;\n}`,
  },
  "43": {
    title: "HTTP basics",
    code: `// GET safe/idempotent, POST create, PUT replace, PATCH partial, DELETE remove\n// 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Server Error`,
  },
  "44": {
    title: "Servlet sketch",
    code: `@WebServlet("/hello")\npublic class HelloServlet extends HttpServlet {\n  protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws IOException {\n    resp.getWriter().write("Hello");\n  }\n}`,
  },
  "45": {
    title: "JSP fragment",
    code: `<%-- hello.jsp --%>\n<%@ page contentType="text/html" %>\n<html><body><h1>\${request.getAttribute("title")}</h1></body></html>`,
  },
  "47": {
    title: "Spring DI",
    code: `@Service\nclass UserService {\n  private final UserRepository repo;\n  UserService(UserRepository repo) { this.repo = repo; }\n}`,
  },
  "49": {
    title: "Spring Boot starters",
    code: `<!-- pom.xml -->\n<dependency>\n  <groupId>org.springframework.boot</groupId>\n  <artifactId>spring-boot-starter-web</artifactId>\n</dependency>`,
  },
  "50": {
    title: "@SpringBootApplication",
    code: `@SpringBootApplication\npublic class Application {\n  public static void main(String[] args) {\n    SpringApplication.run(Application.class, args);\n  }\n}`,
  },
  "52": {
    title: "Profiles",
    code: `# application.yml\nspring:\n  profiles:\n    active: dev\n---\nspring.config.activate.on-profile: prod\nserver.port: 8080`,
  },
  "54": {
    title: "Microservices idea",
    code: `// Order Service owns orders DB; Inventory Service owns stock\n// Sync via REST/events (Kafka), not shared tables\n// API gateway + auth at edge`,
  },
};

patchTrack("src/data/fullstackTracks/nextjs/sections.json", nextjsPatches);
patchTrack("src/data/fullstackTracks/tailwind/sections.json", tailwindPatches);
patchTrack("src/data/fullstackTracks/java/sections.json", javaPatches);

console.log("Patched: react demo todo on #7, nextjs, tailwind #53, java theory-only cards");