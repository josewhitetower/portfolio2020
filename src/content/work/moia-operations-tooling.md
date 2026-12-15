---
title: "Self-service operations tools for a ride-pooling service"
kind: case-study
summary: Internal web tools that let operations teams configure the stops and service areas of a ride-pooling service themselves.
year: "2022 – today"
order: 1
stack: ["TypeScript", "React", "Kotlin", "GraphQL", "MapLibre GL"]
---
**Context.** Operations teams run a ride-pooling service day to day and need web tools to configure and monitor it. The tools cover planning and operating service areas.

**My role.** Full-stack engineer on a team of six: I own features from the data model to the map screen.

**What I built.** Screens and services for configuring service areas and operating hours, with map views for drawing and checking them.

**The hard part.** Keeping map-heavy screens fast and understandable with large data sets. I moved the stop map from Leaflet to MapLibre. Leaflet already drew stops and shapes on canvas, but its base map was raster tiles, and zooming showed grey gaps while they loaded. The base map is now a vector map in a custom style; zooming no longer shows those gaps, as the team reported, though this was not benchmarked. Both engines ran behind a feature toggle, with a MapLibre end-to-end suite beside the Leaflet one, and the stop map now shares one map engine with the road-network map.

**Outcome.** Operations teams configure the service themselves, without developer help for routine changes.
