# 12-Week Study Plan (Senior Engineer)

Assumes ~10–12 hours/week: about 1 hour on weekdays plus a longer weekend session. Every week has the same four parts:

- **Learn**: reading from `resources/`
- **Practice**: one or two timed designs in `designs/`
- **Code**: LeetCode-style problems (follow the handbook's study plan)
- **Behavioral**: write one STAR story in `behavioral/stories.md`

> **Interview coming up soon?** Use the fast track at the bottom. It packs the highest-value parts into 4 weeks.

Path shorthand: `SDP` = `resources/system-design-primer`, `BBG` = `resources/system-design-101/data/guides`, `TIH` = `resources/tech-interview-handbook/apps/website/contents`.

---

## Phase 1: Process and foundations (Weeks 1–3)

### Week 1: The interview process + how to approach system design
- Learn
  - [TIH: Software engineering interview guide](resources/tech-interview-handbook/apps/website/contents/software-engineering-interview-guide.md)
  - [TIH: Coding interview study plan](resources/tech-interview-handbook/apps/website/contents/coding-interview-study-plan.md). Choose your track and commit to it.
  - [TIH: System design](resources/tech-interview-handbook/apps/website/contents/system-design.md)
  - [SDP: "How to approach a system design interview question"](resources/system-design-primer/README.md#how-to-approach-a-system-design-interview-question)
  - [system-design-interview README](resources/system-design-interview/README.md): the framework section
  - [SDP: Performance vs scalability, latency vs throughput, CAP](resources/system-design-primer/README.md#performance-vs-scalability)
- Practice: [SDP solution: Pastebin / bit.ly](resources/system-design-primer/solutions/system_design/pastebin/README.md)
- Code: Arrays, Strings, Hash tables ([TIH algorithms](resources/tech-interview-handbook/apps/website/contents/algorithms/))
- Behavioral: [TIH: Behavioral interview](resources/tech-interview-handbook/apps/website/contents/behavioral-interview.md) + [senior candidates](resources/tech-interview-handbook/apps/website/contents/behavioral-interview-senior-candidates.md). Draft your [self-introduction](resources/tech-interview-handbook/apps/website/contents/self-introduction.md).

### Week 2: Building blocks I (networking, load balancing, caching)
- Learn
  - SDP sections: DNS, CDN, Load balancer, Reverse proxy, Application layer, Cache
  - BBG: [must-know building blocks](resources/system-design-101/data/guides/must-know-system-design-building-blocks.md), [LB vs API gateway vs reverse proxy](resources/system-design-101/data/guides/reverse-proxy-vs-api-gateway-vs-load-balancer.md), [load balancing algorithms](resources/system-design-101/data/guides/top-6-load-balancing-algorithms.md), [top caching strategies](resources/system-design-101/data/guides/top-5-caching-strategies.md), [how caches go wrong](resources/system-design-101/data/guides/how-can-cache-systems-go-wrong.md), [consistent hashing](resources/system-design-101/data/guides/consistent-hashing.md)
- Practice: [SDP: Query cache](resources/system-design-primer/solutions/system_design/query_cache/README.md)
- Code: Linked lists, Stacks, Queues
- Behavioral: a story about a production incident you handled.

### Week 3: Building blocks II (databases and consistency)
- Learn
  - SDP sections: Database (RDBMS, replication, federation, sharding, denormalization, SQL tuning, NoSQL, SQL vs NoSQL), Consistency patterns, Availability patterns
  - BBG: [database isolation levels](resources/system-design-101/data/guides/what-are-database-isolation-levels.md), [sharding crash course](resources/system-design-101/data/guides/a-crash-course-in-database-sharding.md), [choosing a database](resources/system-design-101/data/guides/how-to-choose-the-right-database.md), [pessimistic vs optimistic locking](resources/system-design-101/data/guides/pessimistic-vs-optimistic-locking.md), [eventual consistency patterns](resources/system-design-101/data/guides/top-eventual-consistency-patterns-you-must-know.md), [CAP misunderstood](resources/system-design-101/data/guides/cap-theorem-one-of-the-most-misunderstood-terms.md)
- Practice: [SDP: Key-value store for a social graph](resources/system-design-primer/solutions/system_design/social_graph/README.md)
- Code: Trees, Binary search
- Behavioral: a story about a technical decision you disagreed with.

---

## Phase 2: Distributed systems + classic problems (Weeks 4–7)

### Week 4: Async processing, messaging, microservices
- Learn
  - SDP sections: Asynchronism (message queues, task queues, back pressure), Communication (TCP/UDP, RPC, REST)
  - BBG: [Kafka 101](resources/system-design-101/data/guides/the-ultimate-kafka-101-you-cannot-miss.md), [can Kafka lose messages](resources/system-design-101/data/guides/can-kafka-lose-messages.md), [orchestration vs choreography](resources/system-design-101/data/guides/orchestration-vs-choreography-microservices.md), [event sourcing](resources/system-design-101/data/guides/how-do-we-incorporate-event-sourcing-into-the-systems.md), [change data capture](resources/system-design-101/data/guides/change-data-capture-key-to-leverage-real-time-data.md), [distributed locks](resources/system-design-101/data/guides/why-do-we-need-to-use-a-distributed-lock.md)
- Practice: [SDP: Web crawler](resources/system-design-primer/solutions/system_design/web_crawler/README.md)
- Code: Heaps, Graphs (BFS/DFS)
- Behavioral: a story about mentoring someone or growing your team.

### Week 5: Social and feed systems
- Learn: [SDP: Twitter timeline + search](resources/system-design-primer/solutions/system_design/twitter/README.md). Then read 2–3 case studies from [awesome-scalability](resources/awesome-scalability/README.md) (Twitter, Instagram, Facebook sections).
- Practice: News feed (timed, own design first). Rate limiter (timed). Use [awesome-system-design-resources](resources/awesome-system-design-resources/README.md) to find reference answers.
- Code: Graphs continued, Topological sort
- Behavioral: a story about delivering under a tight deadline.

### Week 6: Scaling end to end
- Learn: [SDP: Scaling a system to millions of users on AWS](resources/system-design-primer/solutions/system_design/scaling_aws/README.md), [SDP: Sales rank](resources/system-design-primer/solutions/system_design/sales_rank/README.md). BBG: [scale your database](resources/system-design-101/data/guides/7-must-know-strategies-to-scale-your-database.md), [scalability strategies](resources/system-design-101/data/guides/8-must-know-scalability-strategies.md), [reduce latency](resources/system-design-101/data/guides/top-5-strategies-to-reduce-latency.md)
- Practice: Chat system (WhatsApp-style), Notification service
- Code: Intervals, Dynamic programming (start)
- Behavioral: a story about a failure and what you learned from it.

### Week 7: More classic problems + object-oriented design
- Learn: [SDP object-oriented design solutions](resources/system-design-primer/solutions/object_oriented_design/) (LRU cache, parking lot, call center, online chat)
- Practice: URL shortener at scale, Distributed ID generator, Search autocomplete
- Code: Dynamic programming continued
- Behavioral: a story about influencing without authority (cross-team work).

---

## Phase 3: Payments and fintech, your focus area (Weeks 8–10)

This is where your banking background counts. Keep notes in `notes/payments/`.

### Week 8: Payment fundamentals
- Learn
  - BBG: [how to learn payments](resources/system-design-101/data/guides/how-to-learn-payments.md), [payments ecosystem](resources/system-design-101/data/guides/the-payments-ecosystem.md), [payment system](resources/system-design-101/data/guides/payment-system.md), [QR code payments](resources/system-design-101/data/guides/4-ways-of-qr-code-payment.md) (very relevant to PayPay), [digital wallets](resources/system-design-101/data/guides/digital-wallet-in-traditional-banks-vs-wallet-in-blockchain.md), [ACH](resources/system-design-101/data/guides/how-does-ach-payment-work.md), [SWIFT](resources/system-design-101/data/guides/swift-payment-messaging-system.md), [FX payments](resources/system-design-101/data/guides/foreign-exchange-payments.md), [UPI](resources/system-design-101/data/guides/unified-payments-interface-upi-in-india.md)
- Practice: Design a payment system (checkout → PSP → ledger)
- Behavioral: a story from your banking work about a correctness or compliance problem.

### Week 9: Correctness (idempotency, double payment, ledgers)
- Learn
  - BBG: [avoid double payment](resources/system-design-101/data/guides/how-to-avoid-double-payment.md), [cases for idempotency](resources/system-design-101/data/guides/top-6-cases-to-apply-idempotency.md), [reconciliation](resources/system-design-101/data/guides/reconciliation-in-payment.md), [Shopify's resilient payment principles](resources/system-design-101/data/guides/10-principles-for-building-resilient-payment-systems-by-shopify.md)
  - Topics to write up in your own words: idempotency keys, exactly-once vs at-least-once + dedup, double-entry ledger, sagas vs 2PC, outbox pattern, distributed transactions
  - Engineering blogs ([engineering-blogs](resources/engineering-blogs/README.md)): Stripe, Uber, Airbnb (search for "payments"/"ledger" posts)
- Practice: Digital wallet (top-up, P2P transfer, balance). Ledger service.
- Behavioral: a story about protecting data or money correctness under pressure.

### Week 10: High throughput + reliability
- Learn: flash-sale / high-concurrency patterns, rate limiting, circuit breakers, retries with backoff and jitter, multi-region active-active, disaster recovery ([BBG: cloud DR strategies](resources/system-design-101/data/guides/cloud-disaster-recovery-strategies.md)), [deployment strategies](resources/system-design-101/data/guides/top-5-most-used-deployment-strategies.md)
- Practice: QR merchant payment at campaign peak (a cashback campaign for millions of users). Fraud/risk check service.
- Code: mixed review (timed mocks)
- Behavioral: a story about a large migration or a re-architecture.

---

## Phase 4: ML systems, frontend, mocks (Weeks 11–12)

### Week 11: ML / LLM system design + frontend
- Learn
  - [ML systems design: research vs production](resources/machine-learning-systems-design/content/research-vs-production.md), [designing an ML system](resources/machine-learning-systems-design/content/design-a-machine-learning-system.md), [case studies](resources/machine-learning-systems-design/content/case-studies.md), [exercises](resources/machine-learning-systems-design/content/exercises.md)
  - [Front-end interview handbook](resources/front-end-interview-handbook/README.md): only the parts relevant to React/Next.js and frontend system design
- Practice: Fraud detection ML system. LLM-powered customer support assistant (RAG, evals, latency/cost).
- Behavioral: a story about leading an AI initiative.

### Week 12: Mocks and polish
- [TIH: Mock interviews](resources/tech-interview-handbook/apps/website/contents/mock-interviews.md). Do at least 2 system design mocks and 2 coding mocks with a peer or a platform.
- Re-run your 3 weakest designs from `designs/` from scratch under a timer.
- [TIH: Resume](resources/tech-interview-handbook/apps/website/contents/resume.md), [final questions to ask](resources/tech-interview-handbook/apps/website/contents/final-questions.md), [negotiation](resources/tech-interview-handbook/apps/website/contents/negotiation.md), [understanding compensation](resources/tech-interview-handbook/apps/website/contents/understanding-compensation.md)
- Read through all of `behavioral/stories.md` aloud once.

---

## Ongoing / as needed
- **Gaps in CS fundamentals**: use [coding-interview-university](resources/coding-interview-university/README.md) as a reference only. Look up a topic when you hit a gap; don't work through the whole thing.
- **Depth on demand**: when a concept feels shallow, search the ~400 ByteByteGo guides: `ls resources/system-design-101/data/guides | grep -i <topic>`
- **Real-world grounding**: one engineering blog post per week from [engineering-blogs](resources/engineering-blogs/README.md) or [awesome-scalability](resources/awesome-scalability/README.md).

---

## Fast track (4 weeks, if the interview is close)

| Week | Focus |
|---|---|
| 1 | Week 1 process + Weeks 2–3 building blocks (skim the SDP README end to end) |
| 2 | Payments: Weeks 8–9 in full. Practice payment system + digital wallet. |
| 3 | Week 10 (high throughput) + 3 classic problems: news feed, rate limiter, chat |
| 4 | Mocks, behavioral stories (aim for 8–10 polished STAR stories), coding: the handbook's shortest study plan |
