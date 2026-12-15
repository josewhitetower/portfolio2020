---
title: "Self-service operations tools for a ride-pooling service"
kind: case-study
summary: Internal web tools that let operations teams configure and run a ride-pooling service.
year: "2022 – today"
order: 1
stack: ["TypeScript", "React", "Kotlin", "GraphQL", "MapLibre GL"]
---
**Context.** Operations teams run a ride-pooling service day to day and need web tools to configure and monitor it. The tools cover planning and operating service areas.

**My role.** Senior software engineer on a team of six, and the main contributor to the stop tool: I own features from the data model to the map screen.

**What I built.** Screens and services for configuring service areas and operating hours, with map views for drawing and checking them.

**The hard part.** Keeping map-heavy screens fast and understandable with large data sets. I moved the stop map from Leaflet's DOM rendering to MapLibre's WebGL, with both engines behind a feature toggle and a dedicated end-to-end suite, so the switch was gradual and zooming lost its grey artefacts.

**Outcome.** Operations teams configure the service themselves, without developer help for routine changes.
