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
Full-stack engineer on a team of six that owns service-area and stop-network configuration for MOIA's ride-pooling service.

- Own features end to end, from the protobuf schema and Kotlin service through the dbt model and Cube metric to the React UI, in a team that releases small changes often, with more than 550 of my pull requests merged since 2022.
- Top contributor to the stop-network tool operators use to configure stops, service areas and operating hours: screens, services and map views, including a bulk edit that changes many stops at once and reports each failure, so routine changes no longer need a developer.
- Drove the cross-team stop-quality loop for autonomous vehicles across data, API and map: it measures where vehicles really stop, proposes a better position, and lets an operations manager move the stop from the map. It is live in production, and an operations manager accepted its first proposed move.
- Led the stop map's move from Leaflet to MapLibre and rebuilt stop search together with its backend.
- In review, set the meaning and error handling of a teammate's bulk delete and of a shared error-translation module, and proposed a uniqueness rule for stop-relocation proposals.
- Reviewed more than 750 of my teammates' pull requests since 2022, at the design level, with most deep reviews mentoring one teammate. Onboard new teammates, take part in hiring, and work directly with operations users to shape the tools.
- Added a guard that stops any deactivation run that would leave an area with too few active stops; in production it has blocked an unsafe deactivation on seven occasions.
- Found why most changes ran every end-to-end test and fixed my team's side, cutting the projects a change in my team's area affects from 101 to 9; cut the shared Lambda package by 10% and added a CI size budget, so an oversized package fails before AWS rejects the deploy.
