---
title: "KPI Details"
description: "How the SAP HANA Connector connects, discovers services, and extracts KPIs."
reading_time: 3
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:21.842Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "72876102-c5bc-40db-8ba6-7821149aa7e3"
---

## How KPI Extraction Works {#how-kpi-extraction-works}

### Initialization (initialize()) {#initialization-initialize}

1\. Establish a HANA connection using the following:

-   JDBC URL,
-   username, and
-   Base64-decoded password.

2\. Run HANA**\_Connections\_Statistics.sql** against HANA queries **M\_CONNECTION\_STATISTICS** and **M\_SERVICES** to discover all active services and their ports.

3\. Populate **host\_service\_mapper** — for each discovered **indexserver** or **xsengine** service, insert into **host\_service\_mapper** if not already present.

4\. Load **hana\_kpis** — fetch all rows into memory; build a kpiIdentifier → id map.

5\. Load **a1\_logscan\_heal\_instance\_mapper** — read the first record and store **logscanInstanceId**.

6\. Load **sql\_file\_path\_mapper** — fetch only rows matching the current chainId where **query\_status = 1**.

7\. Pre-load SQL file contents — read each SQL file from disc into a queryMapper (fileName → SQL string).

### Extraction (extract(from, to)) {#extraction-extract-from-to}

For each enabled query file in **sql\_file\_path\_mapper,** follow the steps below.

1\. Filter KPIs from **hana\_kpis**, find all entries whose **kpi\_query\_id** matches **query\_id**.

2\. Route to the correct extraction method:

| f**ile\_name** | **Method** | **HANA Source Table** |
| --- | --- | --- |
| NSE\_Buffer | fetchNSEBufferData() | SYS.M\_BUFFER\_CACHE\_STATISTICS |
| Data\_Schema | fetchDataSchema() | M\_TABLE\_PERSISTENCE\_STATISTICS, etc. |
| (all others) | fetchKPIData() | M\_LOAD\_HISTORY\_SERVICE |

3\. Inject dynamic values (standard workload queries):

-   -   Replace ‘?’ with the formatted from timestamp (using query\_date\_format and hana\_time\_zone).
    -   Replace ‘s’ with the last two digits of the service port from **host\_service\_mapper**.

4\. Execute the query on the HANA JDBC connection.

5\. Map result columns to KPI objects using **kpi\_name** as the column alias:

-   -   **Scalar KPIs (is\_group=0):** each row produces one LogscanLogAnalyzerKpi with a numeric value.
    -   **Group KPIs (is\_group=1):** rows are aggregated into a map (sub-key → value) keyed by VOLUME\_ID (NSE) or schema/table name (Data Schema).

6\. **Error handling:** if a scalar KPI value is negative, it is set to null, and error code E2062 is recorded.

### Output {#output}

Each extracted KPI is wrapped in an AdapterItem and returned as a List&lt;AdapterItem&gt;. The downstream HealKPITransformer and HealKPIGrpcLoader workers transform and push these to the Heal platform.

## Minimum Setup Example {#minimum-setup-example}

1\. Create and use the adapter database:

```
DROP DATABASE IF EXISTS dataadapter_saphana;
CREATE DATABASE dataadapter_saphana;
USE dataadapter_saphana;
```

2\. Create required tables:

-   **Run**: adapter.sql (framework tables)
-   **Run**: adapter\_hana\_create.sql (HANA-specific tables)

3\. Register the Heal instance.

```
INSERT INTO a1_logscan_heal_instance_mapper VALUES ('sapsrvs4hana', '299a5907-29f5-4f3b-ad77-6a242eb30d9e', '84f9ed60-6219-4e28-9840-e5286b25e18b');
```

4\. Register the SQL query files (chain\_id must match adapter config):

```
INSERT INTO sql_file_path_mapper VALUES
(1, 'IndexSrv_Worload_Count', 'HANA_IndexSrv_Worload_Count.sql', 'Saphana ExtractorM', 'indexserver', 1),
(3, 'IndexSrv_Worload_DataProc', 'HANA_IndexSrv_Worload_DataProc.sql', 'Saphana ExtractorM', 'indexserver', 1),
(4, 'IndexSrv_Worload_RespTime', 'HANA_IndexSrv_Worload_RespTime.sql', 'Saphana ExtractorM', 'indexserver', 1),
(5, 'XSEngine_Worload_Count', 'HANA_XSEngine_Worload_Count.sql', 'Saphana ExtractorM', 'xsengine', 1),
(6, 'XSEngine_Worload_DataProc', 'HANA_XSEngine_Worload_DataProc.sql', 'Saphana ExtractorM', 'xsengine', 1),
(7, 'XSEngine_Worload_RespTime', 'HANA_XSEngine_Worload_RespTime.sql', 'Saphana ExtractorM', 'xsengine', 1),
(8, 'NSE_Buffer', 'NSE_Buffer.sql', 'Saphana ExtractorM', ' ', 1),
(9, 'Data_Schema', 'HANA_Data_Schemas.sql', 'Saphana ExtractorM', ' ', 1);
```

5\. Register all KPIs (see adapter\_hana\_insert.sql for full 85 entries):

```
INSERT INTO hana_kpis VALUES
(1, 'CONNECTION_COUNT', 'INDEXSERVER_CONNECTION_COUNT', 1, 0),
(2, 'TRANSACTION_COUNT', 'INDEXSERVER_TRANSACTION_COUNT', 1, 0),
-- ... (see adapter_hana_insert.sql for all 85 entries)
(83, 'Current_Size_in_GB', 8, 0),
(84, 'Max_Buffer_Size_in_GB', 8, 0),
(85, 'SIZE_GB', 9, 0);
```

6\. **host\_service\_mapper** is populated automatically on the first run. To seed manually, execute the following command:

```
INSERT INTO host_service_mapper VALUES (30003, 'your-hana-host', 'indexserver'), (30007, 'your-hana-host', 'xsengine');
```

## Viewing KPIs {#viewing-kpis}

After configuring the HANA connector using the Control Center, you can view the HANA service-related KPIs in the HEAL UI.

To view the KPIs, follow the steps below.

1.  Login to the HEAL UI application by entering the **Username** and **Password** you received in your email.

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_8f3bc11818_608f055e5a07.png)

2.  After successful login, the dashboard below:

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_22e9c7e5ca_a559034dc14f.png)

3.  Choose the **Account** **ID (1)** from the drop-down and then select the application pod (2).

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_75d635c670_5d8d80076658.png)

4.  On the **Application** **summary** page, click the HANA **service** in the SDM screen to view the service details of the SAP service.

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_746999f8a9_92b3ec674048.png)

5.  The **Service Details** screen displays the number of instances running on this service, workload KPIs, behaviour KPIs, active signals, and events. You only have access to those services mapped to applications assigned to you.

To view the instance details, click a block with events at the instance level, as shown below.

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_374f3da705_cf8f4c92df18.png)

6.  The **Instance** **Details** screen displays the metrics related to that KPI category, as shown below.

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_c7f793f3d1_5ee597d6c914.png)
