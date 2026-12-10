---
title: "Creating Jaeger and OpenSearch Dashboards"
description: "Creating Jaeger and OpenSearch Dashboards in JIM Agent Installation & Configuration Guide."
reading_time: 3
updated: "Dec 4, 2026"
updated_iso: "2026-12-04T12:17:36.251Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "822bd1a0-7c99-4174-9925-8bb6040bdaee"
---

## Creating Jaeger and OpenSearch Dashboards {#creating-jaeger-and-opensearch-dashboards}

In this section, we will walk through the process of creating Jaeger and OpenSearch dashboards in Grafana for HEAL software.

### Add Elasticsearch Data Source {#add-elasticsearch-data-source}

**1.** Log in to your Grafana instance.

**2.** Click on the gear icon (Configuration) in the left sidebar menu.

**3.** Choose Data Sources from the dropdown menu.

<figure style="margin:1.5em 0;text-align:center"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/id_jim_x5458.png" alt="Grafana — Configuration &gt; Data Sources" style="max-width:100%;border:1px solid #e2e8f0;border-radius:8px"><figcaption style="font-size:0.9em;margin-top:0.5em">Grafana — Configuration &gt; Data Sources</figcaption></figure>

**4.** Click the **Add data source** button.

<figure style="margin:1.5em 0;text-align:center"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/id_jim_x5482.png" alt="Grafana — Add data source button" style="max-width:100%;border:1px solid #e2e8f0;border-radius:8px"><figcaption style="font-size:0.9em;margin-top:0.5em">Grafana — Add data source button</figcaption></figure>

The following page is displayed.

<figure style="margin:1.5em 0;text-align:center"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/id_jim_x5481.png" alt="Grafana — Add data source page" style="max-width:100%;border:1px solid #e2e8f0;border-radius:8px"><figcaption style="font-size:0.9em;margin-top:0.5em">Grafana — Add data source page</figcaption></figure>

**5.** Select Elasticsearch from the list of available data sources.

<figure style="margin:1.5em 0;text-align:center"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/id_jim_x5493.png" alt="Grafana — Select Elasticsearch data source" style="max-width:100%;border:1px solid #e2e8f0;border-radius:8px"><figcaption style="font-size:0.9em;margin-top:0.5em">Grafana — Select Elasticsearch data source</figcaption></figure>

### Configure Elasticsearch Settings {#configure-elasticsearch-settings}

**1.** Fill in the necessary details such as Name, URL, Access method, and authentication settings.

**2.** Make sure to update the URL field with the appropriate protocol ("http" or "https") based on your specific requirements.

<figure style="margin:1.5em 0;text-align:center"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/id_jim_x5494.png" alt="Elasticsearch settings — Name, URL, Access method" style="max-width:100%;border:1px solid #e2e8f0;border-radius:8px"><figcaption style="font-size:0.9em;margin-top:0.5em">Elasticsearch settings — Name, URL, Access method</figcaption></figure>

> **Note:** Configuration settings differ based on the software version (HEAL 1.0 or HEAL 2.0).

-   For HEAL 1.0, deactivate the Skip TLS Verify and replace "https" with "http" in the URL field.
-   For HEAL 2.0, activate Skip TLS Verify and replace "http" with "https" in the URL field.

<figure style="margin:1.5em 0;text-align:center"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/id_jim_x5523.png" alt="Elasticsearch settings — Save &amp; Test" style="max-width:100%;border:1px solid #e2e8f0;border-radius:8px"><figcaption style="font-size:0.9em;margin-top:0.5em">Elasticsearch settings — Save &amp; Test</figcaption></figure>

**3.** Click Save &amp; Test to validate and save the Elasticsearch data source configuration.

### Add Jaeger Data Source {#add-jaeger-data-source}

**1.** Navigate back to the Data Sources page.

**2.** Click the Add data source button again to add another data source.

**3.** Select Jaeger from the list of available data sources.

<figure style="margin:1.5em 0;text-align:center"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/id_jim_x5522.png" alt="Grafana — Select Jaeger data source" style="max-width:100%;border:1px solid #e2e8f0;border-radius:8px"><figcaption style="font-size:0.9em;margin-top:0.5em">Grafana — Select Jaeger data source</figcaption></figure>

**4.** Enter a name for the data source. Under Connection, enter the Jaeger URL, for example `https://<Jaeger IP>:16686`. In HEAL v2.4.2 the URL starts with `https://`; earlier versions used `http://`. If the Jaeger data source already exists from an earlier version, open it, change its URL to `https://`, and do steps 5 to 8 (see [Migrating HEAL to TLS 1.3](migrating-heal-to-tls-1-3.md#phase-2-add-tls-where-it-is-missing)).

**5.** Under Authentication, choose No Authentication from the Authentication methods dropdown.

**6.** Under TLS settings, tick Skip TLS certificate validation.

<figure style="margin:1.5em 0;text-align:center"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/jim-jaeger-ds-auth-tls-242.png" alt="Jaeger settings — URL, Authentication and TLS settings" style="max-width:100%;border:1px solid #e2e8f0;border-radius:8px"><figcaption style="font-size:0.9em;margin-top:0.5em">Jaeger settings — URL, Authentication and TLS settings</figcaption></figure>

**7.** Configure any additional settings as required by your specific Jaeger deployment.

**8.** Click Save &amp; test to validate and save the Jaeger data source configuration.

<figure style="margin:1.5em 0;text-align:center"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/jim-jaeger-ds-save-test-242.png" alt="Jaeger settings — Save &amp; test" style="max-width:100%;border:1px solid #e2e8f0;border-radius:8px"><figcaption style="font-size:0.9em;margin-top:0.5em">Jaeger settings — Save &amp; test</figcaption></figure>

## Importing JIM Dashboards JSONs {#importing-jim-dashboards-jsons}

This section details the process of importing JIM Dashboard JSONs in Grafana for HEAL software.

Import the following JSON files one at a time:

-   JIM Audit Dashboard.json
-   JIM Summary Dashboard.json
-   JIM Deep Dive.json

The location of these JSON files can be found in the **JIM Agent Installation &amp; Configuration Guide.pdf** document.

### Upload JSON File {#upload-json-file}

**1.** Log in to your Grafana instance.

**2.** Click on the + icon (Create) in the left sidebar menu.

**3.** Choose Import from the dropdown menu.

<figure style="margin:1.5em 0;text-align:center"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/id_jim_x5567.png" alt="Grafana — Create &gt; Import" style="max-width:100%;border:1px solid #e2e8f0;border-radius:8px"><figcaption style="font-size:0.9em;margin-top:0.5em">Grafana — Create &gt; Import</figcaption></figure>

**4.** Click the Upload JSON file button.

**5.** Browse and select the JSON file you want to upload (JIM Audit Dashboard.json, JIM Summary Dashboard.json, or JIM Deep Dive.json).

<figure style="margin:1.5em 0;text-align:center"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/id_jim_x5598.png" alt="Import — Upload JSON file" style="max-width:100%;border:1px solid #e2e8f0;border-radius:8px"><figcaption style="font-size:0.9em;margin-top:0.5em">Import — Upload JSON file</figcaption></figure>

**6.** In the import dashboard dialogue, choose the OpenSearch data source from the dropdown menu.

<figure style="margin:1.5em 0;text-align:center"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/id_jim_x5599.png" alt="Import dashboard — choose OpenSearch data source" style="max-width:100%;border:1px solid #e2e8f0;border-radius:8px"><figcaption style="font-size:0.9em;margin-top:0.5em">Import dashboard — choose OpenSearch data source</figcaption></figure>

**7.** Click on the Import button to complete the process.

> **Note:** Repeat these steps for each of the JIM Dashboard JSON files. Once you have successfully imported all three JSON files, you will have the JIM Audit Dashboard, JIM Summary Dashboard, and JIM Deep Dive Dashboard available in your Grafana instance.

## Overhead Data of JIM {#overhead-data-of-jim}

Below are the overhead data of JIM performance.

**1.** **With JIM Agent:**

**Load**: 200tps

**Duration**: 30 mins

**Application**: Tomcat - PetClinic

**CPU and Memory:**

| Metric | CPU Utilization |
| --- | --- |
| Without JIM Agent | 56.2% (refer image) |
| With JIM Agent | 56.3% (refer image) |
| Overhead | 0.1% |
| Head value (%) | 0.18% |

> **Note:** The above values indicate the additional overhead introduced by the JIM agent is negligible.

<figure style="margin:1.5em 0;text-align:center"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/id_jim_x5622.png" alt="JMC monitoring — With JIM Agent (Tomcat - PetClinic, 200 tps)" style="max-width:100%;border:1px solid #e2e8f0;border-radius:8px"><figcaption style="font-size:0.9em;margin-top:0.5em">JMC monitoring — With JIM Agent (Tomcat – PetClinic, 200 tps)</figcaption></figure>

**For Example:** /petclinicoracledb - 51 ms

**2.** **Without JIM Agent:**

**Load**: 200tps

**Duration**: 30 mins

**Application**: Tomcat - PetClinic

**CPU and Memory:**

<figure style="margin:1.5em 0;text-align:center"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/id_jim_x5682.png" alt="JMC monitoring — Without JIM Agent (Tomcat - PetClinic, 200 tps)" style="max-width:100%;border:1px solid #e2e8f0;border-radius:8px"><figcaption style="font-size:0.9em;margin-top:0.5em">JMC monitoring — Without JIM Agent (Tomcat - PetClinic, 200 tps)</figcaption></figure>

**Response time:**

| Metric | Average Response Time |
| --- | --- |
| Without JIM Agent | 99ms |
| With JIM Agent | 100ms |
| Difference | 1 |
| % Change | 1% |

**For Example:** /petclinicoracledb - 37 ms
