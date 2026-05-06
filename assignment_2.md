# NestJS Exercises: Filters, Guards, Pipes, Middleware, Interceptors

---

## 1. Exercise: Create an Exception Filter

**Goal:**
Create a custom exception filter that catches any ForbiddenException and returns a custom JSON response.

**Task:**
- Create a filter called `forbidden-exception.filter.ts`.
- Catch `ForbiddenException`.
- Return a response shaped like:

```
{
  "status": "error",
  "reason": "Access denied",
  "timestamp": "<date>"
}
```

- Apply the filter only to one controller method.

**Bonus:** Format the timestamp as ISO string.

---

## 2. Exercise: Create a Guard

**Goal:**
Create a guard that blocks any request that does not contain a header: `x-student: true`

**Task:**
- Create `student.guard.ts`.
- In `canActivate()`, check if the header exists and equals `"true"`.
- If not, throw `UnauthorizedException`.
- Apply the guard to a single route.

**Bonus:** Bind the guard globally.

---

## 3. Exercise: Create a Pipe

**Goal:**
Create a pipe that transforms any incoming string into uppercase.

**Task:**
- Create `uppercase.pipe.ts`.
- Implement `transform(value: string)` → return `value.toUpperCase()`.
- Use it on a route parameter:

```
@Get(':name')
getName(@Param('name', UppercasePipe) name: string)
```

**Bonus:** Throw a `BadRequestException` if the value is not a string.

---

## 4. Exercise: Create Middleware

**Goal:**
Create middleware that logs request method + URL.

**Task:**
- Create `logger.middleware.ts`.
- Log:

```
[LoggerMiddleware] GET /students
```

- Apply to the `/students` route only (using `configure()` in a module).

**Bonus:** Log how long the request took.

---

## 5. Exercise: Create an Interceptor

**Goal:**
Create an interceptor that measures and prints the execution time of a request.

**Task:**
- Create `timing.interceptor.ts`.
- Use `tap()` to print:

```
Execution time: X ms
```

- Apply the interceptor to one controller or route.

**Bonus:** Add the execution time to the response automatically.