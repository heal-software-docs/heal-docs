---
title: "Adapter Chain Repository"
description: "Adapter Chain Repository in SAP Connector Prerequisites."
reading_time: 5
updated: "Aug 26, 2026"
updated_iso: "2026-08-26T11:10:03.554Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "1a3ba164-5d2e-42a1-a534-d446bc5f350f"
---

## Adapter Chain Repository {#adapter-chain-repository}

This ensures secure TLS communication for the JDBC MySQL connection.

```
UPDATE adapter_chain_repository SET connection_url = 'jdbc:mysql://<ip>:<port>/dataadapter_sap?verifyServerCertificate=false&useSSL=true&requireSSL=true&enabledTLSProtocols=TLSv1.2,TLSv1.3&useServerPrepStmts=true&cacheServerConfiguration=true' where name in ('SapReposetory', 'NameValueRepository', 'LogAnalyzerKPIMaster');
UPDATE adapter_chain_repository SET connection_url = 'jdbc:mysql://<ip>:<port>/appsone?verifyServerCertificate=false&useSSL=true&requireSSL=true&enabledTLSProtocols=TLSv1.2,TLSv1.3&useServerPrepStmts=true&cacheServerConfiguration=true' where name in ('AppsoneRepository');
UPDATE adapter_chain_repository SET user_name = 'dbadmin' where name in ('SapReposetory', 'NameValueRepository', 'LogAnalyzerKPIMaster', 'AppsoneRepository');
UPDATE adapter_chain_repository SET password = '<password>' where name in ('SapReposetory', 'NameValueRepository', 'LogAnalyzerKPIMaster', 'AppsoneRepository');
```

## SAP-Specific Tables {#sap-specific-tables}

### sap\_connection {#sap-connection}

Stores JCo destination properties that the adapter uses to build the **.jcoDestination** file at runtime.

```
CREATE TABLE `sap_connection` (
       id           INT                      NOT NULL AUTO_INCREMENT PRIMARY KEY,
       file_name    VARCHAR(256) NOT NULL,   -- groups properties into one destination file
       name         VARCHAR(256) NOT NULL,   -- JCo property key (e.g., jco.client.user)
       value        VARCHAR(256) NOT NULL    -- JCo property value
);
```

**For example: Complete set for ECC,**

```
INSERT INTO sap_connection VALUES
(1,  'ABAP_WITH_POOL_ECC', 'jco.client.group',               'HEAL_APP10'),
(2,  'ABAP_WITH_POOL_ECC', 'jco.client.r3name',              'DE1'),
(3,  'ABAP_WITH_POOL_ECC', 'jco.client.sysnr',               '10'),
(4,  'ABAP_WITH_POOL_ECC', 'jco.client.mshost',              'sapsrv-01.example.local'),
(5,  'ABAP_WITH_POOL_ECC', 'jco.client.msserv',              '3611'),
(6,  'ABAP_WITH_POOL_ECC', 'jco.client.client',              '800'),
(7,  'ABAP_WITH_POOL_ECC', 'jco.client.user',                'BASIS'),
(8,  'ABAP_WITH_POOL_ECC', 'jco.client.passwd',              'BASE64_ENCODED_PASSWORD'),
(9,  'ABAP_WITH_POOL_ECC', 'jco.client.lang',                'en'),
(10, 'ABAP_WITH_POOL_ECC', 'jco.destination.pool_capacity',  '3'),
(11, 'ABAP_WITH_POOL_ECC', 'jco.destination.peak_limit',     '10');
```

### sap\_instance {#sap-instance}

Defines SAP instances to monitor and their HEAL service names.

```
CREATE TABLE `sap_instance` (
  id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(256) NOT NULL, -- internal instance identifier
  heal_name VARCHAR(256) NOT NULL, -- name as used in Heal (must match a1_logscan_heal_instance_mapper)
  file_name VARCHAR(256) NOT NULL -- must match sap_connection.file_name group
);
```

**For example:**

```
INSERT INTO sap_instance VALUES (1, 'sapsrv-01', 'SAP_Node1', 'ABAP_WITH_POOL_ECC');
```

> **Note**: **sap\_instance.file\_name** must exactly match the **sap\_connection.file\_name** group, otherwise the extractor cannot build the correct destination file for that instance.

### functional\_module {#functional-module}

Lists SAP RFC function modules to call.

```
CREATE TABLE `functional_module` (
  id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(256) NOT NULL, -- RFC function module name
  table_name VARCHAR(256) NOT NULL, -- returned table/structure to read
  sub_tables VARCHAR(256) DEFAULT 'none', -- nested table IDs (e.g., '1-2')
  is_child BOOLEAN NOT NULL
);
```

***Full production function module list:***

| **ID** | **Name** | **Table** | **Sub-tables** | **Description** |
| --- | --- | --- | --- | --- |
| 1 | SWNC\_GET\_WORKLOAD\_SNAPSHOT | USERTCODE | none | Dialog/batch workload counts |
| 2 | SWNC\_GET\_WORKLOAD\_SNAPSHOT | MEMORY | none | Memory workload metrics |
| 3 | SWNC\_GET\_STATRECS\_FRAME | ALL\_STATRECS | 1-2 | Transaction statistical records |
| 4 | CNV\_MBT\_READ\_ST22\_DUMPS | ET\_DUMPINFO | none | ABAP dump count |
| 5 | /SDF/GPC\_GET\_TRFC\_ERRORS | ET\_ARFCSTATE | none | tRFC error count |
| 6 | /SDF/EWA\_GET\_UPDATE\_ERRORS | I\_VBHDR\_REPORT\_HIST | none | Update error count |
| 7 | TRFC\_QOUT\_GET\_ERROR\_QUEUES | QSTATE | none | qRFC outbound error queues |
| 8 | TRFC\_QIN\_GET\_ERROR\_QUEUES | QSTATE | none | qRFC inbound error queues |
| 9 | TRFC\_QOUT\_GET\_CURRENT\_QUEUES | QVIEW | none | qRFC outbound current queues |
| 10 | TRFC\_QIN\_GET\_CURRENT\_QUEUES | QVIEW | none | qRFC inbound current queues |
| 11 | ENQUEUE\_READ | ENQ | none | Lock entry count |
| 12 | RFC\_READ\_TABLE | DATA | none | Background job count (reads TBTCO) |

### sub\_tables {#sub-tables}

Defines the nested table/structure names for **ALL\_STATRECS** handling.

```
INSERT INTO sub_tables VALUES
(1, 'STATRECS', 'Table'),
(2, 'MAINREC', 'Structure'),
(3, 'BATCHSTEP','table');
```

For **SWNC\_GET\_STATRECS\_FRAME**, the **functional\_module.sub\_tables** value of **1-2** means the following:

-   Priority 0 → STATRECS (table)
-   Priority 1 → MAINREC (structure)

**BATCHSTEP** and **HTTPSRECS** are read directly by transaction code and are not part of the **sub\_tables** string.

### sap\_instance\_functional\_module\_mapping {#sap-instance-functional-module-mapping}

Decides which function modules run on which instance.

```
INSERT INTO sap_instance_functional_module_mapping VALUES
(1, 1, 1), -- Instance 1 runs FM 1 (SWNC_GET_WORKLOAD_SNAPSHOT/USERTCODE)
(2, 1, 2), -- Instance 1 runs FM 2 (SWNC_GET_WORKLOAD_SNAPSHOT/MEMORY)
(3, 1, 3), -- Instance 1 runs FM 3 (SWNC_GET_STATRECS_FRAME)
(4, 1, 4), -- ABAP dump count
(5, 1, 5), -- TRFC error count
(6, 1, 6), -- Update error count
(7, 1, 7), -- qRFC out error
(8, 1, 8), -- qRFC in error
(9, 1, 9), -- qRFC out current
(10, 1, 10), -- qRFC in current
(11, 1, 11), -- Lock entries
(12, 1, 12); -- Job count
```

### input\_parameter {#input-parameter}

Defines function module import parameters. The extractor builds parameter strings based on recognized name patterns.

Recognized parameter name patterns and their handling:

| **Pattern match** | **Action** |
| --- | --- |
| START | Fill with formatted time |
| END | Fill with formatted time |
| IV\_FROM\_DATE, IV\_FROM\_TIME | Fill with formatted from-date/time |
| IV\_TO\_DATE, IV\_TO\_TIME | Fill with formatted date/time |
| SERVER / SELECT\_SERVER | Fill in the SAP server name |
| CLIENT | Fill from **jco.client.client** value |
| QUERY\_TABLE | Use the literal format value (e.g., TBTCO) |
| DEST | Use literal \* |
| BEDATUM | Fill with formatted date |
| Others (QNAME, NOLUWCNT, etc.) | Use literal format value (often ‘ ‘ or ‘X’) |

***Full input parameter list:***

| **ID** | **Name** | **Format** | **Used By** |
| --- | --- | --- | --- |
| 1 | READ\_START\_DATE | yyyyMMdd | FM 1, 2, 3 |
| 2 | READ\_START\_TIME | HHmmss | FM 1, 2, 3 |
| 3 | READ\_END\_DATE | yyyyMMdd | FM 1, 2, 3 |
| 4 | READ\_END\_TIME | HHmmss | FM 1, 2, 3 |
| 5 | SELECT\_SERVER | server\_name | FM 1, 2 |
| 6 | IV\_FROM\_DATE | yyyyMMdd | FM 4 (ABAP dumps) |
| 7 | IV\_FROM\_TIME | HHmmss | FM 4 |
| 8 | IV\_TO\_DATE | yyyyMMdd | FM 4 |
| 9 | IV\_TO\_TIME | HHmmss | FM 4 |
| 10 | IV\_TIMESTAMP\_FROM | HHmmss | FM 5 (tRFC errors) |
| 11 | IV\_TIMESTAMP\_TO | HHmmss | FM 5 |
| 12 | BEDATUM | yyyyMMdd | FM 6 (update errors) |
| 13 | DEST | \* | FM 7, 9 |
| 14 | CLIENT | jco.client.client | FM 7, 8, 9, 10, 11 |
| 15 | WITH\_QSTATE | ‘ ‘ | FM 7, 8 |
| 16 | QNAME | (queue name) | FM 9, 10 |
| 17 | NOLUWCNT | ‘ ‘ | FM 9, 10 |
| 18 | NOSEND | ‘X’ | FM 9 |
| 19 | DIST\_GET\_QUEUE | ‘ ‘ | FM 9 |
| 20 | QDTABNAME | ‘ ‘ | FM 9 |
| 21 | GCLIENT | jco.client.client | FM 11 (lock entries) |
| 22 | GUNAME | \* | FM 11 |
| 23 | QUERY\_TABLE | TBTCO | FM 12 (job count) |

### sap\_field {#sap-field}

Defines SAP response fields and whether each is used for KPI extraction, transaction extraction, or both.

***Key fields (55 total – abbreviated):***

| **ID** | **Name** | **KPI** | **Transaction** | **Description** |
| --- | --- | --- | --- | --- |
| 1 | TCODE | 0 | 1 | Transaction code |
| 2 | RESPTI | 1 | 1 | Response time |
| 3 | CPUTI | 1 | 0 | CPU time |
| 4 | QUEUETI | 1 | 0 | Queue wait time |
| 5 | PROCTI | 1 | 0 | Processing time |
| 6 | ROLLWAITTI | 1 | 0 | Roll-in wait time |
| 33 | TASKTYPE | 1 | 0 | Task type (dialog/batch/HTTP/RFC) |
| 39 | LOCKTI | 1 | 0 | Lock time |
| 41 | ABAP\_DUMP\_ROW\_COUNT | 1 | 0 | ABAP dump count |
| 42 | TRFC\_ERROR\_ROW\_COUNT | 1 | 0 | tRFC error count |
| 43 | UPDATE\_ERROR\_ROW\_COUNT | 1 | 0 | Update error count |
| 44 | QRFC\_OUT\_ROW\_COUNT | 1 | 0 | qRFC outbound error count |
| 45 | QRFC\_IN\_ROW\_COUNT | 1 | 0 | qRFC inbound error count |
| 46 | QRFC\_OUT\_CURRENT\_ROW\_COUNT | 1 | 0 | qRFC outbound current count |
| 47 | QRFC\_IN\_CURRENT\_ROW\_COUNT | 1 | 0 | qRFC inbound current count |
| 48 | LOCK\_ENTRY\_ROW\_COUNT | 1 | 0 | Lock entry count |
| 51 | BJ\_SUCCESS\_JOB\_COUNT | 1 | 0 | Background job success count |
| 52 | BJ\_FAILURE\_JOB\_COUNT | 1 | 0 | Background job failure count |
| 53 | TRANSID | 0 | 1 | Transaction ID (groups related steps) |
| 54 | LOCKTI | 0 | 1 | Lock time (for transaction response) |
| 55 | TASKTYPE | 0 | 1 | Task type (for audit step name) |

### sap\_kpis {#sap-kpis}

Final KPI names and aggregation methods sent to Heal.

```
CREATE TABLE `sap_kpis` (
    id              INT          NOT NULL AUTO_INCREMENT PRIMARY KEY,
    kpi_string      VARCHAR(256) NOT NULL,  -- must exactly match the final extractor output key
    kpi_aggregator  VARCHAR(256) NOT NULL,  -- 'avg' or 'count'
    kpi_type        VARCHAR(256) NOT NULL   -- 'Core'
);
```
