# Design: <NAME>

Date: <DATE>  Time taken: ___ min (target 45)

## 1. Requirements (5 min)
**Functional**
-

**Non-functional** (scale, latency, availability, consistency, durability)
-

**Out of scope**
-

## 2. Estimates (5 min)
- DAU / QPS (avg, peak):
- Read:write ratio:
- Storage per year:
- Bandwidth:

## 3. API (5 min)
```
POST /...
GET  /...
```

## 4. Data model
-

## 5. High-level design (10 min)
```
client → LB → service → db
```

## 6. Deep dives (15 min)
Pick 2–3 bottlenecks. For each: options, trade-offs, decision.
-

## 7. Failure modes and operations (5 min)
- What breaks first? Retries / idempotency? Monitoring and alerts? Multi-region?

## 8. Review against the reference answer
- What I missed:
- What I'd do differently:
- Concepts to revisit (add to notes/):
