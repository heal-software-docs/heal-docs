---
title: "Deploying the Grafana Dashboard"
description: "Deploying the Grafana Dashboard in EUM Installation & Integration Guide."
reading_time: 4
updated: "Jul 15, 2026"
updated_iso: "2026-07-15T08:06:45.748Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "f258e941-1694-4d43-9439-2a5d9d301fb6"
---

## Deploying the Grafana Dashboard {#deploying-the-grafana-dashboard}

### Creating the EUM Data Source {#creating-the-eum-data-source}

1.  Create a new Elasticsearch data source.
2.  Name the data source **OpenSearch-DEM**.
3.  Under the **HTTP** configurations, update the **URL** field with the HTTP URL of the OpenSearch instance. Example: `http://192.0.2.118:9201`
4.  Under the **Auth** configurations, enable the **Basic auth** toggle and enter the OpenSearch username and password in the basic auth details. If your OpenSearch instance still uses the shipped default credentials, change them before go-live.
5.  In the **Elasticsearch details** section, set the index name to match the EUM index pattern created during Filebeat configuration (`heal-dem-raw-*`).
6.  Click **Save**.
7.  Click **Test** and confirm the data source connects successfully.

### Importing the EUM Dashboard JSONs {#importing-the-eum-dashboard-jsons}

<div class="admonition note"><p class="admonition-title"><strong>Note</strong></p><p><code>EUM Dashboard.json</code> and <code>Audit Dashboard.json</code> are delivered with the HEAL release package (contact HEAL Support).</p></div>

1.  In Grafana, click **Create** → **Import**.
2.  Click **Upload JSON File**.
3.  Select the `EUM Dashboard.json` file.
4.  Create a folder named **DEM**, and select the data source you created to map it to the dashboard.
5.  Click **Import**.
6.  Repeat steps 1 through 5 for the `Audit Dashboard.json` file.

## Viewing the EUM Dashboard {#viewing-the-eum-dashboard}

1.  Once the EUM Dashboard JSON is imported into Grafana, click **External Links** from the HEAL UI dashboard.
2.  Select **EUM Dashboard** from the list of available dashboards under External Links. This directs you to the Grafana dashboard, which presents a comprehensive display of your application's transaction metrics.

The dashboard is organized into several key performance indicators:

| Dashboard element | What it shows |
| --- | --- |
| **Total** | The aggregate count of all transactions within the monitoring scope. |
| **Success** | The total number of transactions completed successfully without errors — a key indicator of application reliability. |
| **Failure** | The count and percentage of transactions that did not complete as expected and may require further analysis. |
| **Slow** | Transactions that exceeded a predefined threshold for completion time, potentially impacting user experience. |
| **Count vs Avg Response Time (Android / iOS)** | Transaction count over time plotted against average response time for each platform. |

Three donut charts break down the top 5 transactions by outcome:

-   **Transaction Breakup — Top 5 (Success)** — The top 5 successful transactions, with each segment labeled with its average response time in seconds and the URL or service call it corresponds to. Percentages indicate each transaction's contribution to the success metric.
-   **Transaction Breakup — Top 5 (Failed)** — The top 5 failed transactions. Each slice shows the failure rate for a given URL or service endpoint; the percentage signifies the proportion of total failures.
-   **Transaction Breakup — Top 5 (Slow)** — The top 5 slowest transactions, highlighting which transactions take the most time, with percentages showing their relative contribution to the overall slowness metric.

The **transaction details table** reports per-URL metrics:

| Column | Description |
| --- | --- |
| **URL** | The monitored endpoint; typically represents a distinct application function such as registration or authorization. |
| **Total** | Total number of transactions made to the URL. |
| **Success / Success%** | Count and percentage of successful transactions — a key indicator of how reliably each endpoint performs. |
| **Failed / Failed%** | Count and failure rate per URL. A `NaN` value indicates no recorded failures for that URL, or that the failure rate is not applicable. |
| **Slow / Slow%** | Count and percentage of transactions slower than the expected threshold — useful for identifying performance bottlenecks. |

The **trace table** displays individual transaction traces:

| Column | Description |
| --- | --- |
| **Trace ID** | A unique identifier for each transaction trace. |
| **Time** | The timestamp when the trace was recorded. |
| **URL** | The specific endpoint that was called. |
| **Status Code** | The HTTP status code returned — `200` usually means success, while codes such as `404` or `500` represent errors. |
| **Response Time** | Time taken for the transaction to complete, in milliseconds or seconds. |

## Verify It Works {#verify-it-works}

After completing the integration, confirm data is flowing end to end:

1.  **SDK loads** — Browse the instrumented application and open the browser's developer tools. In the **Network** tab, confirm `heal-eum-sdk.js` is served with a `200` response on the monitored pages.
2.  **Beacons fire** — Still in the Network tab, look for beacon requests to `/boomerang_handler` (or your configured `beaconHandler`) carrying EUM data in the query string. If tracing is enabled, POST requests to `/v1/traces` (or your configured `traceHandler`) should return a 2xx response.
3.  **Access logs capture events** — On the target server, confirm EUM events appear as query-string entries in the web server access log, in the recommended log format.
4.  **Events are shipped** — Check the LogScan agent logs (Filebeat/Rsyslog) for forwarded events, and confirm the `heal-dem-raw-*` indices in OpenSearch are receiving documents.
5.  **Dashboards populate** — Open the EUM dashboard in Grafana (**External Links** → **EUM Dashboard**) and confirm transactions appear within a few minutes of browsing the application.

<div class="admonition tip"><p class="admonition-title"><strong>Troubleshooting</strong></p><p>If no data appears, verify that the <code>heal-dem-ingest-pipeline</code> and <code>heal-dem-ism-policy</code> exist in OpenSearch, that ports <strong>12791</strong> and <strong>4318</strong> are reachable per the FAR document, and that Logstash is running on the HEAL server. For further assistance, contact <a href="mailto:support@healsoftware.ai">support@healsoftware.ai</a>.</p></div>

Next

-   [Mobile App Monitoring](mobile-sdk-integration-guides/index.md) — integrate the Android, iOS, Flutter, and React Native SDKs.
-   [JIM Agent Installation &amp; Configuration Guide](jim-agent-installation-and-configuration-guide/index.md) — instrument backend services so end-user traces propagate end to end.
-   [End User Monitoring (EUM)](heal-apm-end-user-monitoring-eum.md) — what the capability delivers and the dashboards it feeds.
-   [NGINX OpenTelemetry Web Tracing Guide](nginx-opentelemetry-web-tracing-guide.md) — web tracing setup for NGINX front ends.
