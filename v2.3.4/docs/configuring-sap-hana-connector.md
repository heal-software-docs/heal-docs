---
title: "Configuring SAP HANA Connector"
description: "Import the HEAL SSL certificate into the keystore to configure the connector."
reading_time: 8
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:22.307Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "335f99d4-8da7-41b6-b9c9-1b501e7397a8"
---

Follow the steps below to configure the SAP HANA Connector:

1\. Import the HEAL certificate into the keystore.

a. Generate the SSL certificate from the server using the following command:

```
echo -n | openssl s_client -connect '<SERVERIP>:<PORT>' | sed -ne '/-BEGIN CERTIFICATE-/,/-END CERTIFICATE-/p' >
/tmp/<servicename>.crt
```

Replace the following:

-   &lt;SERVERIP&gt;:&lt;PORT&gt;: The IP and PORT of GRPC/HAPROXY.

b. Import the certificate into the Java cacerts keystore using the following command:

```
keytool -import -trustcacerts -keystore
<JAVA_HOME>/jre/lib/security/cacerts -storepass changeit -noprompt - alias <servicename> -file /tmp/<servicename>.crt
```

c. Make a copy of your cacerts file to the config directory:

```
cp <JAVA_HOME>/jre/lib/security/cacerts <Connector Build path>/config/
```

This is needed to push KPIs to HEAL over SSL.

2\. Update values of fields from insert statements in the SQL file for the following tables.

-   adapter\_chain\_repository
-   worker\_parameters
-   a1\_logscan\_heal\_instance\_mapper
-   heal\_kpis
-   domain\_to\_heal\_kpi\_mappings

The following tables are part of the data adapter MySQL database.

a. The a1\_logscan\_heal\_instance\_mapper table:

| **DB Column** | **Description** |
| --- | --- |
| logscan\_instance\_name | Refer to the host column of the host\_service\_mapper table. |
| heal\_agent\_uid | The agent ID is mapped to the HANA instance in the HEAL server. |
| heal\_instance\_name | Name of the HANA instance in the HEAL server. |

b. adapter\_chain\_repository table:

<div class="heal-table-scroll"><table style="width: 100%; border-collapse: collapse; table-layout: fixed; overflow-wrap: break-word; border-style: solid; height: 825px" border="1px solid rgb(221, 221, 221)" cellpadding="8px"><tbody><tr style="height: 46px"><th style="border: 1px solid #000000; padding: 8px; width: 19.923%; text-align: center; height: 46px"><span><strong>DB Column</strong></span></th><th style="border: 1px solid #000000; padding: 8px; width: 79.9808%; text-align: center; height: 46px"><span><strong>Description</strong></span></th></tr><tr style="height: 46px"><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 19.923%; height: 46px">ID</td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 79.9808%; height: 46px">Unique identifier of a row in the table.</td></tr><tr style="height: 46px"><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 19.923%; height: 46px">name</td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 79.9808%; height: 46px">Name of the SAP HANA repository. Do not modify.</td></tr><tr style="height: 46px"><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 19.923%; height: 46px">class_path</td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 79.9808%; height: 46px">Class name of the SAP HANA repository. Do not modify.</td></tr><tr style="height: 46px"><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 19.923%; height: 46px">user_name</td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 79.9808%; height: 46px">User name to connect to the SQL server.</td></tr><tr style="height: 46px"><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 19.923%; height: 46px">password</td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 79.9808%; height: 46px">Password to connect to the SQL server.</td></tr><tr style="height: 76px"><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 19.923%; height: 76px">auto_reconnect</td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 79.9808%; height: 76px">It can be true or false. The default value is true. Do not modify. If the value of this attribute is true, the Java module connects to the SQL server.</td></tr><tr style="height: 76px"><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 19.923%; height: 76px">cpool_min_size</td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 79.9808%; height: 76px">The minimum number of retries. This indicates the minimum number of times the Java module tries to connect to the SQL server till the connection succeeds.</td></tr><tr style="height: 76px"><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 19.923%; height: 76px">cpool_max_size</td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 79.9808%; height: 76px">The maximum number of retries. This indicates the maximum number of times the Java module tries to connect to the SQL server till the connection succeeds.</td></tr><tr style="height: 321px"><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 19.923%; height: 321px">connection_url</td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 79.9808%; height: 321px">The Java module connects to the SQL server through a JDBC connection. Specify the URL as follows:<pre>jdbc:mysql://&lt;mysql server ip&gt;:&lt;mysql server port&gt;/&lt;SAPHANA DB name&gt;</pre><p><strong>For example:</strong></p><pre>jdbc:mysql://127.0.0.1:3306/dataadapter_saphana</pre></td></tr></tbody></table></div>

c. domain\_to\_heal\_kpi\_mappings table:

| **DB Column** | **Description** |
| --- | --- |
| ID | Unique identifier of a row in the table. |
| domain | Indicates the domain of HANA KPI. |
| heal\_kpi\_id | Contains the value from the kpi\_id column of the heal\_kpis table. Refer to the heal\_kpis table. |
| src\_kpi\_id | Contains the value from the kpi\_id column of the hana\_kpis table. Refer to the ID of the hana\_kpis table. |

d. hana\_kpi table:

| **DB Column** | **Description** |
| --- | --- |
| ID | Unique identifier of the row. |
| kpi\_name | Name of the KPI. Do not modify. |
| kpi\_identifier | Identifier of the KPI. Do not modify. |
| kpi\_query\_id | Refer to the **query\_id** of the **sql\_file\_path\_mapper** table. |
| is\_group | 0 or 1. 0 — Specify 0 if the KPIs are non-group KPIs.<br>1 — Specify 1 if the KPIs are group KPIs. |

e. heal\_kpis table:

| **DB Column** | **Description** |
| --- | --- |
| ID | Unique identifier of a row in the table. |
| kpi\_id | HEAL KPI IDs. |
| kpi\_name | HEAL KPI names. Refer to mst\_kpi\_details to get the HANA KPI name. |
| kpi\_identifier | HEAL KPI identifier. Refer to SAP HANA OOB KPI Identifier to get the kpi\_identifier. |
| is\_group | By default, the value is 0. |
| group\_name | By default, the value is empty. |

3\. **Adapter chain configuration:** These parameters are set in the **worker\_parameters** table for the **SapHanaExtractor** worker.

| **Parameter** | **Key Example** | **Value Description** |
| --- | --- | --- |
| hana\_repository | SapHanaKpiMaster | Named repository bean for the MySQL adapter DB. |
| sql\_file\_path | /opt/heal/ext-system-adapter/sql\_file/ | Directory containing all HANA SQL files (must end with /). |
| connection\_statistics | HANA\_Connections\_Statistics.sql | SQL file used during initialization to discover service ports. |
| url | jdbc:sap://%s/?databaseName=%s&amp;encrypt=true&amp;validateCertificate=false | HANA JDBC URL template (%s = endpoint, %s = db instance). |
| user | HEALTECH | HANA DB username. |
| password | &lt;base64-password&gt;== | HANA DB password (Base64-encoded). |
| hana\_endpoint | 192.0.2.109:30015 | HANA host:port. |
| db\_instance | HD4 | HANA database/tenant name. |
| query\_date\_format | MMM dd, yyyy, HH:mm:ss.SSS a | Date format injected into time-filtered queries. |
| hana\_time\_zone | PST | Timezone applied to query timestamps. |

**Password Encoding:** Passwords must be base64 encoded.

```
<password>  →  <base64-password>==
```

4. **SQL Files Reference:** All SQL query files must be placed in the directory configured as **sql\_file\_path**.

The following files must be present:

| **File** | **Used During** | **HANA System View** |
| --- | --- | --- |
| HANA\_Connections\_Statistics.sql | Initialization only (port discovery) | M\_CONNECTION\_STATISTICS, M\_SERVICES |
| HANA\_IndexSrv\_Worload\_Count.sql | Every extract cycle | M\_LOAD\_HISTORY\_SERVICE |
| HANA\_IndexSrv\_Worload\_DataProc.sql | Every extract cycle | M\_LOAD\_HISTORY\_SERVICE |
| HANA\_IndexSrv\_Worload\_RespTime.sql | Every extract cycle | M\_LOAD\_HISTORY\_SERVICE |
| HANA\_XSEngine\_Worload\_Count.sql | Every extract cycle | M\_LOAD\_HISTORY\_SERVICE |
| HANA\_XSEngine\_Worload\_DataProc.sql | Every extract cycle | M\_LOAD\_HISTORY\_SERVICE |
| HANA\_XSEngine\_Worload\_RespTime.sql | Every extract cycle | M\_LOAD\_HISTORY\_SERVICE |
| NSE\_Buffer.sql | Every extract cycle | SYS.M\_BUFFER\_CACHE\_STATISTICS |
| HANA\_Data\_Schemas.sql | Every extract cycle | M\_TABLE\_PERSISTENCE\_STATISTICS, M\_CS\_TABLES, M\_RS\_TABLES, M\_RS\_INDEXES |

SQL Query Filter Pattern (workload queries):

```
`WHERE TIME LIKE '?%' AND PORT LIKE '%s'`
`?` is replaced with the `from` timestamp at runtime
`s` is replaced with the last two digits of the service port (e.g., port `30003` → `03`)
```

**For example:**

```
30003 → 03
```

## SAP HANA OOB KPI Identifier {#sap-hana-oob-kpi-identifier}

These are the HANA KPIs added as OOB in HEAL.

Get the KPI ID and name for these KPI identifiers and specify them in the heal\_kpis table of the HANA DB.

### IndexServer Workload Count (query\_id = 1) – \`M\_LOAD\_HISTORY\_SERVICE\` {#indexserver-workload-count-query-id-1-m-load-history-service}

| **KPI Identifier** | **Description** |
| --- | --- |
| INDEXSERVER\_CONNECTION\_COUNT | Total active connections |
| INDEXSERVER\_TRANSACTION\_COUNT | Active transactions |
| INDEXSERVER\_BLOCKED\_TRANSACTION\_COUNT | Blocked transactions |
| INDEXSERVER\_STATEMENT\_COUNT | Statements executed |
| INDEXSERVER\_MVCC\_VERSION\_COUNT | MVCC version count |
| INDEXSERVER\_PENDING\_SESSION\_COUNT | Pending sessions |
| INDEXSERVER\_RECORD\_LOCK\_COUNT | Record lock count |
| INDEXSERVER\_CS\_READ\_COUNT | Column store read count |
| INDEXSERVER\_CS\_WRITE\_COUNT | Column store write count |
| INDEXSERVER\_CS\_MERGE\_COUNT | Column store merge count |
| INDEXSERVER\_CS\_UNLOAD\_COUNT | Column store unload count |
| INDEXSERVER\_ACTIVE\_THREAD\_COUNT | Active threads |
| INDEXSERVER\_WAITING\_THREAD\_COUNT | Waiting threads |
| INDEXSERVER\_TOTAL\_THREAD\_COUNT | Total threads |
| INDEXSERVER\_ACTIVE\_SQL\_EXECUTOR\_COUNT | Active SQL executors |
| INDEXSERVER\_WAITING\_SQL\_EXECUTOR\_COUNT | Waiting for SQL executors |
| INDEXSERVER\_TOTAL\_SQL\_EXECUTOR\_COUNT | Total SQL executors |
| INDEXSERVER\_MUTEX\_COLLISION\_COUNT | Mutex collision count |
| INDEXSERVER\_READ\_WRITE\_LOCK\_COLLISION\_COUNT | Read/write lock collision count |
| INDEXSERVER\_ADMISSION\_CONTROL\_ADMIT\_COUNT | Admission control admit count |
| INDEXSERVER\_ADMISSION\_CONTROL\_REJECT\_COUNT | Admission control reject count |
| INDEXSERVER\_ADMISSION\_CONTROL\_QUEUE\_SIZE | Admission control queue size |
| INDEXSERVER\_INTERNAL\_CONNECTION\_COUNT | Internal connections |
| INDEXSERVER\_EXTERNAL\_CONNECTION\_COUNT | External connections |
| INDEXSERVER\_IDLE\_CONNECTION\_COUNT | Idle connections |
| INDEXSERVER\_INTERNAL\_TRANSACTION\_COUNT | Internal transactions |
| INDEXSERVER\_EXTERNAL\_TRANSACTION\_COUNT | External transactions |
| INDEXSERVER\_USER\_TRANSACTION\_COUNT | User-initiated transactions |

### IndexServer Workload Data Processing (query\_id = 3) – \`M\_LOAD\_HISTORY\_SERVICE\` {#indexserver-workload-data-processing-query-id-3-m-load-history-service}

| **KPI Identifier** | **Description** |
| --- | --- |
| INDEXSERVER\_DATA\_WRITE\_SIZE | Data written (MB) |
| INDEXSERVER\_LOG\_WRITE\_SIZE | Log written (MB) |
| INDEXSERVER\_DATA\_READ\_SIZE | Data read (MB) |
| INDEXSERVER\_LOG\_READ\_SIZE | Log read (MB) |
| INDEXSERVER\_DATA\_BACKUP\_WRITE\_SIZE | Backup data written (MB) |
| INDEXSERVER\_LOG\_BACKUP\_WRITE\_SIZE | Backup log written (MB) |

### IndexServer Workload Response Time (query\_id = 4) – \`M\_LOAD\_HISTORY\_SERVICE\` {#indexserver-workload-response-time-query-id-4-m-load-history-service}

| **KPI Identifier** | **Description** |
| --- | --- |
| INDEXSERVER\_DATA\_WRITE\_TIME | Data write time (avg) |
| INDEXSERVER\_LOG\_WRITE\_TIME | Log write time (avg) |
| INDEXSERVER\_DATA\_READ\_TIME | Data read time (avg) |
| INDEXSERVER\_LOG\_READ\_TIME | Log read time (avg) |
| INDEXSERVER\_DATA\_BACKUP\_WRITE\_TIME | Backup data write time |
| INDEXSERVER\_LOG\_BACKUP\_WRITE\_TIME | Backup log write time |
| INDEXSERVER\_ADMISSION\_CONTROL\_WAIT\_TIME | Admission control wait time |

### XSEngine Workload Count (query\_id = 5) – \`M\_LOAD\_HISTORY\_SERVICE\` {#xsengine-workload-count-query-id-5-m-load-history-service}

Same 28 metrics as IndexServer Workload Count, but prefixed with \`XSENGINE\_\`.

### XSEngine Workload Data Processing (query\_id = 6) – \`M\_LOAD\_HISTORY\_SERVICE\` {#xsengine-workload-data-processing-query-id-6-m-load-history-service}

Same 6 metrics as IndexServer Data Processing, but prefixed with \`XSENGINE\_\`.

### XSEngine Workload Response Time (query\_id = 7) – \`M\_LOAD\_HISTORY\_SERVICE\` {#xsengine-workload-response-time-query-id-7-m-load-history-service}

The same 7 metrics as IndexServer Response Time, but prefixed with \`XSENGINE\_\`.

### NSE Buffer (query\_id = 8) – Group KPI –\`SYS.M\_BUFFER\_CACHE\_STATISTICS\` {#nse-buffer-query-id-8-group-kpi-sys-m-buffer-cache-statistics}

| **KPI Identifier** | **Sub-key** | **Description** |
| --- | --- | --- |
| Current\_Size\_in\_GB | VOLUME\_ID-&lt;id&gt; | Current NSE buffer size per volume (GB). |
| Max\_Buffer\_Size\_in\_GB | VOLUME\_ID-&lt;id&gt; | Maximum NSE buffer size per volume (GB). |

### Data Schema (query\_id = 9) – Group KPI – \`M\_TABLE\_PERSISTENCE\_STATISTICS\` etc. {#data-schema-query-id-9-group-kpi-m-table-persistence-statistics-etc}

| **KPI Identifier** | **Sub-key** | **Description** |
| --- | --- | --- |
| SIZE\_GB | &lt;schema\_name&gt;-TOTAL | Total disk size per schema (GB) per top table. |
| TOTAL\_SIZE\_GB | TOTAL\_SIZE\_GB-&lt;table\_name&gt; | Total size of each large table across all schemas (GB). |

## Creating Custom KPIs {#creating-custom-kpis}

To monitor custom metrics (if any), create the metrics and category via the CC UI. Refer to the Control Center Guide.

Map dummy producer to the newly created custom KPIs.

a. host\_service\_mapper table (No need to update). The values will be auto-populated after the adapter is started.

| **DB Column** | **Description** |
| --- | --- |
| port | Port of the service (IndexServer and XsEngine). |
| host | The hostname of the server on which the HANA server is installed. |
| service\_name | Service name (IndexServer and XsEngine). |

b. sql\_file\_path\_mapper table:

| **DB Column** | **Description** |
| --- | --- |
| query\_id | Unique identifier of the row. |
| File\_name | Name of the query file. |
| File\_path | Path of the query file. |
| Chain\_id | Chain ID in which the data needs to be extracted for the query (minutes). |
| Service\_name | The service name of the query to be executed. |
| query\_status | 1 or 0. 1 — If the query is to be executed.<br>0 — Disable if you do not want to execute the query. |

c. Update the below query on the **worker\_parameters**:

```
UPDATE `dataadapter_saphana`.`worker_parameters` SET `value` = '<JDBC URL to connect to HANA DB>' WHERE (`id` = '5');
UPDATE `dataadapter_saphana`.`worker_parameters` SET `value` = '<Username to connect to HANA DB>' WHERE (`id` = '6');
UPDATE `dataadapter_saphana`.`worker_parameters` SET `value` = '<Password to connect to HANA DB>' WHERE (`id` = '7');
```

> **Note**:
> 
> The password should be in an encrypted format. Use Base64 encoding to encrypt the password.

```
UPDATE `dataadapter_saphana`.`worker_parameters` SET `value` = '<IP of the HANA DB>:<Port>' WHERE (`id` = '8');
UPDATE `dataadapter_saphana`.`worker_parameters` SET `value` = '<HANA DB instance>' WHERE (`id` = '9');
UPDATE `dataadapter_saphana`.`worker_parameters` SET `value` = '<HAProxy host name>' WHERE (`id` = '16');
UPDATE `dataadapter_saphana`.`worker_parameters` SET `value` = '<HAProxy port>' WHERE (`id` = '17');
```

> **Note**:
> 
> If the adapter is not sending data through the specified HAproxy host and port, follow the below steps:
> 
> 1.  Create the dummy hostname in vi /etc/hosts as “appnomic” in the server where the data-receiver service is running.
> 2.  Specify the data-receiver port as grpc- (11202 – Cross verify in the data receiver nomad file).
> 3.  Create the certificate in the Data receiver server using these host addresses and ports (refer the Import HEAL certificate to the Keystore).
