---
title: "Service Dependency Map"
description: "Visualize service-to-service dependencies and transaction flow across your application topology."
reading_time: 2
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T09:58:13.207Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "17ea13b4-11b0-4651-9ac7-b173211bf5d6"
---

The Service Dependency Map (SDM) provides a **single pane view** of transactions spanning multiple applications, visualizing how services call each other and how transactions flow across the application topology.

---

## What SDM Shows {#what-sdm-shows}

The SDM visualizes:

-   **Service-to-service dependencies** — which services call which other services
-   **Transaction flow paths** — how requests traverse across multiple application components
-   **Component relationships** — upstream and downstream dependencies between hosts, app servers, web servers, and databases
-   **Health indicators** — color-coded status of each component based on current metrics

---

## How It Works {#how-it-works}

The SDM is built **automatically** from two data sources — no manual configuration is required:

| Data Source | What It Provides |
| --- | --- |
| [Auto Discovery](heal-apm-auto-discovery.md) | Discovers hosts, components, and network connections between them |
| Transaction traces | Observed call patterns from distributed tracing (JIM Agent / OTEL) |

As transactions flow through your application stack, HEAL captures the inter-service calls and builds a real-time map of dependencies.

---

## Viewing the Service Dependency Map {#viewing-the-service-dependency-map}

### In the HEAL UI {#in-the-heal-ui}

1.  Open the HEAL UI: `https://<HEAL_IP>:9998/heal-ui-service/`
2.  Click on your **Application** (e.g., `Petclinic`)
3.  The **Application Summary** page displays the service topology
4.  Click on a **Service** (e.g., `PetclinicService`) to see its components

The map shows each component as a node with connections drawn between dependent services.

### Reading the Map {#reading-the-map}

| Visual Element | Meaning |
| --- | --- |
| **Node** | A discovered component (web server, app server, database, etc.) |
| **Edge / Arrow** | A dependency — the direction shows the calling relationship |
| **Color** | Health status — green (healthy), yellow (warning), red (critical) |
| **Node label** | Component type, host address, and port |

---

## Use Cases {#use-cases}

### Impact Analysis {#impact-analysis}

When a component is experiencing issues, the SDM shows:

-   Which upstream services are affected
-   Which downstream dependencies the component relies on
-   The full blast radius of a potential failure

### Change Management {#change-management}

Before deploying changes to a component, use the SDM to understand:

-   Which services depend on the component being changed
-   What the transaction flow looks like through that component
-   Whether there are redundant paths that provide failover

### Incident Investigation {#incident-investigation}

During an incident:

1.  Open the SDM to see the overall service topology
2.  Identify components with red or yellow health indicators
3.  Trace the transaction path to find where the bottleneck or failure occurs
4.  Click on individual components to drill down into detailed metrics

---

## Related Features {#related-features}

| Feature | Relationship to SDM |
| --- | --- |
| [Auto Discovery](heal-apm-auto-discovery.md) | Discovers the components that populate the SDM |
| [Transaction Monitoring](heal-apm-transaction-monitoring.md) | Provides the trace data that reveals dependencies |
| [Health Summary](viewing-service-details-what-you-can-do-here.md) | Shows the health of each component visible in the SDM |
