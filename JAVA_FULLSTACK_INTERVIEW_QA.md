# **Java Full Stack Developer – Interview Questions & Answers**

Based on the JD from **JD & Company**, covering both frontend and backend technologies for full-stack engineering roles.

- **Experience Level:** 2+ Years Experience
- **Role:** Full Stack Developer
- **Tech Stack:** React + Java + Spring Boot + PostgreSQL + Nginx

---

## **Table of Contents**
1. [React.js and JavaScript](#1-reactjs-and-javascript) (Q1 – Q10)
2. [Material UI, React Hook Form and Yup](#2-material-ui-react-hook-form-and-yup) (Q11 – Q14)
3. [Axios and TanStack React Query](#3-axios-and-tanstack-react-query) (Q15 – Q20)
4. [Java and OOP Concepts](#4-java-and-oop-concepts) (Q21 – Q32)
5. [Spring Boot, Spring Security and Hibernate](#5-spring-boot-spring-security-and-hibernate) (Q33 – Q45)
6. [REST APIs and PostgreSQL](#6-rest-apis-and-postgresql) (Q46 – Q55)
7. [Deployment, Nginx, SSL and Development Tools](#7-deployment-nginx-ssl-and-development-tools) (Q56 – Q62)
8. [Practical Scenario-Based Interview Questions](#8-practical-scenario-based-interview-questions) (Q63 – Q70)
9. [HR and Project-Related Questions](#9-hr-and-project-related-questions) (Q71 – Q75)

---

## **1. React.js and JavaScript**
*High priority – Frontend development*

**Q1. What is React.js?**

React.js is a JavaScript library used to build user interfaces. It follows a component-based architecture, allowing us to divide the UI into reusable components.

Key features:
- Component-based architecture.
- Virtual DOM.
- One-way data binding.
- Hooks.
- Reusable UI components.

**Q2. What is the difference between props and state?**

| Props | State |
| --- | --- |
| Passed from parent to child | Managed inside a component |
| Read-only | Can be updated |
| Used to pass data | Used to manage dynamic data |

**Q3. What are React Hooks?**

Hooks are functions that allow functional components to use React features such as state and lifecycle-related behavior.

Common hooks:
- `useState` – Manages component state.
- `useEffect` – Handles side effects.
- `useContext` – Shares data without prop drilling.
- `useRef` – Stores mutable values and accesses DOM elements.
- `useMemo` – Memoizes calculated values.
- `useCallback` – Memoizes functions.

**Q4. Explain useState with an example.**

`useState` is used to maintain and update component data.

```jsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>{count}</h2>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}
```

Here:
- `count` is the current state.
- `setCount` updates the state.
- `0` is the initial value.

**Q5. What is useEffect?**

`useEffect` is used to handle side effects such as API calls, subscriptions and event listeners.

```jsx
useEffect(() => {
  fetchUsers();
}, []);
```

The empty dependency array means the effect runs after the component mounts.

**Q6. What is the Virtual DOM?**

The Virtual DOM is a lightweight representation of the actual DOM.

When state changes:
1. React creates an updated Virtual DOM.
2. React compares it with the previous Virtual DOM.
3. It identifies the differences.
4. It updates the necessary parts of the actual DOM.

**Q7. What is the difference between controlled and uncontrolled components?**

- Controlled: Form input values are managed by React state.
- Uncontrolled: Form input values are managed by the DOM and usually accessed using refs.

**Q8. What is the difference between `var`, `let` and `const`?**

| Feature | var | let | const |
| --- | --- | --- | --- |
| Scope | Function | Block | Block |
| Reassignment | Yes | Yes | No |
| Redeclaration in same scope | Yes | No | No |
| Hoisting | Yes | Yes, TDZ | Yes, TDZ |

**Q9. What is the difference between `==` and `===`?**

- `==` compares values after type conversion.
- `===` compares both value and data type.

```javascript
console.log(5 == "5");  // true
console.log(5 === "5"); // false
```

**Q10. What is lazy loading?**

Lazy loading means loading components or resources only when they are required instead of loading everything initially.

```jsx
import { lazy, Suspense } from "react";

const Dashboard = lazy(() => import("./Dashboard"));

function App() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <Dashboard />
    </Suspense>
  );
}
```

It improves initial loading performance and reduces the initial JavaScript bundle size.

---

## **2. Material UI, React Hook Form and Yup**

**Q11. What is Material UI (MUI)?**

Material UI is a React component library that provides ready-made UI components following Google's Material Design principles.

Examples:
- Button
- TextField
- Dialog
- DataGrid
- AppBar
- Select

**Q12. What is React Hook Form?**

React Hook Form is a library used to manage form state and validation in React applications.

It reduces unnecessary re-renders and simplifies form handling.

```jsx
const {
  register,
  handleSubmit,
  formState: { errors }
} = useForm();

const onSubmit = (data) => {
  console.log(data);
};

<form onSubmit={handleSubmit(onSubmit)}>
  <input {...register("name", { required: true })} />
  {errors.name && <p>Name is required</p>}

  <button type="submit">Submit</button>
</form>
```

**Q13. What is Yup?**

Yup is a JavaScript schema validation library used to validate form inputs.

```javascript
import * as yup from "yup";

const schema = yup.object({
  name: yup.string().required("Name is required"),
  email: yup.string().email().required(),
  age: yup.number().positive().required()
});
```

**Q14. How do React Hook Form and Yup work together?**

React Hook Form manages form state, while Yup defines validation rules.

They can be integrated using `yupResolver`.

```javascript
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

const { register, handleSubmit, formState: { errors } } =
  useForm({
    resolver: yupResolver(schema)
  });
```

---

## **3. Axios and TanStack React Query**

**Q15. What is Axios?**

Axios is a promise-based HTTP client used to communicate with backend APIs.

```javascript
import axios from "axios";

const getUsers = async () => {
  const response = await axios.get(
    "http://localhost:8080/api/users"
  );

  return response.data;
};
```

**Q16. What is the difference between Axios and Fetch?**

| Axios | Fetch |
| --- | --- |
| External library | Built into browsers |
| Automatically parses JSON using `response.data` | Requires `response.json()` |
| Supports interceptors | No built-in interceptors |
| Handles HTTP errors differently (rejects on 4xx/5xx) | Does not reject automatically for HTTP 404/500 |

**Q17. What are Axios interceptors?**

Interceptors allow us to execute logic before requests are sent or after responses are received.

Common use cases:
- Adding JWT tokens.
- Handling unauthorized responses.
- Global error handling.
- Logging requests.

Example:

```javascript
axios.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});
```

**Q18. What is TanStack React Query?**

TanStack Query is a library used to manage server state in React applications.

It helps with:
- Fetching API data.
- Caching.
- Background refetching.
- Loading and error states.
- Mutations.
- Query invalidation.

**Q19. What is the difference between useQuery and useMutation?**

- `useQuery`: Used to fetch and retrieve data.
- `useMutation`: Used to create, update or delete data.

Example:

```javascript
const { data, isLoading, error } = useQuery({
  queryKey: ["users"],
  queryFn: getUsers
});
```

**Q20. What is query invalidation?**

Query invalidation marks cached data as stale so that it can be refetched.

```javascript
const queryClient = useQueryClient();

const mutation = useMutation({
  mutationFn: addUser,
  onSuccess: () => {
    queryClient.invalidateQueries({
      queryKey: ["users"]
    });
  }
});
```

This is useful when a user adds or updates a record and the UI needs refreshed data.

---

## **4. Java and OOP Concepts**
*Very high priority – Core Java*

**Q21. What are the four pillars of OOP?**

1. **Encapsulation:** Wrapping data and methods into a single unit (class).
2. **Inheritance:** One class acquiring properties and methods of another class.
3. **Polymorphism:** One interface or method behaving in different ways.
4. **Abstraction:** Hiding implementation details and exposing essential functionality.

**Q22. What is the difference between an interface and an abstract class?**

| Interface | Abstract class |
| --- | --- |
| Implemented using `implements` | Extended using `extends` |
| Supports multiple interface implementation | A class can extend only one class |
| Can have abstract and default methods | Can have abstract and concrete methods |
| Cannot have ordinary instance fields | Can have instance variables |
| No constructors | Can have constructors |

**Q23. What is method overloading and overriding?**

**Overloading:** Same method name with different parameters in the same class (or inherited context).

```java
int add(int a, int b) {
    return a + b;
}

int add(int a, int b, int c) {
    return a + b + c;
}
```

**Overriding:** A child class provides its own implementation of an inherited method.

```java
class Animal {
    void sound() {
        System.out.println("Animal sound");
    }
}

class Dog extends Animal {
    @Override
    void sound() {
        System.out.println("Bark");
    }
}
```

**Q24. What is the difference between == and equals() in Java?**

- `==` compares primitive values or object references.
- `equals()` checks logical equality when appropriately implemented.

**Q25. What is the difference between String, StringBuilder and StringBuffer?**

| String | StringBuilder | StringBuffer |
| --- | --- | --- |
| Immutable | Mutable | Mutable |
| Not synchronized | Not synchronized | Synchronized |
| Good for fixed text | Efficient for modifications | Useful for synchronized modifications |

**Q26. What is exception handling in Java?**

Exception handling manages runtime errors without abruptly terminating program execution.

Keywords: `try`, `catch`, `finally`, `throw`, `throws`.

```java
try {
    int result = 10 / 0;
} catch (ArithmeticException e) {
    System.out.println("Cannot divide by zero");
} finally {
    System.out.println("Execution completed");
}
```

**Q27. Difference between checked and unchecked exceptions?**

- Checked exceptions are checked at compile time. Example: `IOException`.
- Unchecked exceptions occur at runtime. Example: `NullPointerException`, `ArithmeticException`.

**Q28. What is the Java Collection Framework?**

It provides classes and interfaces to store and manipulate groups of objects.

Important interfaces:
- List – ArrayList, LinkedList.
- Set – HashSet, TreeSet.
- Queue – PriorityQueue.
- Map – HashMap, TreeMap.

**Q29. Difference between ArrayList and LinkedList?**

| ArrayList | LinkedList |
| --- | --- |
| Dynamic array | Doubly linked list |
| Fast random access | Slower random access |
| Insertions in the middle may require shifting | Insertions can be efficient once position is reached |
| Generally less memory overhead | More memory overhead |

**Q30. How does HashMap work internally?**

HashMap stores key-value pairs.
1. It calculates the hash code of the key.
2. It determines the bucket index.
3. It stores the key-value pair in that bucket.
4. If multiple keys map to the same bucket, collisions are handled using linked structures and, under certain conditions, balanced trees.
5. When retrieving a value, it uses the hash and key equality to locate the entry.

**Q31. What is the difference between final, finally and finalize?**

- `final`: Restricts reassignment, overriding or inheritance depending on usage.
- `finally`: Block used for cleanup after try/catch.
- `finalize()`: Legacy garbage-collection-related method, deprecated and should not be relied upon.

**Q32. What is Java Stream API?**

Stream API processes collections using functional-style operations.

```java
List<Integer> numbers = Arrays.asList(10, 20, 30, 40, 50);

List<Integer> result = numbers.stream()
    .filter(n -> n > 20)
    .collect(Collectors.toList());

System.out.println(result); // Output: [30, 40, 50]
```

Important operations: `filter()`, `map()`, `sorted()`, `collect()`, `forEach()`, `reduce()`.

---

## **5. Spring Boot, Spring Security and Hibernate**
*Very high priority – Backend development*

**Q33. What is Spring Boot?**

Spring Boot is a Java framework built on top of the Spring Framework. It simplifies application development through auto-configuration, starter dependencies and embedded servers.

Advantages:
- Auto-configuration.
- Embedded Tomcat.
- Starter dependencies.
- Production-ready monitoring support.
- Simplified REST API development.

**Q34. Difference between Spring and Spring Boot?**

| Spring | Spring Boot |
| --- | --- |
| Requires more configuration | Provides auto-configuration |
| Server configuration may be external | Embedded server support |
| Dependency configuration is more manual | Starter dependencies |
| More setup required | Faster application setup |

**Q35. What are the important Spring Boot annotations?**

| Annotation | Purpose |
| --- | --- |
| `@SpringBootApplication` | Main application configuration |
| `@RestController` | Creates REST controllers |
| `@RequestMapping` | Defines request mappings |
| `@GetMapping` | Handles GET requests |
| `@PostMapping` | Handles POST requests |
| `@PutMapping` | Handles PUT requests |
| `@DeleteMapping` | Handles DELETE requests |
| `@Service` | Marks service classes |
| `@Repository` | Marks data-access classes |
| `@Autowired` | Injects dependencies |
| `@Entity` | Maps a class to a database entity |
| `@Transactional` | Defines transaction boundaries |

**Q36. Explain the Spring Boot application architecture.**

A typical Spring Boot application follows this architecture:
- **Controller Layer:** Receives HTTP requests.
- **Service Layer:** Business logic.
- **Repository Layer:** Database operations.
- **Database:** PostgreSQL.

**Q37. What is Dependency Injection?**

Dependency Injection is a design pattern where an object receives its dependencies from an external container instead of creating them itself. Spring manages dependencies through its IoC container.

```java
@Service
public class UserService {

    private final UserRepository repository;

    public UserService(UserRepository repository) {
        this.repository = repository;
    }
}
```

Constructor injection is generally preferred because it supports immutability and easier testing.

**Q38. What is Spring Data JPA?**

Spring Data JPA simplifies database operations by providing repository interfaces.

```java
@Repository
public interface UserRepository extends JpaRepository<User, Long> {
}
```

Provides methods such as: `save()`, `findById()`, `findAll()`, `deleteById()`, `existsById()`.

**Q39. What is Hibernate?**

Hibernate is an ORM (Object Relational Mapping) framework that maps Java objects to relational database tables.

```java
@Entity
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String email;
}
```

**Q40. Difference between JPA and Hibernate?**

- JPA is a specification that defines ORM standards.
- Hibernate is an implementation of the JPA specification.

**Q41. What is the difference between @OneToOne, @OneToMany and @ManyToMany?**

| Annotation | Relationship |
| --- | --- |
| `@OneToOne` | One record relates to one record |
| `@OneToMany` | One record relates to multiple records |
| `@ManyToOne` | Multiple records relate to one record |
| `@ManyToMany` | Multiple records relate to multiple records |

**Q42. What is Spring Security?**

Spring Security is a framework used to secure Java applications. It provides authentication, authorization, role-based access control, password encoding, security filters, and JWT integration.

**Q43. What is the difference between authentication and authorization?**

- Authentication verifies who the user is.
- Authorization determines what the authenticated user is allowed to access.

**Q44. What is JWT authentication?**

JWT stands for JSON Web Token, commonly used for stateless authentication.

Typical workflow:
1. User submits login credentials.
2. Backend verifies credentials.
3. Backend generates a signed JWT.
4. Frontend receives the token.
5. Frontend sends it in the Authorization header (`Authorization: Bearer <token>`).
6. Backend validates the token before allowing access.

**Q45. What is the difference between Lazy Loading and Eager Loading in Hibernate?**

- Lazy Loading fetches related data only when it is accessed.
- Eager Loading fetches related data immediately.

---

## **6. REST APIs and PostgreSQL**

**Q46. What is REST API?**

REST stands for Representational State Transfer. It is an architectural style for designing APIs that communicate using HTTP.

Common methods:
| Method | Purpose |
| --- | --- |
| GET | Retrieve data |
| POST | Create data |
| PUT | Replace/update data |
| PATCH | Partially update data |
| DELETE | Delete data |

**Q47. What are common HTTP status codes?**

| Status | Meaning |
| --- | --- |
| 200 | OK |
| 201 | Created |
| 204 | No Content |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 409 | Conflict |
| 500 | Internal Server Error |

**Q48. What is the difference between PUT and PATCH?**

- PUT generally replaces the complete resource representation.
- PATCH updates selected fields of a resource.

**Q49. What is CORS?**

CORS stands for Cross-Origin Resource Sharing. It allows or restricts requests from different origins (e.g. React on 3000 -> Spring Boot on 8080).

**Q50. What is PostgreSQL?**

PostgreSQL is an open-source relational database management system featuring ACID compliance, foreign keys, indexing, transactions, and JSON/JSONB support.

**Q51. What is the difference between Primary Key and Foreign Key?**

- Primary Key uniquely identifies a row.
- Foreign Key establishes a relationship between tables.

**Q52. What is database normalization?**

- 1NF: Atomic values.
- 2NF: No partial dependency on a candidate key.
- 3NF: No transitive dependency on a candidate key.

**Q53. What is an index in PostgreSQL?**

An index improves data retrieval speed by allowing PostgreSQL to locate records in O(log n) time. However, indexes consume storage and can slow down INSERT, UPDATE and DELETE operations.

**Q54. What is the difference between DELETE, TRUNCATE and DROP?**

| DELETE | TRUNCATE | DROP |
| --- | --- | --- |
| Deletes selected rows or all rows | Removes all rows | Removes the table itself |
| Supports WHERE | No WHERE | Removes table structure |
| Table remains | Table remains | Table is removed |

**Q55. What are ACID properties?**

- **Atomicity:** All operations succeed or none do.
- **Consistency:** Data remains valid.
- **Isolation:** Concurrent transactions are isolated.
- **Durability:** Committed data persists.

---

## **7. Deployment, Nginx, SSL and Development Tools**

**Q56. What is Nginx?**

Nginx is a web server that can also work as a reverse proxy, static file server, and load balancer.

**Q57. What is a reverse proxy?**

A reverse proxy receives client requests and forwards them to the appropriate backend server (e.g. Browser -> Nginx -> Spring Boot:8080 -> PostgreSQL).

**Q58. What is SSL/TLS?**

SSL/TLS provides encrypted communication between clients and servers. HTTPS uses TLS to protect transmitted data.

**Q59. What is Maven?**

Maven is a Java build and dependency management tool driven by `pom.xml`. Common commands: `mvn clean`, `mvn compile`, `mvn test`, `mvn package`, `mvn spring-boot:run`.

**Q60. What is Swagger?**

Swagger generates interactive API documentation. In Spring Boot, Springdoc OpenAPI generates dynamic UI documentation at `/swagger-ui.html`.

**Q61. What is Postman?**

Postman is an API development and testing tool used to send HTTP requests, test responses, and manage environment variables.

**Q62. What is Git?**

Git is a distributed version control system used to track code changes and collaborate across development teams.

---

## **8. Practical Scenario-Based Interview Questions**

**Q63. How do you connect a React frontend to a Spring Boot backend?**

Create REST APIs in Spring Boot using controller classes. Use Axios in React to call those APIs. The backend processes the request, retrieves data from PostgreSQL via Spring Data JPA, and returns a JSON response.

**Q64. Suppose an API is returning a 500 Internal Server Error. How do you debug it?**

1. Check browser Network tab for request payload and error details.
2. Inspect Spring Boot application logs to locate the exact exception and stack trace.
3. Identify whether root cause is null reference, validation, or DB constraint.
4. Inspect database queries and state in PostgreSQL.
5. Fix the issue and verify using Postman.

**Q65. How do you handle API errors in React?**

```javascript
try {
  const response = await axios.get("/api/users");
  setUsers(response.data);
} catch (error) {
  if (error.response) {
    console.log(error.response.status);
    console.log(error.response.data);
  } else {
    console.log("Network error");
  }
}
```

**Q66. How do you prevent duplicate form submissions?**

Disable the submit button while the request is processing, maintaining a loading state. On the backend, use unique database constraints and idempotency keys to prevent duplicate records.

**Q67. How do you improve React application performance?**

- Use lazy loading (`React.lazy` + `Suspense`).
- Use `React.memo` where beneficial.
- Use `useMemo` and `useCallback` when appropriate.
- Avoid unnecessary re-renders.
- Use pagination for large datasets.
- Cache server data with TanStack Query.

**Q68. How do you handle large amounts of data in a React table?**

Use server-side pagination, sorting, and filtering instead of loading all records into DOM. On the backend, use Spring Data JPA's `Pageable` interface to retrieve records in pages.

**Q69. How do you secure REST APIs?**

Use Spring Security with JWT stateless authentication. Implement role-based authorization (`@PreAuthorize`), password hashing with BCrypt, HTTPS, and input validation.

**Q70. How do you handle database transactions?**

Use Spring's `@Transactional` annotation. If a runtime exception occurs, Spring automatically triggers a rollback to maintain database consistency.

---

## **9. HR and Project-Related Questions**

**Q71. Tell me about yourself.**

"I am a Full Stack Developer with around 2 years of experience in web application development. I have worked with JavaScript technologies including React.js, Next.js, Node.js and TypeScript. I have experience developing responsive user interfaces, integrating APIs and working with SQL databases.

I have also been learning and working with Java, Spring Boot, Spring Data JPA and PostgreSQL to strengthen my backend development skills.

I enjoy building practical applications, solving technical problems and continuously improving my development skills. I am currently looking for an opportunity where I can contribute to full-stack development and grow as a Java Full Stack Developer."

**Q72. Explain your project architecture.**

"My applications generally follow a frontend and backend architecture. The frontend is developed using React or Next.js, and it communicates with backend services through REST APIs. The backend handles business logic, validation and database operations. I use SQL databases for persistent data storage and Git for version control."

**Q73. Why do you want to work with Java Spring Boot when you have React experience?**

"I am interested in full-stack development rather than limiting myself to frontend development. React helped me understand frontend architecture and API integration. Learning Java and Spring Boot allows me to develop complete applications, including backend services, database operations, security and REST APIs."

**Q74. What is your biggest technical challenge?**

"One of my challenges was integrating frontend applications with backend APIs and handling different response states. I worked on improving error handling, managing asynchronous API calls and ensuring that the UI displayed the correct information. This helped me understand the complete request-response lifecycle."

**Q75. What do you do when you don't know a particular technology?**

"I first understand the requirement, refer to official documentation and build a small practical example. I try to understand the underlying concepts rather than just copying code. If necessary, I discuss the approach with experienced team members."
