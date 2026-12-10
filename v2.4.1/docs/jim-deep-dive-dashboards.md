---
title: "JIM Deep Dive Dashboards"
description: "Investigate database and transaction behavior with the available JIM Deep Dive dashboards."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:25.900Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Mahalya R","initials":"MR"}]
heal_id: "0d32ba95-5d63-4ad4-828f-ed0df5faff5f"
---

Open this JIM dashboard in your configured Grafana; requires Grafana access and JIM collection.

Use the JIM Deep Dive dashboards to narrow an investigation after the Summary or Audit dashboard identifies an outlier. The database view focuses on captured database operations; the transaction view focuses on captured HTTP requests and other instrumented transaction operations.

## Before You Start {#before-you-start}

-   Select the same time range, service, instance, and environment used in the originating investigation.
-   Confirm that the relevant JIM agent is reporting and that the deployment's instrumentation, exclusions, and sampling policy cover the operation.
-   Keep the Audit dashboard or trace waterfall available so you can correlate an outlier with its trace context.

## Database Deep Dive {#database-deep-dive}

Use the filters and panels available in your installed dashboard to compare captured database operations, response times, errors, and statement-level dimensions. Start with the largest latency or error contribution, then correlate it with the calling trace before assigning a cause.

<figure><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/jim-p038-01.png" alt="DB Deep Dive dashboard" style="max-width:100%;border:1px solid #e2e8f0;border-radius:8px"></figure>

## Transactions Deep Dive {#transactions-deep-dive}

Use the transaction view to compare captured request or operation duration, status, service, and trace dimensions. Follow the relevant trace identifier into the Audit dashboard or waterfall when the installed dashboard supports that navigation.

<figure><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/jim-p039-01.png" alt="Transactions Deep Dive dashboard" style="max-width:100%;border:1px solid #e2e8f0;border-radius:8px"></figure>

## Investigation Workflow {#investigation-workflow}

1.  Set the investigation time range and apply the narrowest reliable service or instance filters.
2.  Identify a latency, volume, or error outlier in the database or transaction view.
3.  Correlate the outlier with its trace and inspect parent, child, overlapping, and downstream operations.
4.  Validate the observation against application logs, database telemetry, deployment events, and infrastructure signals before concluding root cause.
5.  Record the time range, filters, trace identifier, and dashboard version with the investigation.

<div class="admonition note"><p class="admonition-title"><strong>Interpretation boundary</strong></p><p>Panel names, fields, units, and drill-down actions vary by JIM agent and dashboard release. Sampled or excluded activity may not appear, and an absent span does not prove that an operation did not occur.</p></div>
