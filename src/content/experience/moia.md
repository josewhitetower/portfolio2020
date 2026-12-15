---
role: Senior Software Engineer
company: MOIA GmbH
link: https://www.moia.io/
place: Hamburg
start: Jul 2022
end: today
order: 1
stack: ["TypeScript", "React", "Kotlin", "GraphQL", "MapLibre GL", "AWS", "Playwright"]
---
Senior software engineer on a team of six that owns service-area and stop-network configuration for a ride-pooling service, working on the internal web platform that operations teams use to configure and run it.

- Own features end to end across a React and TypeScript frontend, Kotlin services on AWS Lambda and DynamoDB, GraphQL APIs and dbt data models, in a team that releases small changes often, with more than 550 of my pull requests merged since 2022.
- Built screens, services and map views that operations teams use to configure service areas, stops and operating hours, including a bulk edit that changes many stops at once and reports each failure, so routine changes no longer need a developer.
- Built the stop-quality loop for autonomous vehicles across data, API and map: it measures where vehicles really stop, proposes a better position, and lets an operations manager move the stop from the map. It is live in production, and an operations manager accepted its first proposed move.
- Led the stop map's move from Leaflet to MapLibre and rebuilt stop search together with its backend.
- Wrote frontend tests in Vitest and Playwright and tests for the Kotlin services; found why most changes ran every end-to-end test and fixed my team's side, cutting the projects a change in my team's area affects from 101 to 9; cut the shared Lambda package by 10% and added a CI size budget so an oversized Kotlin package fails before AWS rejects the deploy.
- Added a guard against unsafe stop deactivations; it has blocked unsafe runs on seven occasions.
- Reviewed more than 750 of my teammates' pull requests since 2022, at the design level, and most of my deep reviews mentor a teammate in my area; I work directly with operations users to shape the tools.
- In review, set the meaning and error handling of a teammate's bulk delete and of a shared error-translation module, and proposed a uniqueness rule for relocation proposals.
- Onboard new teammates and take part in hiring.
