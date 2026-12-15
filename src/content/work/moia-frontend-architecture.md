---
title: "Frontend architecture of an operations backoffice"
kind: case-study
summary: "How I keep my team's part of a large, multi-team React backoffice correct as it grows: clear owners for state, contracts that admit failure, migrations in small steps and checks that enforce themselves."
year: "2022 – today"
order: 2
stack: ["TypeScript", "React", "Apollo Client", "GraphQL", "Nx", "MapLibre GL", "Vitest", "Playwright"]
---
## The software

Operations teams use the backoffice every day to configure and run a ride-pooling service. It is a single-page app in React and TypeScript that several product teams build together in one Nx monorepo. Each team owns its own libraries, shared code lives in platform libraries, and generated ownership files send each review to the team that owns the code. Data comes from a federated GraphQL API through Apollo Client.

My team owns the screens for stops, service areas and operating hours, and I am the main contributor to its stop-network tool. The monorepo setup, the platform libraries and the design system are other teams' work. What follows is my part.

## One owner for each piece of state

Three bugs in the stop map looked unrelated. A shared link reopened at another zoom and position, going back in the browser lost the filters, and the vehicle marker jumped to the middle of the map after a reload. They had one cause: three pieces of code wrote the URL, each in its own format. One wrote `lon` where the map read `lng`.

I gave the URL one encoder and decoder and moved every writer onto it in two steps. The decoder rejects a map area whose corners are not finite numbers, instead of passing a broken value to the map.

## Caching with clear keys

Apollo Client keeps one normalized cache for the whole app, so cache keys are part of the design. The map search kept every combination of its arguments in one cache entry, so results for one area could replace another's. I gave each area and search input its own entry, and made writes update results by entity identity instead of re-reading a query with its exact variables.

After a bulk edit, the single-stop form still read the old values from the cache, and saving it sent them back to the server. I now evict the edited stops from the cache after a bulk write. The regression test runs against a real Apollo cache, because that is where the bug lived.

I also made the map skip a new search when someone zooms into an area the last result already covers. I compared request counts before and after. The drop was not statistically significant, and I reported it that way.

## Contracts that admit failure

Operators change many stops at once, so I designed the bulk-update API for partial failure. Each stop returns its own success or error, and the screen shows exactly which stops failed. Flags change through lists of additions and removals instead of a replaced list, so two edits made at the same time do not overwrite each other.

A failed write may still have happened. That is why the [stop-quality loop](/work/moia-stop-quality-loop/) refetches after an error instead of assuming nothing changed.

## Migrations in small steps

I ship large changes in small, revertable pull requests:

- I moved the stop map from Leaflet to MapLibre with both engines side by side. The [operations tools case study](/work/moia-operations-tooling/) has the details.
- I moved every consumer of the map search to a new query, then removed the old query from the search service.
- I moved the stop tool's forms to react-hook-form in a stack of small pull requests, and moved its screens onto the company design system in steps.
- A hook returned a service area's internal ID in some places and its readable ID in others. I replaced it with one hook that returns both, everywhere it was used.
- I reverted a router upgrade of mine on the day it merged, then landed it again in smaller pull requests, one part of the app at a time.
- I put a new screen that had to open for one service area first behind a gate that fails closed: if the area cannot load, the screen stays off.

## Maps as data

- I wrote the stop map's styling as pure functions that turn data into GeoJSON and style values, each with unit tests, so a styling change is checked without a browser.
- For road closures, I built drawing tools for closures made of several segments, each with its own direction, and a turn-restriction tool that intersects two lines.
- When every drawing button stayed disabled in the deployed app, the cause was the site's security policy blocking an image the drawing library loads at start. I registered the image in code instead of loosening the policy.

## Checks that enforce themselves

- Most changes ran every end-to-end test. I traced it through the dependency graph: the shared test helpers imported the mock server, and the mock server imported one of my team's libraries. Fixing my team's side cut the projects a change in my team's area affects from 101 to 9. The shared part went to the platform team as a draft, an issue and a short talk.
- I turned a rule that lived only in the docs into a lint rule, so CI enforces it for people and coding agents alike.
- I made the instructions for coding agents come from one table that generates a file for each part of the codebase. CI fails when the files drift from the table, and each team owns its own rules.
- I added the type check to the pre-push hook and limited its translation scan to the projects a push touches.

## Fixes at the cause

I write each regression test at the layer where its bug lives, like the cache test above, and I look for the cause before adding a guard:

- A marker dragged on the map snapped back after saving. A form reset when a late query arrived and threw the drag away. The form now mounts only once its data has loaded, so nothing resets it.
- In a virtualized table, sorted rows kept another row's height, because the virtualizer and React identified rows in two different ways. Both now use the same key.
- A filter store read the URL and local storage as soon as it was imported, so every test near it inherited that state. I moved that work into an explicit init function that tests can call.

## Time in the service area's time zone

The operating-hours calendar I built shows times in the service area's time zone, not the browser's. A schedule ending at midnight created an empty entry on the next day. I fixed it by treating the end time as exclusive, with a test for exactly that case. Ranges over several days split into daily entries in pure, unit-tested functions.

## Review that changes designs

In review I ask what a change actually does. In a teammate's bulk delete, I pointed out that the backend only schedules the deletion. As a result, scheduled stops stay visible, the success message says when they will go, and partial failures share one result dialog. In another review I asked for backend error messages to be translated in one shared place, because the same errors reach other screens. Most of my detailed reviews go to one teammate in the same area, as mentoring.

## Decisions I would make again

- Find the missing owner of a format, a piece of state or a contract before patching its symptoms.
- Send changes, not whole records rebuilt from a client cache. Full-replace saves lose updates.
- Decide the measurement before the change, and report a null result as one.
- Keep guards simple. A check nobody can read gets switched off.
- Check who owns code before changing it: fix your side and take the shared part to its owners.
- Keep pull requests small and revertable, so that revert and retry stays cheap.
