/** @type {import('../makeConcept.ts').InterviewReadyEntry[]} */
export const PART2_SPRING = [
  {
    num: 16,
    title: "What is Spring Boot, and why do we use it?",
    summary: "Spring Boot builds on Spring with auto-config, starters, embedded server, and production-ready defaults.",
    answer:
      "Spring Boot simplifies building production-ready Java applications on top of Spring. Main advantages: auto-configuration, embedded Tomcat/Jetty, starter dependencies, minimal XML, and Actuator for health/metrics. You run a JAR with java -jar instead of manual servlet container setup.",
    keyPoints: ["Auto-config", "Starters", "Embedded server", "Actuator"],
    priority: "🔥",
  },
  {
    num: 17,
    title: "Difference between Spring and Spring Boot.",
    summary: "Spring is the core framework; Spring Boot adds opinionated auto-configuration and runnable apps.",
    answer:
      "Spring Framework provides IoC, MVC, Security, Data, etc. but needs more explicit configuration. Spring Boot is built on Spring and adds auto-configuration, starters, embedded servers, and conventions so teams ship faster with less boilerplate.",
    keyPoints: ["Spring = foundation", "Boot = batteries included"],
  },
  {
    num: 18,
    title: "What is Dependency Injection?",
    summary: "Dependencies are supplied by the container instead of being created inside the class.",
    answer:
      "Dependency Injection is a pattern where an object receives its dependencies externally (usually the Spring container) instead of new-ing them. Constructor injection is preferred: dependencies are explicit, fields can be final, and unit tests can inject mocks easily.",
    keyPoints: ["Constructor injection", "Testability", "Loose coupling"],
    code: {
      title: "Constructor injection",
      code: `@RestController
class EmployeeController {
    private final EmployeeService employeeService;
    EmployeeController(EmployeeService employeeService) {
        this.employeeService = employeeService;
    }
}`,
    },
  },
  {
    num: 19,
    title: "Explain IoC (Inversion of Control).",
    summary: "The framework creates and wires beans; your code declares components, not object graphs.",
    answer:
      "Normally developers create and manage object lifecycles. With IoC, the Spring container creates beans, injects dependencies, and manages scopes. @Service classes become managed beans. DI is the main technique implementing IoC.",
    keyPoints: ["Container manages lifecycle", "DI implements IoC"],
  },
  {
    num: 20,
    title: "Difference between @Component, @Service and @Repository.",
    summary: "All register Spring beans; stereotypes signal layer and @Repository adds persistence exception translation.",
    answer:
      "@Component is a generic stereotype. @Service marks business logic layer. @Repository marks data access; Spring translates persistence exceptions to DataAccessException hierarchy where supported.",
    keyPoints: ["Stereotypes", "Layering", "Exception translation on @Repository"],
  },
  {
    num: 21,
    title: "Difference between @Controller and @RestController.",
    summary: "@Controller returns views; @RestController = @Controller + @ResponseBody for JSON APIs.",
    answer:
      "@Controller is used in classic MVC returning view names. @RestController combines @Controller and @ResponseBody so handler methods serialize return values (typically JSON) directly to the HTTP response — standard for REST APIs.",
    keyPoints: ["MVC views vs REST JSON", "@ResponseBody bundled"],
  },
  {
    num: 22,
    title: "Explain @Autowired.",
    summary: "Spring injects a matching bean; prefer constructor injection over field injection.",
    answer:
      "@Autowired tells Spring to inject a dependency by type (with @Qualifier for disambiguation). Field @Autowired works but hides dependencies and complicates testing. Constructor injection (often without @Autowired on a single constructor in modern Spring) is the recommended style.",
    keyPoints: ["By type", "@Qualifier", "Prefer constructor"],
  },
  {
    num: 23,
    title: "What is the Spring Bean lifecycle?",
    summary: "Instantiate → inject → post-process → @PostConstruct → use → @PreDestroy on shutdown.",
    answer:
      "Simplified lifecycle: container instantiates bean, injects dependencies, BeanPostProcessors run, initialization callbacks (@PostConstruct, InitializingBean), bean is ready, on context shutdown @PreDestroy / destroy callbacks run. Mention scopes: singleton (default), request, prototype, etc.",
    keyPoints: ["PostConstruct / PreDestroy", "BeanPostProcessor", "Scopes"],
  },
  {
    num: 24,
    title: "What is @SpringBootApplication?",
    summary: "Meta-annotation: @Configuration + @EnableAutoConfiguration + @ComponentScan.",
    answer:
      "@SpringBootApplication combines @SpringBootConfiguration, @EnableAutoConfiguration, and @ComponentScan. It marks the main configuration class, enables Boot's auto-config based on classpath, and scans for components in the application package hierarchy.",
    keyPoints: ["ComponentScan", "EnableAutoConfiguration", "Entry point"],
  },
  {
    num: 25,
    title: "Difference between @PathVariable and @RequestParam.",
    summary: "PathVariable from URL path segment; RequestParam from query string.",
    answer:
      "@PathVariable binds URI template variables (/employees/{id}). @RequestParam binds query parameters (/search?name=Raja). Use path for resource identity, query for filters and optional search params.",
    keyPoints: ["/{id} vs ?name=", "REST resource paths"],
  },
  {
    num: 26,
    title: "What are RESTful APIs?",
    summary: "HTTP resource-oriented style: stateless, standard methods, representations like JSON.",
    answer:
      "REST (Representational State Transfer) is an architectural style for client-server communication over HTTP. Principles: stateless requests, resource-based URLs, standard HTTP methods, and representations (JSON). Example: GET/POST/PUT/PATCH/DELETE on /api/employees.",
    keyPoints: ["Stateless", "Resources", "HTTP verbs", "JSON"],
  },
  {
    num: 27,
    title: "Difference between GET, POST, PUT, PATCH and DELETE.",
    summary: "GET read; POST create; PUT replace; PATCH partial update; DELETE remove. GET/PUT/DELETE idempotent.",
    answer:
      "GET retrieves; POST creates or triggers processing; PUT replaces entire resource; PATCH partial update; DELETE removes. GET, PUT, DELETE are idempotent; POST is generally not. Choose status codes to match (201 on create, 204 on delete without body).",
    keyPoints: ["Idempotency", "PATCH vs PUT", "Correct verbs"],
  },
  {
    num: 28,
    title: "Explain common HTTP status codes.",
    summary: "200 OK, 201 Created, 204 No Content, 400 validation, 401 auth, 403 forbidden, 404 missing, 409 conflict, 500 server.",
    answer:
      "200 success with body; 201 resource created; 204 success no body; 400 bad input; 401 not authenticated; 403 authenticated but not allowed; 404 not found; 409 conflict (duplicate); 500 unexpected server error. Map exceptions consistently in @ControllerAdvice.",
    keyPoints: ["401 vs 403", "201 on POST", "404 not 500 for missing id"],
  },
  {
    num: 29,
    title: "How do you implement global exception handling?",
    summary: "@RestControllerAdvice + @ExceptionHandler centralizes errors and HTTP mapping.",
    answer:
      "Use @RestControllerAdvice with @ExceptionHandler methods for domain exceptions (ResourceNotFound → 404, validation → 400). Return consistent error bodies (message, code, field errors) instead of try/catch in every controller.",
    keyPoints: ["Centralized", "Consistent JSON errors", "Validation mapping"],
    code: {
      title: "@ControllerAdvice",
      code: `@RestControllerAdvice
class GlobalExceptionHandler {
    @ExceptionHandler(ResourceNotFoundException.class)
    ResponseEntity<String> handleNotFound(ResourceNotFoundException ex) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(ex.getMessage());
    }
}`,
    },
  },
  {
    num: 30,
    title: "What is the purpose of @ControllerAdvice?",
    summary: "Cross-cutting controller concerns — especially shared @ExceptionHandler behavior.",
    answer:
      "@ControllerAdvice applies advice (exception handlers, model attributes, binder init) across controllers. Combined with @ExceptionHandler it gives one place to translate exceptions to HTTP responses and logging.",
    keyPoints: ["Cross-controller", "ExceptionHandler hub"],
  },
  {
    num: 31,
    title: "How does Spring Security work internally?",
    summary: "Servlet filter chain → authentication → SecurityContext → authorization → controller.",
    answer:
      "Spring Security installs a filter chain before DispatcherServlet. Filters handle security context persistence, logout, authentication (form, basic, JWT custom filter), and authorization (request matchers). Successful authentication populates SecurityContext; authorization checks roles/rules before reaching controllers. Failures return 401/403 without hitting business logic.",
    keyPoints: ["Filter chain", "SecurityContext", "AuthN then AuthZ"],
    priority: "🔥",
  },
  {
    num: 32,
    title: "Explain JWT authentication flow step by step.",
    summary: "Login → signed JWT → Bearer header on APIs → validate signature/expiry → authorize.",
    answer:
      "1) User submits credentials to login API. 2) Backend authenticates. 3) Backend issues signed JWT (access, optionally refresh). 4) Client stores access token per your threat model. 5) Protected calls send Authorization: Bearer <token>. 6) JWT filter validates signature, expiry, claims. 7) SecurityContext gets Authentication. 8) Authorization rules (@PreAuthorize, matchers) allow or deny.",
    keyPoints: ["Stateless access token", "Bearer header", "Validate signature + exp"],
    priority: "🔥",
  },
  {
    num: 33,
    title: "What are the three parts of a JWT?",
    summary: "Header.Payload.Signature — payload is encoded not encrypted by default.",
    answer:
      "JWT has Header (alg, typ), Payload (claims: sub, roles, exp), and Signature (integrity). Format: header.payload.signature. Payload is Base64URL-encoded, not encrypted — do not put secrets in claims; use HTTPS and short-lived access tokens.",
    keyPoints: ["Header Payload Signature", "Not encrypted", "Short TTL"],
  },
  {
    num: 34,
    title: "Difference between authentication and authorization.",
    summary: "Authentication = who you are; authorization = what you may do.",
    answer:
      "Authentication verifies identity (login, JWT validation). Authorization decides permissions (roles, @PreAuthorize, resource ownership). Valid JWT as EMPLOYEE must not grant admin APIs.",
    keyPoints: ["AuthN identity", "AuthZ permissions"],
  },
  {
    num: 35,
    title: "What is SecurityFilterChain?",
    summary: "Bean configuring HTTP security: CSRF, matchers, session policy, custom JWT filter order.",
    answer:
      "SecurityFilterChain defines which requests are public vs authenticated, role rules, CSRF/session settings, and which filters run. Example: permit /api/auth/**, hasRole ADMIN on /api/admin/**, anyRequest authenticated. CSRF disable only when appropriate (stateless JWT APIs with correct CORS/cookie strategy).",
    keyPoints: ["authorizeHttpRequests", "Matcher order", "CSRF policy"],
    code: {
      title: "SecurityFilterChain sketch",
      code: `@Bean
SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
    return http
        .csrf(csrf -> csrf.disable())
        .authorizeHttpRequests(auth -> auth
            .requestMatchers("/api/auth/**").permitAll()
            .requestMatchers("/api/admin/**").hasRole("ADMIN")
            .anyRequest().authenticated())
        .build();
}`,
    },
  },
  {
    num: 36,
    title: "What is OncePerRequestFilter?",
    summary: "Base filter guaranteed once per request — standard for JWT extraction/validation.",
    answer:
      "OncePerRequestFilter ensures doFilterInternal runs once per request dispatch (handles forwards/async carefully). Subclass it to read Authorization header, validate JWT, set SecurityContext, then chain.doFilter.",
    keyPoints: ["JWT filter base class", "chain.doFilter"],
  },
  {
    num: 37,
    title: "How do you validate a JWT token?",
    summary: "Parse Bearer token, verify signature with secret/public key, check exp/iss/aud, optional revocation.",
    answer:
      "Extract Bearer token, verify cryptographic signature with configured key, reject expired tokens, validate issuer/audience if used, optionally check denylist/revocation store. On failure return 401 and do not set authenticated context.",
    keyPoints: ["Signature + exp", "Claims validation", "401 on failure"],
  },
  {
    num: 38,
    title: "Where should you store JWT tokens on the frontend?",
    summary: "Prefer HttpOnly secure cookies for refresh; short-lived access in memory; avoid localStorage for long-lived secrets.",
    answer:
      "Common pattern: refresh token in HttpOnly, Secure, SameSite cookie; access token in memory for SPA API calls; always HTTPS. Avoid localStorage for sensitive long-lived tokens due to XSS exfiltration. If cookie-based auth, apply CSRF protections.",
    keyPoints: ["HttpOnly refresh", "Memory access token", "XSS risk"],
  },
  {
    num: 39,
    title: "What is RBAC?",
    summary: "Permissions grouped into roles assigned to users; enforce on server.",
    answer:
      "Role-Based Access Control assigns permissions to roles (ADMIN, HR, EMPLOYEE) and roles to users. Spring: hasRole, @PreAuthorize, method security. Frontend hiding menus is not security — APIs must enforce rules.",
    keyPoints: ["Roles → permissions", "@PreAuthorize", "Server-side enforcement"],
    priority: "🔥",
  },
  {
    num: 40,
    title: "How do you prevent unauthorized users from accessing admin APIs?",
    summary: "JWT auth + role checks + method security + resource ownership + audit + correct 401/403.",
    answer:
      "Layers: authenticate JWT; authorize with SecurityFilterChain matchers; @PreAuthorize on sensitive methods; validate tenant/resource ownership; validate input; audit admin actions; return 401 when unauthenticated, 403 when authenticated but forbidden. Never trust client-sent role flags alone.",
    keyPoints: ["Defense in depth", "401 vs 403", "Ownership checks"],
    priority: "🔥",
  },
];