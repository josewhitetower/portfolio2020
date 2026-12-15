---
title: "Stop-quality loop for autonomous vehicles"
kind: case-study
summary: A loop that measures where autonomous vehicles really stop, proposes a better stop position and lets an operations manager move the stop from the map.
order: 2
stack: ["Kotlin", "AWS Lambda", "DynamoDB", "GraphQL", "React", "TypeScript", "MapLibre GL"]
---
**Context.** Autonomous vehicles do not always stop exactly where a stop is planned. The product needed to find the worst stops, let an operations manager move one, and show whether the move helped.

**My role.** Full-stack, across teams: I owned the operator tool and the API contract with a data-science teammate's analysis job.

**What I built.** Stopping-accuracy views and real stopping positions on the map; a GraphQL API that is the analysis job's single write path; and a "move stop here" action on the map.

**The hard part.** Keeping the proposals trustworthy. A proposal is hidden, not deleted, when its stop has changed since the analysis, and "one open proposal per stop" is enforced in the database with a marker item written in the same transaction, instead of relying on only one job writing. The map action refetches after errors, because a failed write may already have been applied.

**Outcome.** Live in production. The loop has closed end to end, and an operations manager accepted its first proposed move. Measuring the effect of accepted moves is the next step.
