export type CommandRecapRow = { command: string; purpose: string; note?: string };
export type CommandRecapGroup = { title: string; rows: CommandRecapRow[] };

export const gitCommandGroups: CommandRecapGroup[] = [
  {
    title: "Setup & identity",
    rows: [
      { command: "git --version", purpose: "Check Git is installed." },
      { command: "git config --global user.name \"Your Name\"", purpose: "Set name on commits." },
      { command: "git config --global user.email you@example.com", purpose: "Set email on commits." },
      { command: "git config --list", purpose: "Show all config (local + global)." },
      { command: "git help <command>", purpose: "Open help for a subcommand (e.g. git help commit)." },
    ],
  },
  {
    title: "Create & clone",
    rows: [
      { command: "git init", purpose: "Turn current folder into a new Git repository." },
      { command: "git clone <url>", purpose: "Copy a remote repo (with history) into a new folder." },
      { command: "git clone <url> my-folder", purpose: "Clone into a specific directory name." },
      { command: "git remote -v", purpose: "List remotes (fetch/push URLs)." },
      { command: "git remote add origin <url>", purpose: "Link local repo to a remote named origin." },
    ],
  },
  {
    title: "Status, diff & history",
    rows: [
      { command: "git status", purpose: "See staged/untracked files and branch name." },
      { command: "git diff", purpose: "Unstaged changes (working tree vs index)." },
      { command: "git diff --staged", purpose: "Staged changes (index vs last commit)." },
      { command: "git log", purpose: "Commit history (newest first)." },
      { command: "git log --oneline --graph --all", purpose: "Compact graph of all branches." },
      { command: "git show <commit>", purpose: "Show one commit: message + patch." },
    ],
  },
  {
    title: "Staging & commits",
    rows: [
      { command: "git add <file>", purpose: "Stage specific file(s)." },
      { command: "git add .", purpose: "Stage all changes in current directory (respects .gitignore)." },
      { command: "git add -p", purpose: "Interactively stage hunks." },
      { command: "git restore <file>", purpose: "Discard unstaged changes in file (Git 2.23+)." },
      { command: "git restore --staged <file>", purpose: "Unstage file, keep working copy changes." },
      { command: "git commit -m \"msg\"", purpose: "Create a commit with a message." },
      { command: "git commit --amend", purpose: "Change last commit message or add forgotten files.", note: "Rewrites history; avoid on shared branches." },
    ],
  },
  {
    title: "Branches",
    rows: [
      { command: "git branch", purpose: "List local branches (* = current)." },
      { command: "git branch <name>", purpose: "Create branch (stay on current branch)." },
      { command: "git switch <branch>", purpose: "Switch branch." },
      { command: "git switch -c <name>", purpose: "Create and switch to new branch." },
      { command: "git merge <branch>", purpose: "Merge branch into current branch." },
      { command: "git branch -d <name>", purpose: "Delete merged local branch." },
    ],
  },
  {
    title: "Remote: fetch, pull, push",
    rows: [
      { command: "git fetch", purpose: "Download remote updates without merging." },
      { command: "git pull", purpose: "Fetch + merge (or rebase if configured) current branch." },
      { command: "git pull --rebase", purpose: "Rebase local commits on top of remote." },
      { command: "git push", purpose: "Push current branch to its upstream." },
      { command: "git push -u origin <branch>", purpose: "Push branch and set upstream (first push)." },
    ],
  },
  {
    title: "Stash & undo",
    rows: [
      { command: "git stash", purpose: "Save uncommitted changes temporarily." },
      { command: "git stash push -u -m \"wip\"", purpose: "Stash including untracked files with a message." },
      { command: "git stash list", purpose: "List saved stashes." },
      { command: "git stash pop", purpose: "Apply newest stash and remove it from list." },
      { command: "git revert <commit>", purpose: "New commit that undoes a past commit (safe for shared history)." },
      { command: "git reset --soft HEAD~1", purpose: "Undo last commit but keep changes staged." },
      { command: "git reset --hard HEAD~1", purpose: "Remove last commit and discard changes.", note: "Destructive." },
    ],
  },
  {
    title: "Rebase, cherry-pick & bisect",
    rows: [
      { command: "git rebase origin/main", purpose: "Replay your branch commits on latest main (local feature branch)." },
      { command: "git cherry-pick <sha>", purpose: "Apply a specific commit onto current branch (hotfixes)." },
      { command: "git bisect start", purpose: "Begin binary search for a bad commit." },
      { command: "git bisect good <tag> && git bisect bad", purpose: "Mark known good and bad endpoints." },
      { command: "git bisect run npm test", purpose: "Automate bisect with a test script." },
      { command: "git reflog", purpose: "Recover “lost” commits after reset or rebase.", note: "Local safety net." },
    ],
  },
  {
    title: "GitHub CLI (gh)",
    rows: [
      { command: "gh auth login", purpose: "Authenticate GitHub CLI." },
      { command: "gh pr create --fill", purpose: "Open a PR using commit messages as body." },
      { command: "gh pr checkout 123", purpose: "Check out a pull request locally." },
      { command: "gh run list", purpose: "List GitHub Actions workflow runs." },
    ],
  },
];

export const reactCommandGroups: CommandRecapGroup[] = [
  {
    title: "Create a React project",
    rows: [
      {
        command: "npm create vite@latest my-app -- --template react-ts",
        purpose: "New Vite + React + TypeScript app (modern default).",
      },
      { command: "npm create vite@latest my-app -- --template react", purpose: "Same stack using JavaScript instead of TS." },
      {
        command: "npx create-react-app my-app",
        purpose: "Legacy CRA scaffold; still seen in older tutorials.",
        note: "Prefer Vite or a framework (Next.js) for new projects.",
      },
      { command: "cd my-app && npm install", purpose: "Install dependencies after scaffold." },
    ],
  },
  {
    title: "Dev & build",
    rows: [
      { command: "npm run dev", purpose: "Start Vite dev server with HMR (usually http://localhost:5173)." },
      { command: "npm run build", purpose: "Production build to dist/." },
      { command: "npm run preview", purpose: "Locally preview the production build." },
      { command: "npm start", purpose: "In CRA, runs development server (not the same as Vite’s dev script name)." },
    ],
  },
  {
    title: "Lint & test (common)",
    rows: [
      { command: "npx eslint .", purpose: "Run ESLint on the project." },
      { command: "npm test", purpose: "Run test script if defined (e.g. Vitest/Jest)." },
      { command: "npx vitest", purpose: "Run Vitest directly when configured." },
    ],
  },
  {
    title: "Concepts → what you type",
    rows: [
      { command: "import { useState } from \"react\"", purpose: "Import a hook from the react package." },
      { command: "export default function App()", purpose: "Default export of a component (common in Vite entry)." },
      { command: "export function Button()", purpose: "Named export; import with { Button }." },
      { command: "<StrictMode>", purpose: "Dev-only extra checks; wrap root in main.tsx." },
    ],
  },
];

export const nodeCommandGroups: CommandRecapGroup[] = [
  {
    title: "Run JavaScript",
    rows: [
      { command: "node app.js", purpose: "Execute a file with Node." },
      { command: "node --version", purpose: "Print Node.js version." },
      { command: "node --inspect app.js", purpose: "Start with Chrome DevTools debugger attached." },
      { command: "node -e \"console.log(1+1)\"", purpose: "Run a one-line script without a file." },
    ],
  },
  {
    title: "npm project lifecycle",
    rows: [
      { command: "npm init -y", purpose: "Create package.json with defaults in current folder." },
      { command: "npm install", purpose: "Install all dependencies from package.json (creates node_modules)." },
      { command: "npm install express", purpose: "Add a runtime dependency and update package.json." },
      { command: "npm install -D nodemon", purpose: "Add a devDependency (-D)." },
      { command: "npm uninstall <pkg>", purpose: "Remove a package from the project." },
      { command: "npm run <script>", purpose: "Run a script from the \"scripts\" section of package.json." },
      { command: "npx <pkg>", purpose: "Run a package binary without global install (e.g. npx tsx file.ts)." },
    ],
  },
  {
    title: "Useful npm commands",
    rows: [
      { command: "npm outdated", purpose: "List dependencies that have newer versions." },
      { command: "npm update", purpose: "Update packages within semver ranges in package.json." },
      { command: "npm ls", purpose: "Show dependency tree." },
      { command: "npm cache clean --force", purpose: "Clear npm cache if installs act weird.", note: "Use sparingly." },
    ],
  },
  {
    title: "Modules (CommonJS vs ESM)",
    rows: [
      { command: "const fs = require(\"fs\")", purpose: "CommonJS require (typical in older Node or .cjs files)." },
      { command: "import fs from \"node:fs\"", purpose: "ESM import (type: module or .mjs)." },
      { command: "\"type\": \"module\" in package.json", purpose: "Treat .js files as ES modules." },
    ],
  },
  {
    title: "PM2 (production process manager)",
    rows: [
      { command: "pm2 start app.js -i max", purpose: "Cluster mode across all CPU cores." },
      { command: "pm2 start npm --name api -- run start", purpose: "Run package.json start script under PM2." },
      { command: "pm2 logs api --lines 100", purpose: "Tail application logs." },
      { command: "pm2 reload api", purpose: "Zero-downtime reload (cluster)." },
      { command: "pm2 save && pm2 startup", purpose: "Restore processes after server reboot." },
    ],
  },
  {
    title: "Express / debugging (quick)",
    rows: [
      { command: "DEBUG=express:* node server.js", purpose: "Verbose Express debug logging (dev)." },
      { command: "NODE_ENV=production node server.js", purpose: "Typical production runtime flag." },
      { command: "node --trace-warnings app.js", purpose: "Print stack traces for process warnings." },
    ],
  },
];

export const nextCommandGroups: CommandRecapGroup[] = [
  {
    title: "Create a Next.js app",
    rows: [
      { command: "npx create-next-app@latest", purpose: "Interactive wizard: App Router, TS, ESLint, Tailwind, etc." },
      {
        command: "npx create-next-app@latest my-app --ts --tailwind --eslint --app --src-dir --import-alias \"@/*\"",
        purpose: "Non-interactive example with common flags.",
      },
    ],
  },
  {
    title: "Dev & production",
    rows: [
      { command: "npm run dev", purpose: "Start dev server (default http://localhost:3000)." },
      { command: "npm run build", purpose: "Production build (.next output)." },
      { command: "npm run start", purpose: "Run production server after build." },
      { command: "npx next info", purpose: "Print environment info for bug reports." },
    ],
  },
  {
    title: "Next CLI (npx next …)",
    rows: [
      { command: "npx next lint", purpose: "Run Next.js ESLint setup." },
      { command: "npx next build", purpose: "Same as npm run build if script delegates to next build." },
      { command: "npx next dev -p 4000", purpose: "Dev server on another port." },
    ],
  },
  {
    title: "Where things live (mental model)",
    rows: [
      { command: "app/", purpose: "App Router routes, layouts, page.tsx, route handlers." },
      { command: "pages/", purpose: "Pages Router (legacy); still supported if you chose it." },
      { command: "public/", purpose: "Static files served at /filename." },
      { command: "next.config.js / .mjs / .ts", purpose: "Framework configuration." },
    ],
  },
];

export const tailwindCommandGroups: CommandRecapGroup[] = [
  {
    title: "Install (Vite + Tailwind v4 style)",
    rows: [
      { command: "npm install tailwindcss @tailwindcss/postcss postcss", purpose: "Core packages for Tailwind v4 with PostCSS." },
      {
        command: "@import \"tailwindcss\"; in CSS",
        purpose: "Single import in your global CSS entry (per current Tailwind + Vite docs).",
      },
      {
        command: "postcss.config + Vite",
        purpose: "Wire @tailwindcss/postcss in PostCSS so Vite processes utility classes.",
        note: "Follow tailwindcss.com/docs for your bundler.",
      },
    ],
  },
  {
    title: "Dev & build",
    rows: [
      { command: "npm run dev", purpose: "Dev server; Tailwind classes are generated from scanned files." },
      { command: "npm run build", purpose: "Production build; unused styles stripped (content detection)." },
    ],
  },
  {
    title: "CLI (when used)",
    rows: [
      { command: "npx tailwindcss -i ./src/input.css -o ./dist/output.css --watch", purpose: "Standalone CLI build/watch (older or custom pipelines)." },
    ],
  },
  {
    title: "Patterns you’ll use in className",
    rows: [
      { command: "flex items-center justify-between gap-4", purpose: "Flex row, vertical center, space-between, gap." },
      { command: "md:grid md:grid-cols-2", purpose: "Responsive: 2 columns from md breakpoint up." },
      { command: "hover:bg-zinc-100 dark:bg-zinc-900", purpose: "State + dark variant examples." },
      { command: "className={cn(base, condition && \"text-red-500\")}", purpose: "Conditional classes (often with clsx or tailwind-merge)." },
    ],
  },
];

export const typescriptCommandGroups: CommandRecapGroup[] = [
  {
    title: "Compiler (tsc)",
    rows: [
      { command: "npm install -D typescript", purpose: "Add TypeScript to a project." },
      { command: "npx tsc --init", purpose: "Create tsconfig.json with defaults." },
      { command: "npx tsc", purpose: "Typecheck and emit JS per tsconfig (if noEmit: false)." },
      { command: "npx tsc --noEmit", purpose: "Typecheck only; no output files." },
      { command: "npx tsc --watch", purpose: "Recompile on file changes." },
    ],
  },
  {
    title: "Run TS files directly",
    rows: [
      { command: "npx tsx src/script.ts", purpose: "Execute TypeScript with esbuild-powered tsx (fast)." },
      { command: "npx ts-node src/script.ts", purpose: "Run TS via ts-node (classic; often needs tsconfig paths)." },
    ],
  },
  {
    title: "tsconfig ideas",
    rows: [
      { command: "\"strict\": true", purpose: "Enable strict type-checking (recommended)." },
      { command: "\"noUncheckedIndexedAccess\": true", purpose: "Array/object index access may be undefined." },
      { command: "\"paths\": { \"@/*\": [\"./src/*\"] }", purpose: "Path aliases; pair with bundler resolver." },
    ],
  },
  {
    title: "Types you’ll mention in interviews",
    rows: [
      { command: "type ID = string", purpose: "Type alias." },
      { command: "interface User { id: string }", purpose: "Object shape; open to declaration merging." },
      { command: "function fn<T>(x: T): T", purpose: "Generic function." },
      { command: "as const", purpose: "Infer narrowest literal types." },
      { command: "satisfies", purpose: "Check value matches type without widening." },
    ],
  },
];

export const dockerCommandGroups: CommandRecapGroup[] = [
  {
    title: "Images & build",
    rows: [
      { command: "docker build -t app:v1 .", purpose: "Build an image from a Dockerfile in current directory." },
      { command: "docker build --no-cache -t app:v1 .", purpose: "Force clean build without cached layers." },
      { command: "docker images", purpose: "List all local images." },
      { command: "docker rmi <image_id>", purpose: "Remove local image." },
      { command: "docker tag app:v1 registry/app:v1", purpose: "Tag image for remote registry." },
      { command: "docker push registry/app:v1", purpose: "Push image to container registry." },
    ],
  },
  {
    title: "Containers & lifecycle",
    rows: [
      { command: "docker run -d -p 3000:3000 --name web app:v1", purpose: "Run container in background with port forwarding." },
      { command: "docker run -it --rm ubuntu bash", purpose: "Run interactive container, remove on exit." },
      { command: "docker ps", purpose: "List running containers." },
      { command: "docker ps -a", purpose: "List all containers (running and stopped)." },
      { command: "docker logs -f --tail 100 web", purpose: "Stream container logs (last 100 lines)." },
      { command: "docker exec -it web /bin/sh", purpose: "Open shell inside running container." },
      { command: "docker stop web && docker rm web", purpose: "Stop and delete container." },
    ],
  },
  {
    title: "Docker Compose",
    rows: [
      { command: "docker compose up -d --build", purpose: "Build and start all services in detached mode." },
      { command: "docker compose down -v", purpose: "Stop services and delete named volumes." },
      { command: "docker compose logs -f <service>", purpose: "Tail logs for a specific compose service." },
      { command: "docker compose exec <service> sh", purpose: "Execute shell in a compose service." },
    ],
  },
  {
    title: "Cleanup & disk management",
    rows: [
      { command: "docker system df", purpose: "Show Docker disk usage." },
      { command: "docker system prune -a --volumes", purpose: "Prune all unused containers, networks, images, and volumes." },
    ],
  },
];

export const k8sCommandGroups: CommandRecapGroup[] = [
  {
    title: "Cluster status & resources",
    rows: [
      { command: "kubectl get pods,svc,deploy -o wide", purpose: "List pods, services, and deployments with node IPs." },
      { command: "kubectl get all -n <namespace>", purpose: "List all resources in a given namespace." },
      { command: "kubectl describe pod <pod-name>", purpose: "Inspect pod events, crash loops, and resource limits." },
      { command: "kubectl top pods / kubectl top nodes", purpose: "View CPU & memory utilization (Metrics Server required)." },
    ],
  },
  {
    title: "Logs & debugging",
    rows: [
      { command: "kubectl logs -f <pod-name> -c <container>", purpose: "Stream container logs." },
      { command: "kubectl logs --previous <pod-name>", purpose: "Print logs for previous failed container instance." },
      { command: "kubectl exec -it <pod-name> -- /bin/sh", purpose: "Open interactive shell inside pod." },
      { command: "kubectl port-forward svc/<service> 8080:80", purpose: "Forward local port 8080 to cluster service port 80." },
    ],
  },
  {
    title: "Deployments & rollouts",
    rows: [
      { command: "kubectl apply -f ./k8s/", purpose: "Apply all declarative YAML manifests in directory." },
      { command: "kubectl rollout status deployment/<name>", purpose: "Watch deployment rollout progress." },
      { command: "kubectl rollout restart deployment/<name>", purpose: "Trigger rolling restart without config change." },
      { command: "kubectl rollout undo deployment/<name>", purpose: "Rollback deployment to previous revision." },
      { command: "kubectl scale deployment/<name> --replicas=5", purpose: "Imperatively scale pod replica count." },
    ],
  },
];

export const redisCommandGroups: CommandRecapGroup[] = [
  {
    title: "Key-Value & Strings",
    rows: [
      { command: "SET user:1 '{\"name\":\"Alex\"}' EX 3600", purpose: "Set key with TTL expiration in seconds." },
      { command: "GET user:1", purpose: "Get value by key." },
      { command: "INCR rate:user:1", purpose: "Atomic integer increment (great for rate limiting)." },
      { command: "EXPIRE user:1 60", purpose: "Set expiration timeout on existing key." },
      { command: "TTL user:1", purpose: "Check remaining time to live in seconds (-1: none, -2: expired)." },
    ],
  },
  {
    title: "Hashes & Data Structures",
    rows: [
      { command: "HSET user:100 name \"Alice\" role \"admin\"", purpose: "Store field-value pairs inside a Redis Hash." },
      { command: "HGETALL user:100", purpose: "Retrieve all fields and values from a hash." },
      { command: "LPUSH queue:jobs \"job_123\" && RPOP queue:jobs", purpose: "List-based FIFO job queue push & pop." },
      { command: "SADD session:active \"sess_1\" && SISMEMBER session:active \"sess_1\"", purpose: "Set add and membership check O(1)." },
      { command: "ZADD leaderboard 1500 \"user_a\" && ZREVRANGE leaderboard 0 9 WITHSCORES", purpose: "Sorted Set add & top 10 rank query." },
    ],
  },
  {
    title: "Server & diagnostics",
    rows: [
      { command: "redis-cli -h localhost -p 6379 ping", purpose: "Health-check Redis instance (returns PONG)." },
      { command: "INFO memory", purpose: "Inspect allocated memory and fragmentation ratio." },
      { command: "MONITOR", purpose: "Stream all live queries received by Redis in real-time (dev only)." },
    ],
  },
];

export const linuxCommandGroups: CommandRecapGroup[] = [
  {
    title: "Process & port inspection",
    rows: [
      { command: "lsof -i :3000 || netstat -tulnp | grep 3000", purpose: "Find PID listening on specific port." },
      { command: "ps aux | grep node", purpose: "List all running Node.js processes with PID and memory." },
      { command: "kill -9 <PID>", purpose: "Force kill process by PID." },
      { command: "htop / top", purpose: "Interactive real-time CPU & memory monitor." },
    ],
  },
  {
    title: "Network & HTTP testing",
    rows: [
      { command: "curl -iv -X POST http://api.com/v1 -H \"Content-Type: application/json\" -d '{\"k\":\"v\"}'", purpose: "Verbose HTTP POST request inspection." },
      { command: "curl -s http://api.com/data | jq '.items[0]'", purpose: "Pipe JSON API response into jq for parsing." },
      { command: "ping -c 4 google.com", purpose: "Send 4 ICMP echo packets to test network latency." },
      { command: "nc -zv 127.0.0.1 5432", purpose: "Netcat port connectivity test." },
    ],
  },
  {
    title: "File search & log analysis",
    rows: [
      { command: "tail -f -n 100 /var/log/app.log", purpose: "Follow live log file output." },
      { command: "grep -rn \"ERROR\" ./src", purpose: "Recursive search for string across files with line numbers." },
      { command: "find . -name \"*.log\" -mtime +7 -delete", purpose: "Find and delete log files older than 7 days." },
      { command: "df -h && free -m", purpose: "Show disk space and available RAM in human-readable units." },
    ],
  },
];

export const sqlCommandGroups: CommandRecapGroup[] = [
  {
    title: "PostgreSQL administration",
    rows: [
      { command: "psql -U postgres -d mydb -h localhost", purpose: "Connect to Postgres interactive shell." },
      { command: "\\dt+ / \\d+ table_name", purpose: "List tables with sizes / describe table columns & indexes." },
      { command: "EXPLAIN (ANALYZE, BUFFERS) SELECT * FROM users WHERE email = 'a@b.com';", purpose: "Show actual query execution plan, timings, and cache hits." },
      { command: "pg_dump -U postgres -d mydb -F c -b -v -f mydb.dump", purpose: "Create compressed custom binary database backup." },
      { command: "pg_restore -U postgres -d mydb -v mydb.dump", purpose: "Restore custom format database backup." },
    ],
  },
  {
    title: "MySQL & General SQL",
    rows: [
      { command: "mysql -u root -p -e \"SHOW PROCESSLIST;\"", purpose: "List active client connections and slow queries." },
      { command: "CREATE INDEX CONCURRENTLY idx_users_email ON users(email);", purpose: "Build index without locking table writes (Postgres)." },
      { command: "VACUUM ANALYZE table_name;", purpose: "Reclaim dead tuples and update query planner statistics." },
    ],
  },
];

export const javaCommandGroups: CommandRecapGroup[] = [
  {
    title: "JDK & compile",
    rows: [
      { command: "java -version", purpose: "Installed JRE/JDK version." },
      { command: "javac App.java", purpose: "Compile Java source to .class files." },
      { command: "java com.example.App", purpose: "Run main class (classpath must include package path)." },
      { command: "jar tf app.jar", purpose: "List contents of a JAR." },
    ],
  },
  {
    title: "Maven",
    rows: [
      { command: "mvn -v", purpose: "Maven and Java version." },
      { command: "mvn clean", purpose: "Delete target/ build output." },
      { command: "mvn test", purpose: "Run unit tests." },
      { command: "mvn package -DskipTests", purpose: "Build JAR/WAR without tests." },
      { command: "mvn spring-boot:run", purpose: "Start Spring Boot app from source (dev)." },
      { command: "mvn dependency:tree", purpose: "Print dependency tree (conflict debugging)." },
    ],
  },
  {
    title: "Gradle",
    rows: [
      { command: "./gradlew tasks", purpose: "List available Gradle tasks." },
      { command: "./gradlew test", purpose: "Run tests." },
      { command: "./gradlew bootRun", purpose: "Spring Boot run task (with plugin)." },
      { command: "./gradlew build", purpose: "Compile, test, and assemble artifacts." },
    ],
  },
  {
    title: "Spring Boot JAR",
    rows: [
      { command: "java -jar target/app-0.0.1-SNAPSHOT.jar", purpose: "Run packaged Spring Boot fat JAR." },
      { command: "SPRING_PROFILES_ACTIVE=prod java -jar app.jar", purpose: "Run with prod profile." },
      { command: "curl -s localhost:8080/actuator/health", purpose: "Health check when Actuator is enabled." },
    ],
  },
];

export const httpCommandGroups: CommandRecapGroup[] = [
  {
    title: "curl (REST debugging)",
    rows: [
      { command: "curl -i https://api.example.com/users", purpose: "Show response headers + body." },
      { command: "curl -X POST -H \"Content-Type: application/json\" -d '{\"x\":1}' URL", purpose: "JSON POST request." },
      { command: "curl -o /dev/null -s -w '%{http_code}\\n' URL", purpose: "Print only HTTP status code." },
      { command: "curl -H \"Authorization: Bearer $TOKEN\" URL", purpose: "Authenticated API call." },
    ],
  },
  {
    title: "httpie (optional CLI)",
    rows: [
      { command: "http GET api.example.com/users", purpose: "Readable request/response (if httpie installed)." },
      { command: "http POST api.example.com/login email=a@b.com password=secret", purpose: "Form-style POST." },
    ],
  },
  {
    title: "OpenAPI / codegen",
    rows: [
      { command: "npx @openapitools/openapi-generator-cli generate -i openapi.yaml -g typescript-fetch -o src/api", purpose: "Generate typed API client from OpenAPI spec." },
    ],
  },
];

export const mongodbCommandGroups: CommandRecapGroup[] = [
  {
    title: "mongosh connect",
    rows: [
      { command: "mongosh mongodb://127.0.0.1:27017/mydb", purpose: "Local shell connection." },
      { command: "mongosh \"$MONGODB_URI\"", purpose: "Connect using env var (Atlas/local)." },
      { command: "show dbs / show collections", purpose: "List databases and collections." },
    ],
  },
  {
    title: "CRUD & indexes",
    rows: [
      { command: "db.users.find({ status: \"active\" }).limit(20)", purpose: "Query with filter and limit." },
      { command: "db.users.insertOne({ email: \"a@b.com\" })", purpose: "Insert one document." },
      { command: "db.users.updateOne({ _id }, { $set: { name: \"A\" } })", purpose: "Update fields." },
      { command: "db.orders.createIndex({ userId: 1, createdAt: -1 })", purpose: "Compound index for common query." },
    ],
  },
];

export const pythonCommandGroups: CommandRecapGroup[] = [
  {
    title: "venv & pip",
    rows: [
      { command: "python -m venv .venv", purpose: "Create virtual environment." },
      { command: "source .venv/bin/activate", purpose: "Activate venv (Linux/macOS)." },
      { command: ".venv\\Scripts\\activate", purpose: "Activate venv (Windows)." },
      { command: "pip install -r requirements.txt", purpose: "Install pinned dependencies." },
      { command: "pip freeze > requirements.txt", purpose: "Export current packages." },
    ],
  },
  {
    title: "Run & quality",
    rows: [
      { command: "python -m pytest -q", purpose: "Run test suite." },
      { command: "uvicorn main:app --reload --port 8000", purpose: "FastAPI dev server with reload." },
      { command: "python -m black .", purpose: "Format code (if Black installed)." },
    ],
  },
];

export const golangCommandGroups: CommandRecapGroup[] = [
  {
    title: "go toolchain",
    rows: [
      { command: "go version", purpose: "Go compiler version." },
      { command: "go mod init example.com/myapp", purpose: "Initialize module in new project." },
      { command: "go mod tidy", purpose: "Add/remove modules to match imports." },
      { command: "go run .", purpose: "Compile and run package main." },
      { command: "go test ./...", purpose: "Run all tests recursively." },
      { command: "go build -o bin/api ./cmd/api", purpose: "Build binary to bin/api." },
    ],
  },
  {
    title: "Diagnostics",
    rows: [
      { command: "go test -race ./...", purpose: "Race detector in tests." },
      { command: "go vet ./...", purpose: "Static analysis for suspicious constructs." },
      { command: "go tool pprof http://localhost:6060/debug/pprof/profile", purpose: "CPU profile (with net/http/pprof imported)." },
    ],
  },
];

export const cloudCommandGroups: CommandRecapGroup[] = [
  {
    title: "AWS CLI (essentials)",
    rows: [
      { command: "aws sts get-caller-identity", purpose: "Verify credentials and account." },
      { command: "aws s3 ls s3://my-bucket/", purpose: "List bucket objects." },
      { command: "aws s3 cp ./file.zip s3://my-bucket/path/", purpose: "Upload file to S3." },
      { command: "aws lambda list-functions", purpose: "List Lambda functions in region." },
    ],
  },
  {
    title: "Terraform",
    rows: [
      { command: "terraform init", purpose: "Download providers and initialize backend." },
      { command: "terraform plan", purpose: "Preview infrastructure changes." },
      { command: "terraform apply", purpose: "Apply planned changes." },
      { command: "terraform fmt -recursive", purpose: "Format .tf files." },
    ],
  },
];

export const observabilityCommandGroups: CommandRecapGroup[] = [
  {
    title: "Logs (journald / Docker)",
    rows: [
      { command: "journalctl -u myservice -f", purpose: "Follow systemd service logs (Linux)." },
      { command: "docker logs -f --since 10m <container>", purpose: "Recent container logs." },
    ],
  },
  {
    title: "Metrics & traces (ops)",
    rows: [
      { command: "curl -s localhost:9090/api/v1/query?query=up", purpose: "Prometheus instant query example." },
      { command: "kubectl top pods", purpose: "Pod CPU/memory (metrics-server)." },
    ],
  },
];

export const securityCliCommandGroups: CommandRecapGroup[] = [
  {
    title: "TLS & secrets hygiene",
    rows: [
      { command: "openssl s_client -connect api.example.com:443 -servername api.example.com", purpose: "Inspect TLS certificate chain." },
      { command: "gitleaks detect --source .", purpose: "Scan repo for committed secrets (example tool)." },
      { command: "npm audit --production", purpose: "Known vulnerabilities in production deps." },
    ],
  },
];

export const nginxCommandGroups: CommandRecapGroup[] = [
  {
    title: "Nginx admin",
    rows: [
      { command: "nginx -t", purpose: "Test config syntax." },
      { command: "systemctl reload nginx", purpose: "Reload config without dropping connections." },
      { command: "tail -f /var/log/nginx/access.log", purpose: "Live access log tail." },
    ],
  },
];

/** Flatten Docker + K8s for deploy track sidebar. */
export const containersCommandGroups: CommandRecapGroup[] = [...dockerCommandGroups, ...k8sCommandGroups];

/** Redis-focused recap for caching track. */
export const cachingCommandGroups: CommandRecapGroup[] = redisCommandGroups;

/** Linux/network CLI often used with CS fundamentals. */
export const csFundamentalsCommandGroups: CommandRecapGroup[] = linuxCommandGroups;

export const postmanCommandGroups: CommandRecapGroup[] = [
  {
    title: "Postman essentials",
    rows: [
      { command: "New → HTTP Request → Save to Collection", purpose: "Organize APIs by feature/service." },
      { command: "Environment: baseUrl, accessToken", purpose: "Switch dev/stage/prod without editing URLs." },
      { command: "Authorization: Bearer Token → {{accessToken}}", purpose: "Attach JWT to all requests in folder." },
      { command: "Tests tab: pm.test(\"status\", () => pm.response.to.have.status(200))", purpose: "Automated checks in collection runner." },
      { command: "Runner → Run collection", purpose: "Regression sweep before frontend integration." },
    ],
  },
];

export const gitlabCiCommandGroups: CommandRecapGroup[] = [
  {
    title: "GitLab CI (.gitlab-ci.yml)",
    rows: [
      { command: "stages: [test, build, deploy]", purpose: "Pipeline stage order." },
      { command: "image: node:20 / eclipse-temurin:17-jdk", purpose: "Job container image." },
      { command: "script: - mvn test / npm run test", purpose: "Commands run in each job." },
      { command: "artifacts: paths: [target/*.jar]", purpose: "Pass build outputs to deploy stage." },
      { command: "only: / rules: - if: $CI_COMMIT_BRANCH == \"main\"", purpose: "When jobs run (prefer rules: in modern GitLab)." },
    ],
  },
  {
    title: "GitLab CLI / ops",
    rows: [
      { command: "glab ci view", purpose: "Watch pipeline status (GitLab CLI)." },
      { command: "glab mr create", purpose: "Open merge request from terminal." },
    ],
  },
];

export const testingCommandGroups: CommandRecapGroup[] = [
  {
    title: "JUnit & Maven/Gradle",
    rows: [
      { command: "./mvnw test", purpose: "Run all unit/integration tests (Maven Wrapper)." },
      { command: "./mvnw -Dtest=EmployeeServiceTest test", purpose: "Run a single test class." },
      { command: "./mvnw verify", purpose: "Tests plus integration/quality gates (if configured)." },
      { command: "./gradlew test", purpose: "Run tests in a Gradle project." },
      { command: "./gradlew test --tests \"*Employee*\"", purpose: "Gradle: filter test classes by pattern." },
    ],
  },
  {
    title: "Playwright & frontend tests",
    rows: [
      { command: "npx playwright test", purpose: "Run E2E tests headless." },
      { command: "npx playwright test --ui", purpose: "Interactive UI mode for debugging." },
      { command: "npx playwright show-report", purpose: "Open HTML report after a run." },
      { command: "npx playwright codegen http://localhost:5173", purpose: "Record actions into a starter spec." },
      { command: "npx vitest run", purpose: "Run Vitest unit/component tests." },
    ],
  },
  {
    title: "Postman & Newman (CLI)",
    rows: [
      { command: "newman run collection.json -e staging.json", purpose: "Run Postman collection from CI/shell." },
      { command: "newman run collection.json --reporters cli,junit", purpose: "Emit JUnit XML for GitLab/Jenkins." },
    ],
  },
  {
    title: "Docker for test DB",
    rows: [
      { command: "docker compose -f docker-compose.test.yml up -d", purpose: "Start deps (e.g. Postgres) for local/CI tests." },
      { command: "docker run --rm -p 5432:5432 -e POSTGRES_PASSWORD=test postgres:16-alpine", purpose: "Ephemeral Postgres for manual API testing." },
    ],
  },
  {
    title: "Load & a11y (optional)",
    rows: [
      { command: "k6 run script.js", purpose: "Run k6 load test script." },
      { command: "npx playwright test --grep @smoke", purpose: "Run tagged smoke subset only." },
    ],
  },
  {
    title: "Karate, Selenium & Appium",
    rows: [
      { command: "./mvnw test -Dtest=KarateRunner", purpose: "Run Karate feature suite via JUnit runner." },
      { command: "appium", purpose: "Start Appium server (default port 4723)." },
      { command: "appium driver doctor", purpose: "Check UiAutomator2/XCUITest driver setup." },
      { command: "java -jar selenium-server.jar standalone", purpose: "Local Selenium Grid 4 standalone (legacy setups)." },
    ],
  },
];

export const starInterviewCommandGroups: CommandRecapGroup[] = [
  {
    title: "STAR answer prep",
    rows: [
      { command: "Situation (1–2 sentences)", purpose: "Context: team, product, constraint — no jargon dump." },
      { command: "Task", purpose: "Your responsibility, not the whole team's." },
      { command: "Action", purpose: "What you did — tech choices, collaboration, tradeoffs." },
      { command: "Result", purpose: "Metric or outcome + one lesson learned." },
    ],
  },
];

export const systemDesignInterviewCommandGroups: CommandRecapGroup[] = [
  {
    title: "45-minute design timeline",
    rows: [
      { command: "0–5 min: clarify", purpose: "Users, scale, read/write ratio, latency, consistency." },
      { command: "5–15 min: API + data", purpose: "REST/JSON shapes, core tables or KV keys." },
      { command: "15–30 min: diagram", purpose: "LB, app tier, cache, DB, queue — label bottlenecks." },
      { command: "30–40 min: deep dive", purpose: "One path: cache, sharding, or failure mode." },
      { command: "40–45 min: tradeoffs", purpose: "What you'd monitor; MVP vs phase 2." },
    ],
  },
];

export const dsaInterviewCommandGroups: CommandRecapGroup[] = [
  {
    title: "Live coding checklist",
    rows: [
      { command: "Restate + example", purpose: "Confirm input/output and edge cases aloud." },
      { command: "Brute force → optimize", purpose: "Name complexity before coding." },
      { command: "Talk while typing", purpose: "Interviewers score communication." },
      { command: "Test walkthrough", purpose: "Dry-run empty, single, typical, large." },
    ],
  },
];

export const interview129StudyCommandGroups: CommandRecapGroup[] = [
  {
    title: "129 Q&A study loop",
    rows: [
      { command: "Part 1–2: Java + Spring", purpose: "Core language, Boot, Security/JWT — daily drill." },
      { command: "Part 3–4: JPA + React", purpose: "SQL/N+1 then hooks/TS — tie to resume." },
      { command: "Part 5–6: Projects + coding", purpose: "Say stories aloud; time box coding answers." },
      { command: "Part 7: extras", purpose: "SOLID, Docker, CI — same day as mock playbook." },
    ],
  },
];

export const frontendEngCommandGroups: CommandRecapGroup[] = [
  {
    title: "Testing CLIs",
    rows: [
      { command: "npx vitest run", purpose: "Run unit/component tests (Vitest)." },
      { command: "npx playwright test", purpose: "Run end-to-end tests headless." },
      { command: "npx playwright test --ui", purpose: "Interactive Playwright UI mode." },
      { command: "npx msw init public/", purpose: "Scaffold Mock Service Worker for API mocks." },
    ],
  },
  {
    title: "Performance & a11y",
    rows: [
      { command: "npx lighthouse https://localhost:5173 --view", purpose: "Lighthouse audit (needs running dev server)." },
      { command: "npx @axe-core/cli https://yoursite.com", purpose: "Automated accessibility scan (example)." },
    ],
  },
];

export const qaBrowserCommandGroups: CommandRecapGroup[] = [
  {
    title: "Page changes & navigation",
    rows: [
      { command: "driver.get(url)  |  await page.goto(url)", purpose: "Open a URL in Selenium (Java) or Playwright (JS/TS)." },
      { command: "driver.navigate().back()  |  await page.goBack()", purpose: "Navigate back one page in browser history." },
      { command: "driver.navigate().forward()  |  await page.goForward()", purpose: "Navigate forward one page in browser history." },
      { command: "driver.navigate().refresh()  |  await page.reload()", purpose: "Refresh / reload the current page." },
      { command: "driver.getCurrentUrl()  |  page.url()", purpose: "Read the current page URL." },
      { command: "driver.getTitle()  |  await page.title()", purpose: "Read the current browser tab title." },
      { command: "driver.close() / driver.quit()  |  page.close()", purpose: "Close current tab or quit the entire browser session." },
    ],
  },
  {
    title: "Cursor / mouse movements & clicks",
    rows: [
      { command: "el.click()  |  await locator.click()", purpose: "Left-click an element." },
      { command: "actions.moveToElement(el).perform()  |  await locator.hover()", purpose: "Move cursor / hover over an element (menus, tooltips)." },
      { command: "actions.moveByOffset(x, y).perform()  |  await page.mouse.move(x, y)", purpose: "Move mouse cursor to X, Y coordinates." },
      { command: "actions.doubleClick(el).perform()  |  await locator.dblclick()", purpose: "Double-click an element." },
      { command: "actions.contextClick(el).perform()  |  await locator.click({ button: \"right\" })", purpose: "Right-click (context menu) on an element." },
      { command: "actions.dragAndDrop(src, dest).perform()  |  await src.dragTo(dest)", purpose: "Drag source element and drop onto target element." },
    ],
  },
  {
    title: "Typing & keyboard actions",
    rows: [
      { command: "el.sendKeys(\"text\")  |  await locator.fill(\"text\")", purpose: "Type text into an input (Playwright fill clears first)." },
      { command: "el.clear()  |  await locator.clear()", purpose: "Clear existing text from an input field." },
      { command: "el.sendKeys(Keys.ENTER)  |  await locator.press(\"Enter\")", purpose: "Press special keys (Enter, Tab, Escape, ArrowDown)." },
      { command: "actions.keyDown(Keys.CONTROL).sendKeys(\"a\").keyUp(Keys.CONTROL).perform()  |  page.keyboard.press(\"Control+a\")", purpose: "Run keyboard shortcut combinations (Select All, Copy, Paste)." },
    ],
  },
  {
    title: "Dropdowns, checkboxes & scrolling",
    rows: [
      { command: "new Select(el).selectByVisibleText(\"India\")  |  await locator.selectOption(\"India\")", purpose: "Select option in a <select> dropdown (also selectByValue / selectByIndex)." },
      { command: "if (!el.isSelected()) el.click()  |  await locator.check() / uncheck()", purpose: "Toggle or set checkbox / radio button state." },
      { command: "((JavascriptExecutor)driver).executeScript(\"arguments[0].scrollIntoView(true);\", el)  |  await locator.scrollIntoViewIfNeeded()", purpose: "Scroll page until element is in the viewport." },
      { command: "js.executeScript(\"window.scrollBy(0, 500)\")  |  await page.mouse.wheel(0, 500)", purpose: "Scroll page vertically by pixel offset." },
      { command: "fileInput.sendKeys(\"C:\\\\file.png\")  |  await locator.setInputFiles(\"file.png\")", purpose: "Upload a file without interacting with the OS dialog." },
    ],
  },
  {
    title: "Checks & assertions (verification)",
    rows: [
      { command: "Assert.assertTrue(el.isDisplayed())  |  await expect(locator).toBeVisible()", purpose: "Verify element is visible on the page." },
      { command: "ExpectedConditions.invisibilityOf(el)  |  await expect(locator).toBeHidden()", purpose: "Verify element is hidden or removed from DOM." },
      { command: "Assert.assertTrue(el.isEnabled())  |  await expect(locator).toBeEnabled() / toBeDisabled()", purpose: "Verify button/input is enabled or disabled." },
      { command: "Assert.assertTrue(el.isSelected())  |  await expect(locator).toBeChecked()", purpose: "Verify checkbox or radio button is selected." },
      { command: "Assert.assertEquals(el.getText(), \"Welcome\")  |  await expect(locator).toHaveText(\"Welcome\")", purpose: "Check exact visible text (use toContainText for partial match)." },
      { command: "Assert.assertEquals(el.getAttribute(\"value\"), \"abc\")  |  await expect(locator).toHaveValue(\"abc\")", purpose: "Check current value inside an input field." },
      { command: "Assert.assertEquals(driver.getCurrentUrl(), url)  |  await expect(page).toHaveURL(/dashboard/)", purpose: "Verify current page URL matches expected pattern." },
    ],
  },
  {
    title: "Windows, tabs, frames & alerts",
    rows: [
      { command: "driver.switchTo().window(handle)  |  context.waitForEvent(\"page\")", purpose: "Switch control to a newly opened browser tab or window." },
      { command: "driver.switchTo().frame(\"id\") / defaultContent()  |  page.frameLocator(\"#id\")", purpose: "Interact with elements inside an <iframe>." },
      { command: "driver.switchTo().alert().accept() / dismiss()  |  page.on(\"dialog\", d => d.accept())", purpose: "Accept, dismiss, or read text from JS alert/confirm dialogs." },
    ],
  },
  {
    title: "Waits & synchronization",
    rows: [
      { command: "new WebDriverWait(driver, Duration.ofSeconds(10)).until(ExpectedConditions.visibilityOfElementLocated(by))", purpose: "Selenium Explicit Wait: poll until condition is met (avoid Thread.sleep)." },
      { command: "await locator.waitFor({ state: \"visible\" })  |  await page.waitForURL(\"**/home\")", purpose: "Playwright explicit waits (note: click/fill/expect auto-wait by default)." },
      { command: "await page.waitForResponse(\"**/api/users\")", purpose: "Wait for a specific backend API response to finish." },
    ],
  },
];
