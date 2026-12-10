---
title: "Verify"
description: "Verify in Uptime & Downtime Report Configuration."
reading_time: 2
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T09:58:16.125Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "34734999-5474-48e0-af78-95f7ada5702d"
---

## Verify {#verify}

Verify the configuration end to end by adding the Grafana data sources, importing the uptime dashboard, and confirming that report data renders.

### Add the OpenSearch data source {#add-the-opensearch-data-source}

1.  Log in to the Grafana dashboard and navigate to **Settings** &gt; **Data sources**.
2.  On the **Data sources** page, click **Add data source**.
3.  Search for **Elasticsearch** and select the Elasticsearch data source (Grafana connects to OpenSearch through it).
4.  On the **Elasticsearch data source** page, fill in the following sections:
    
    | Section | Parameters |
    | --- | --- |
    | **Name** | Enter the report name. |
    | **HTTP** | **URL** — the OpenSearch IP address and port. |
    | **Auth** | Enable the **Basic auth** and **Skip TLS Verify** toggles. |
    | **Basic Auth Details** | **User** and **Password** (reset as per your requirements). |
    | **Elasticsearch details** | **Index name** — the index pattern name (i.e., `heal_uptime_data`), plus **Pattern**, **Time field name**, **ElasticSearch version**, and **Max concurrent Shard Requests**. |
    | **Save &amp; test** | Save the changes. |
    
5.  Confirm that the message **Index OK. Time field name OK** appears.

### Add the MySQL data source {#add-the-mysql-data-source}

1.  On the **Data sources** page, search for **MySQL** and select the MySQL data source from the list.
2.  On the **MySQL data source** page, fill in the following sections:
    
    | Section | Parameters |
    | --- | --- |
    | **MySQL Connection** | **Host** — the Percona primary IP address and port. **Database** — `appsone`. **User** — the database user. **Password** — reset as per your requirements. **Skip TLS Verify** — enable the toggle. |
    | **Save &amp; test** | Save the changes. |
    
3.  Confirm that the message **Database Connection OK** appears.

### Import the uptime dashboard and view the reports {#import-the-uptime-dashboard-and-view-the-reports}

1.  In Grafana, hover over the **Dashboards** icon and click **Browse**.
2.  Navigate to **New** &gt; **Import**.
3.  Click **Upload JSON file**, select the uptime dashboard JSON file from the report package, and click **Open**.
4.  On the **Options** page, provide the following, then click **Import**:
    -   **Folder** — the uptime folder name.
    -   **heal\_uptime\_data** — select the `heal_uptime_data` data source (the index name configured under **Data sources**).
    -   **MySQL** — select the MySQL data source.
5.  Confirm that the uptime report renders with data.
6.  To view the downtime data, hover over the **Dashboards** icon, click **Browse**, select the downtime dashboard from the **Dashboards** page, and confirm that the planned and unplanned downtime details are displayed.

Next

-   [Application Uptime Summary reference](day-end-report-reference.md#rt-application-uptime-summary) — the collated application-level uptime report that builds on this data.
-   [Out-of-Box Reports](heal-apm-out-of-box-reports.md) — the reports HEAL ships with, no extra configuration required.
