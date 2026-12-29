import type { FullStackTrack } from "../fullstackTrackTypes";
import { enrichSectionsInterview } from "../interviewContent/enrichInterviewTheory";

export const httpTrack: FullStackTrack = {
  layoutTitle: "HTTP, REST & modern APIs",
  layoutSubtitle: "Protocol evolution (HTTP/2/3), real-time (WebSockets/SSE), GraphQL, gRPC, and REST design",
  accent: "indigo",
  defaultSectionId: "protocol",
  sections: enrichSectionsInterview([
    {
      id: "protocol",
      title: "HTTP protocol & semantics",
      icon: "🌐",
      heroTitle: "🌐 HTTP protocol evolution & semantics",
      heroSubtitle: "HTTP/1.1 vs 2 vs 3, Idempotency keys, status codes, and RFC Problem Details",
      heroGradient: "from-indigo-600 to-violet-700",
      concepts: [
        {
          id: "1",
          number: 1,
          title: "HTTP/1.1 vs HTTP/2 vs HTTP/3 (QUIC)",
          priority: "🔥",
          theory: {
            what: "HTTP/1.1 suffered from Head-of-Line (HOL) blocking (one slow request blocked the TCP socket). HTTP/2 introduced binary framing and stream multiplexing over a single TCP connection with HPACK header compression. HTTP/3 moves from TCP to QUIC (over UDP) to solve TCP-level packet loss HOL blocking and provide 0-RTT handshakes.",
            why: "Understanding transport protocols explains why domain sharding and sprite sheets are anti-patterns in modern web performance.",
            how: "Modern browsers negotiate HTTP/2 and HTTP/3 automatically via ALPN (Application-Layer Protocol Negotiation) during TLS handshake.",
            keyPoints: [
              "HTTP/2: Stream Multiplexing eliminates browser 6-connection-per-domain limit",
              "HTTP/3 (QUIC): Migrating between Wi-Fi and Cellular does not drop connections (Connection ID instead of IP/Port tuple)",
              "HPACK / QPACK: Compresses redundant headers across streams",
            ],
            interviewQuestions: [
              {
                question: "What problem does HTTP/3 (QUIC) solve that HTTP/2 could not?",
                answer: "HTTP/2 multiplexes multiple streams over a single TCP connection. When a single TCP packet is dropped on a lossy network, TCP halts all streams until the lost packet is retransmitted (TCP-level HOL blocking). HTTP/3 uses QUIC over UDP, ensuring packet loss on one stream does not pause or block unrelated streams.",
              },
            ],
          },
          codeExample: {
            title: "Protocol Comparison Summary",
            code: `/*
HTTP/1.1: Text-based, 1 request-response per TCP connection (or pipelined), HOL blocking.
HTTP/2:   Binary framing, Multiplexed streams on single TCP connection, HPACK compression.
HTTP/3:   QUIC over UDP, Independent multiplexed streams (no TCP HOL blocking), 0-RTT TLS 1.3.
*/`,
          },
        },
        {
          id: "2",
          number: 2,
          title: "Methods, safety & Idempotency keys",
          priority: "🔥",
          theory: {
            what: "Safe methods (GET, HEAD, OPTIONS) produce no side effects. Idempotent methods (GET, PUT, DELETE, HEAD, OPTIONS) produce the exact same server resource state whether executed 1 time or 10 times. POST and PATCH are not idempotent by default. Idempotency Keys guarantee safe retries for mutating operations (e.g. Stripe charge).",
            why: "Network timeouts often leave clients uncertain if a POST request succeeded. Retrying without an idempotency key results in double charges or duplicate order placements.",
            how: "The client generates a unique UUID (Idempotency-Key: uuid) in the header. The server records the key in Redis with a lock; if the same key arrives again, the cached previous response is returned immediately.",
            keyPoints: [
              "PUT: full replacement (idempotent); PATCH: partial update (may or may not be idempotent)",
              "Idempotency keys must have a TTL (e.g., 24 hours) and atomic state management (IN_PROGRESS vs COMPLETED)",
              "Never charge a credit card without idempotency key protection",
            ],
            interviewQuestions: [
              {
                question: "How do you implement an Idempotency-Key handler in an API?",
                answer: "Store the key in Redis with status 'PROCESSING' (using SET NX). If another request with the same key arrives while processing, return 409 Conflict or wait. Once completed, store the status code and response body in Redis. Subsequent requests with the same key return the stored response directly without re-executing logic.",
              },
            ],
          },
          codeExample: {
            title: "Idempotency Key Middleware Implementation",
            code: `import Redis from "ioredis";
import { Request, Response, NextFunction } from "express";
const redis = new Redis();

export function idempotencyMiddleware() {
  return async (req: Request, res: Response, next: NextFunction) => {
    const key = req.headers["idempotency-key"] as string;
    if (!key) return next();

    const cacheKey = \`idempotency:\${key}\`;
    const cached = await redis.get(cacheKey);

    if (cached) {
      const { status, body } = JSON.parse(cached);
      return res.status(status).json(body);
    }

    // Capture response to cache
    const originalJson = res.json.bind(res);
    res.json = (body: any) => {
      redis.set(cacheKey, JSON.stringify({ status: res.statusCode, body }), "EX", 86400);
      return originalJson(body);
    };

    next();
  };
}`,
          },
        },
        {
          id: "3",
          number: 3,
          title: "Status codes & RFC 9457 Problem details",
          theory: {
            what: "HTTP status codes communicate outcome categories (2xx Success, 3xx Redirect, 4xx Client Error, 5xx Server Error). RFC 7807 / RFC 9457 establishes a standard machine-readable JSON structure (application/problem+json) for API errors: type, title, status, detail, instance.",
            why: "Returning arbitrary error formats ({ error: 'bad' }, { msg: 'fail' }, or 200 OK with success: false) breaks API consumers and automated client SDKs.",
            how: "Use specific codes: 201 Created + Location header; 204 No Content for empty DELETEs; 422 Unprocessable Entity for schema validation failures; 429 Too Many Requests + Retry-After.",
            keyPoints: [
              "200 vs 201 vs 204: match response body expectations",
              "401 (missing credentials) vs 403 (insufficient permissions) vs 404 (resource not found or hidden for security)",
              "Standardize errors with Problem Details (RFC 9457)",
            ],
            interviewQuestions: [
              {
                question: "Why should REST APIs adopt RFC 9457 Problem Details?",
                answer: "It provides a standardized, industry-wide JSON schema for error responses, allowing client SDKs and API gateways to predictably parse validation errors, trace IDs, and error URIs without custom per-endpoint error handling.",
              },
            ],
          },
          codeExample: {
            title: "Standard RFC 9457 Problem Details Error Response",
            code: `// Content-Type: application/problem+json
// HTTP 422 Unprocessable Entity
{
  "type": "https://api.example.com/errors/invalid-parameters",
  "title": "Validation Failed",
  "status": 422,
  "detail": "The 'email' and 'age' fields contain invalid values.",
  "instance": "/orders/checkout",
  "invalidParams": [
    { "name": "email", "reason": "Must be a valid email address" },
    { "name": "age", "reason": "Must be 18 or older" }
  ]
}`,
          },
        },
      ],
    },
    {
      id: "rest-design",
      title: "REST API design",
      icon: "📐",
      heroTitle: "📐 Pagination, versioning, uploads & OpenAPI",
      heroSubtitle: "Production REST patterns for Java full-stack interviews",
      heroGradient: "from-indigo-500 to-blue-700",
      concepts: [
        {
          id: "6",
          number: 6,
          title: "Pagination, sorting & filtering",
          priority: "🔥",
          theory: {
            what: "List endpoints expose cursor- or offset-based pagination (`page`, `size` or `cursor`, `limit`), stable sort keys (`createdAt,id`), and filter query params aligned with database indexes.",
            why: "Unbounded `GET /orders` responses blow memory, timeouts, and mobile UX; interviewers expect you to design APIs that scale and document limits.",
            how: "Prefer keyset/cursor pagination for live feeds; offset is fine for admin tables under ~10k rows. Return `Link` headers or a `{ items, nextCursor, total? }` envelope.",
            keyPoints: [
              "Default and max page size (e.g. 20 default, 100 max)",
              "Sort whitelist—never pass raw SQL `sort` strings from clients",
              "Filters map to indexed columns (`status`, `userId`, date range)",
            ],
            interviewQuestions: [
              {
                question: "Offset vs cursor pagination—when do you use each?",
                answer:
                  "Offset (`LIMIT/OFFSET`) is simple for small, static admin lists but degrades on deep pages. Cursor (keyset) uses `WHERE (created_at, id) < (:cursorTs, :cursorId)` for stable, fast next pages on high-churn feeds.",
              },
            ],
          },
          codeExample: {
            title: "Spring Data pageable + filter DTO",
            code: `@GetMapping("/api/orders")
Page<OrderDto> list(
    @RequestParam(defaultValue = "0") int page,
    @RequestParam(defaultValue = "20") @Max(100) int size,
  @RequestParam(required = false) OrderStatus status,
    Pageable pageable) {
  return orderService.find(status, PageRequest.of(page, size, Sort.by("createdAt").descending()));
}`,
          },
        },
        {
          id: "7",
          number: 7,
          title: "API versioning & deprecation",
          theory: {
            what: "Versioning strategies: URL path (`/v1/`), header (`Accept: application/vnd.app.v2+json`), or rarely query param. Deprecation uses `Sunset` / `Deprecation` headers plus changelog and dual-run period.",
            why: "Mobile and partner clients cannot deploy simultaneously with your backend; versioning prevents breaking them on every release.",
            how: "For greenfield REST, start with `/v1` in the path. Add `v2` controllers or packages; run both until metrics show `v1` traffic near zero.",
            keyPoints: [
              "Never break existing fields without a new major version",
              "Document migration in OpenAPI description blocks",
              "Log per-version usage to plan sunset dates",
            ],
            interviewQuestions: [
              {
                question: "How do you version a Spring REST API in production?",
                answer:
                  "Expose `/api/v1/**` and `/api/v2/**` with separate controller packages or `@RequestMapping` prefixes. Share service layer; map DTOs per version. Communicate deprecation via response headers and release notes.",
              },
            ],
          },
          codeExample: {
            title: "Path-based version routing",
            code: `@RestController
@RequestMapping("/api/v1/users")
class UsersV1Controller { /* legacy DTO */ }

@RestController
@RequestMapping("/api/v2/users")
class UsersV2Controller { /* extended fields, same service */ }`,
          },
        },
        {
          id: "8",
          number: 8,
          title: "Multipart file upload & downloads",
          theory: {
            what: "File uploads use `multipart/form-data` with `MultipartFile` (Spring) or streaming parsers (Node). Large files should stream to object storage (S3, MinIO) rather than buffering in JVM heap.",
            why: "HRMS and document features on your resume imply you can discuss size limits, virus scanning hooks, and content-type validation.",
            how: "Validate MIME type, extension whitelist, and max bytes. Return 201 with resource URL; serve downloads via signed URLs or `Content-Disposition: attachment`.",
            keyPoints: [
              "Configure `spring.servlet.multipart.max-file-size`",
              "Never execute uploaded content; store outside web root",
              "Virus scan async after upload completes",
            ],
            interviewQuestions: [
              {
                question: "How do you secure a file upload endpoint?",
                answer:
                  "Authenticate caller, enforce size/type whitelist, generate random object keys, store in private bucket, scan async, and return metadata—not direct filesystem paths. Use signed URLs for time-limited download access.",
              },
            ],
          },
          codeExample: {
            title: "Spring MultipartFile handler sketch",
            code: `@PostMapping(value = "/api/documents", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
ResponseEntity<DocumentDto> upload(@RequestPart("file") MultipartFile file) {
  if (file.getSize() > 5 * 1024 * 1024) throw new PayloadTooLargeException();
  String key = storage.save(file.getInputStream(), file.getContentType());
  return ResponseEntity.status(HttpStatus.CREATED).body(documentService.register(key));
}`,
          },
        },
        {
          id: "9",
          number: 9,
          title: "Rate limiting & CORS in practice",
          priority: "🔥",
          theory: {
            what: "Rate limiting caps requests per IP, user, or API key (token bucket / sliding window). CORS is a browser-enforced policy: servers send `Access-Control-Allow-*` on cross-origin XHR/fetch.",
            why: "Public APIs face abuse; SPAs on `app.example.com` calling `api.example.com` fail without correct CORS and credential flags.",
            how: "Implement limits at API gateway or Redis; return 429 + `Retry-After`. Spring: `CorsConfigurationSource` bean; never use `*` with credentials.",
            keyPoints: [
              "Preflight OPTIONS must succeed for non-simple requests",
              "`Access-Control-Allow-Credentials: true` requires explicit origins",
              "Separate rate limits for login vs read APIs",
            ],
            interviewQuestions: [
              {
                question: "Why does your React app get a CORS error even though Postman works?",
                answer:
                  "Browsers enforce CORS; Postman does not. The API must respond to OPTIONS with allowed origin/methods/headers. Cookies need `credentials: 'include'` and server must echo the exact origin, not `*`.",
              },
            ],
          },
          codeExample: {
            title: "Spring Boot CORS + fixed window limiter sketch",
            code: `@Bean
CorsConfigurationSource cors() {
  CorsConfiguration c = new CorsConfiguration();
  c.setAllowedOrigins(List.of("https://app.example.com"));
  c.setAllowedMethods(List.of("GET","POST","PUT","DELETE","OPTIONS"));
  c.setAllowCredentials(true);
  UrlBasedCorsConfigurationSource src = new UrlBasedCorsConfigurationSource();
  src.registerCorsConfiguration("/api/**", c);
  return src;
}`,
          },
        },
        {
          id: "10",
          number: 10,
          title: "OpenAPI & springdoc workflow",
          priority: "🔥",
          theory: {
            what: "OpenAPI (Swagger) describes REST paths, schemas, auth, and examples. springdoc-openapi generates live docs from Spring annotations at `/v3/api-docs` and Swagger UI.",
            why: "Teams use OpenAPI for Postman import, client SDK generation, and contract review in interviews when you mention Postman collections.",
            how: "Annotate DTOs with `@Schema`, secure schemes with `bearerAuth`, export JSON in CI for Newman contract tests.",
            keyPoints: [
              "Single source of truth: code annotations or spec-first YAML",
              "Hide internal admin routes with `@Hidden`",
              "Version the exported spec in git for breaking-change diff",
            ],
            interviewQuestions: [
              {
                question: "How do you keep OpenAPI in sync with Spring Boot controllers?",
                answer:
                  "Use springdoc to generate from runtime mappings; gate CI so a PR fails if generated spec diff is unexpected. Alternatively maintain `openapi.yaml` and validate controllers with springdoc or contract tests.",
              },
            ],
          },
          codeExample: {
            title: "springdoc bearer JWT + operation summary",
            code: `@Operation(summary = "List orders for current user")
@SecurityRequirement(name = "bearerAuth")
@GetMapping("/api/orders")
List<OrderDto> myOrders(@AuthenticationPrincipal UserPrincipal user) { ... }

// application.yml: springdoc.swagger-ui.path=/swagger-ui.html`,
          },
        },
        {
          id: "11",
          number: 11,
          title: "HATEOAS & hypermedia (light touch)",
          theory: {
            what: "HATEOAS embeds links (`self`, `next`, `related`) in JSON so clients discover actions without hard-coded URLs. Spring HATEOAS provides `EntityModel` / `RepresentationModel`.",
            why: "Rarely full hypermedia in startups, but interviewers mention Richardson maturity model—know level 2 (HTTP verbs) vs level 3 (links).",
            how: "Add `_links` for pagination next/prev and related resources; most teams stop at consistent JSON + OpenAPI instead of full HATEOAS.",
            keyPoints: [
              "Level 2 REST: resources + verbs + status codes (most production APIs)",
              "Links reduce client coupling when URL patterns change",
              "Do not over-engineer unless public platform API",
            ],
            interviewQuestions: [
              {
                question: "What is Richardson Maturity Model level 3?",
                answer:
                  "Level 0: single URI RPC; Level 1: resources; Level 2: HTTP verbs + status codes; Level 3: hypermedia controls (HATEOAS). Most teams target Level 2 with OpenAPI documentation.",
              },
            ],
          },
          codeExample: {
            title: "Pagination links in JSON envelope",
            code: `{
  "items": [{ "id": "ord_1", "total": 4200 }],
  "_links": {
    "self": { "href": "/api/orders?cursor=abc" },
    "next": { "href": "/api/orders?cursor=def" }
  }
}`,
          },
        },
        {
          id: "12",
          number: 12,
          title: "Nginx reverse proxy (SPA + Spring API)",
          priority: "🔥",
          theory: {
            what: "Nginx terminates HTTP/TLS, serves static React build files, and reverse-proxies `/api/` to Spring Boot on `localhost:8080` with headers for real client IP and WebSocket upgrade.",
            why: "Common Java FS interview and resume setup—single public port, gzip, basic rate limiting at edge.",
            how: "`try_files` for SPA client routing fallback to `index.html`; `proxy_pass` to upstream; `client_max_body_size` for uploads.",
            keyPoints: [
              "Separate `location /api/` from static `/`",
              "`proxy_set_header X-Forwarded-For` for audit logs",
              "TLS certificates via Let's Encrypt or load balancer",
            ],
            interviewQuestions: [
              {
                question: "Why put Nginx in front of Spring Boot instead of exposing port 8080?",
                answer:
                  "Static asset efficiency, TLS termination, gzip/brotli, request buffering, path-based routing to multiple services, and hiding internal topology—Boot serves API only on private network.",
              },
            ],
          },
          codeExample: {
            title: "nginx.conf sketch",
            code: `server {
  listen 443 ssl;
  root /var/www/app/dist;
  location / {
    try_files $uri $uri/ /index.html;
  }
  location /api/ {
    proxy_pass http://127.0.0.1:8080;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
  }
}`,
          },
        },
      ],
    },
    {
      id: "api-paradigms",
      title: "Real-time & API paradigms",
      icon: "⚡",
      heroTitle: "⚡ Real-time protocols, GraphQL & gRPC",
      heroSubtitle: "WebSockets, Server-Sent Events, REST, GraphQL, and gRPC compared",
      heroGradient: "from-violet-600 to-indigo-800",
      concepts: [
        {
          id: "4",
          number: 4,
          title: "Real-time: WebSockets vs SSE vs Long Polling",
          priority: "🔥",
          theory: {
            what: "Long Polling repeatedly opens HTTP requests waiting for updates. Server-Sent Events (SSE) provide unidirectional, text-based server-to-client streaming over standard HTTP/2 with automatic reconnection. WebSockets provide full-duplex, bidirectional binary/text communication over a single TCP connection initialized via an HTTP 101 Switching Protocols upgrade.",
            why: "Choosing the wrong transport wastes server resources (e.g. using heavy WebSockets when lightweight SSE suffices for notifications/LLM chat streams).",
            how: "Use SSE for AI streaming (ChatGPT-style), live dashboards, and stock tickers. Use WebSockets for multi-player games, collaborative document editing, and real-time chat.",
            keyPoints: [
              "SSE: HTTP/2 friendly, built-in reconnection, works through standard corporate proxies and firewalls",
              "WebSockets: Bidirectional, requires custom load balancer sticky sessions or Redis Pub/Sub backplane",
              "WebRTC: Peer-to-peer UDP streaming for audio, video, and ultra-low-latency data channels",
            ],
            interviewQuestions: [
              {
                question: "When should you choose Server-Sent Events (SSE) over WebSockets?",
                answer: "Choose SSE when communication is strictly one-way (server to client, like AI token streaming or live score updates). SSE works over standard HTTP/2, supports automatic reconnection out of the box, and bypasses proxy/firewall websocket blockers without extra overhead.",
              },
            ],
          },
          codeExample: {
            title: "Server-Sent Events (SSE) Node.js Server Implementation",
            code: `import express from "express";
const app = express();

app.get("/api/stream", (req, res) => {
  // Set SSE Headers
  res.writeHead(200, {
    "Content-Type": "text/event-stream",
    "Cache-Control": "no-cache",
    "Connection": "keep-alive",
  });

  // Push event to client
  res.write(\`data: \${JSON.stringify({ message: "Connected" })}\\n\\n\`);

  const interval = setInterval(() => {
    res.write(\`event: metric\\ndata: \${JSON.stringify({ cpu: Math.random() * 100 })}\\n\\n\`);
  }, 1000);

  req.on("close", () => {
    clearInterval(interval);
    res.end();
  });
});`,
          },
        },
        {
          id: "5",
          number: 5,
          title: "REST vs GraphQL vs gRPC",
          priority: "🔥",
          theory: {
            what: "REST uses resource URIs and standard HTTP verbs with JSON payloads. GraphQL is a query language allowing clients to declare the exact data shape requested, resolving the Over-fetching and Under-fetching issues. gRPC uses Protocol Buffers (Protobuf) binary serialization over HTTP/2 for high-performance RPCs.",
            why: "Frontend-to-backend communication often benefits from GraphQL or REST, while internal microservice-to-microservice high-throughput communication standardizes on gRPC.",
            how: "Solve GraphQL's N+1 query problem with DataLoader (batching and per-request memoization). Use Protobuf .proto contracts for compile-time generated client/server stubs in gRPC.",
            keyPoints: [
              "GraphQL N+1 Problem: nested resolvers executing 1 query per parent row (solve with DataLoader)",
              "gRPC: up to 7-10x faster serialization than JSON with strict type safety across polyglot backends",
              "REST: excellent HTTP-native CDN caching (harder in GraphQL because queries are POSTs)",
            ],
            interviewQuestions: [
              {
                question: "What makes an HTTP API RESTful?",
                answer:
                  "Resources identified by URLs (nouns, not verbs), manipulation via HTTP methods (GET read, POST create, PUT/PATCH update, DELETE remove), stateless requests (auth in headers/tokens, not server session for APIs), representations (usually JSON), and standard status codes. HATEOAS is optional in practice; idempotent methods and clear error contracts matter for 2+ YOE interviews.",
              },
              {
                question: "What is the GraphQL N+1 problem and how does DataLoader solve it?",
                answer: "When querying a list of 100 users and their posts, naive resolvers execute 1 query for the users + 100 individual queries for each user's posts (101 queries total). DataLoader batches all 100 author IDs into a single WHERE author_id IN (...) query and distributes the results.",
              },
            ],
          },
          codeExample: {
            title: "gRPC Protocol Buffer (.proto) Definition",
            code: `syntax = "proto3";

package payment;

service PaymentService {
  rpc ProcessPayment (PaymentRequest) returns (PaymentResponse);
  rpc StreamTransactions (AccountRequest) returns (stream Transaction);
}

message PaymentRequest {
  string user_id = 1;
  int64 amount_cents = 2;
  string currency = 3;
}

message PaymentResponse {
  string transaction_id = 1;
  bool success = 2;
  string error_message = 3;
}`,
          },
        },
        {
          id: "13",
          number: 13,
          title: "WebSockets vs Server-Sent Events (SSE) vs Long Polling",
          priority: "🔥 High Priority",
          theory: {
            what: "Real-time communication patterns beyond standard request/response HTTP: Long Polling (client repeatedly holds open HTTP requests), SSE (unidirectional server-to-client push over HTTP), and WebSockets (full-duplex bidirectional TCP connection).",
            why: "Live chat, notifications, stock tickers, and AI token streaming require server-initiated updates without polling overhead.",
            how: "Use SSE (`EventSource`) for one-way server streams (live feeds, LLM streaming); use WebSockets (`ws://` / `wss://`) for bidirectional real-time apps (chat, multiplayer, collaborative editors).",
            keyPoints: [
              "Short Polling: Client polls every N seconds — simple, high wasted bandwidth",
              "Long Polling: Server holds HTTP request open until data is ready, then client reconnects",
              "SSE (Server-Sent Events): Standard HTTP, automatic browser reconnect, text/event-stream, server -> client only",
              "WebSockets: Upgrades HTTP (`101 Switching Protocols`) to persistent full-duplex TCP — lowest latency for 2-way messaging",
            ],
            interviewQuestions: [
              {
                question: "When would you choose Server-Sent Events (SSE) over WebSockets?",
                answer: "Choose SSE when updates only flow from server to client (e.g., live notifications, dashboards, AI streaming responses) because it works over standard HTTP, auto-reconnects natively via `EventSource`, and is simpler to load-balance. Choose WebSockets when you need low-latency bidirectional communication like chat or collaborative editing.",
              },
            ],
          },
        },
      ],
    },
  ], "http"),
};
