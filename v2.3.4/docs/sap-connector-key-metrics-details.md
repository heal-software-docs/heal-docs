---
title: "Key Metrics Details"
description: "How the KPIExtractor calls SAP function modules to extract KPIs."
reading_time: 5
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:23.427Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "bcce532a-7929-4afa-b7dd-87688cd440d5"
---

## How KPI Extraction Works (KPIExtractor) {#how-kpi-extraction-works-kpiextractor}

The KPIExtractor loops through every SAP instance, then through every function module mapped to that instance.

For each FM, it:

1.  Builds import parameters from input\_parameter.
2.  Builds option parameters from option\_parameter.
3.  Builds an input field list from input\_fields.
4.  Executes the FM using **SapServerConnection.execTableFunction(…)**.
5.  Choose one of the extraction cases below.

### Case A: Row-Count KPI {#case-a-row-count-kpi}

Used when the mapped FM field list contains exactly one field whose name contains ROW\_COUNT.

1\. Call the FM.

2\. Read the returned table.

3\. Use table.getNumRows().

4\. Find the matching row in sap\_kpis

5\. Emit a single KPI.

**For example:**

a. CNV\_MBT\_READ\_ST22\_DUMPS returns 5 rows

b. ABAP\_DUMP\_ROW\_COUNT = 5.0

### Case B: Job-Count KPI {#case-b-job-count-kpi}

Used when the first mapped field contains JOB\_COUNT (typically RFC\_READ\_TABLE against TBTCO).

1\. Call **RFC\_READ\_TABLE.**

2\. Convert the returned table to a string.

3\. Count |F as a success.

4\. Count |A as a failure.

5\. Populate **BJ\_SUCCESS\_JOB\_COUNT** and **BJ\_FAILURE\_JOB\_COUNT**.

### Case C: Workload Table KPI (SWNC\_GET\_WORKLOAD\_SNAPSHOT) {#case-c-workload-table-kpi-swnc-get-workload-snapshot}

Used when the FM name contains WORKLOAD.

1\. Read the requested columns directly from the SAP table (USERTCODE or MEMORY).

2\. Keep only fields marked **kpi = 1.**

3\. Use **TASKTYPE** to rename the KPI keys:

| **TASKTYPE** | **Output key rule** |
| --- | --- |
| 01 | Keep original name (e.g., RESPTI) — Dialog |
| 04 | Prefix with BJ\_ (e.g., BJ\_RESPTI) — Background |

4\. Group values by KPI name and average them.

### Case D: Structured KPI from SWNC\_GET\_STATRECS\_FRAME {#case-d-structured-kpi-from-swnc-get-statrecs-frame}

Used when the **FM** name contains **STATRECS**.

1.  Reduce the top-level **ALL\_STATRECS** table to the current SAP instance using **instanceDataForTable(…)**.
2.  Read fields from the **MAINREC** structure.
3.  Keep only fields marked **kpi = 1**.
4.  Rename KPI keys by task type:

| **TASKTYPE** | **Output key prefix** |
| --- | --- |
| 65 | HTTP\_ |
| 66 | HTTP\_ |
| FE | RFC\_ |

5.  Group values by KPI name and average them.

## How Transaction Extraction Works (TransExtractor) {#how-transaction-extraction-works-transextractor}

TransExtractor only processes function modules whose **table\_name** is **ALL\_STATRECS**.

### Initialization {#initialization}

Loads the **sapTaskType.properties** file, if present:

```
properties
01=Dialog
04=Background
65=HTTP
66=HTTP
FE=RFC
```

If the properties file is missing, extraction continues, but audit step names fall back to raw **TASKTYPE** codes.

### Data Read Path (per instance) {#data-read-path-per-instance}

1.  Call **SWNC\_GET\_STATRECS\_FRAME.**
2.  Isolate the matching instance’s **STATRECS.**
3.  Read **MAINREC**.
4.  Try to read **BATCHSTEP** and store **JOBNAME.**
5.  For task types 65 or 66, try to read **HTTPRESC** and store **PATH.**

### Required Transaction Fields {#required-transaction-fields}

The mapped transaction fields must include the following:

| **Field** | **Why** |
| --- | --- |
| TCODE | Primary transaction name |
| TRANSID | Groups related steps |
| TASKTYPE | Determines audit step name |
| Response field (usually LOCKTI) | Used to compute the total response |

## Audit Grouping Logic {#audit-grouping-logic}

1\. Code groups rows by **TRANSID**, then creates a step list as follows:

-   Dialog:120,
-   RFC:80,
-   HTTP:50

2\. The final transaction key is chosen in the following order:

1.  1.  **TCODE** if present.
    2.  **JOBNAME** if **TCODE** is empty.
    3.  **PATH** if both are empty.

## Final Transaction URL and Payload {#final-transaction-url-and-payload}

For each transaction, the extractor:

1\. Sums all mapped response values for a specific **TRANSID.**

2\. Builds a URL such as the following:  
***/VA01?txn\_id=ABC123&amp;steps=3&amp;stepDetails=Dialog:120,RFC:80,HTTP:50***

3\. Converts to Heal transaction format:

-   -   **method** = POST,
    -   **status\_code** = 200
    -   **uri** = /VA01?txn\_id=…
    -   **response** = 250.0,
    -   **timestamp** = extraction upper-bound time
    -   **instance** = ECC\_Instance\_1

## KPI Reference {#kpi-reference}

The actual production seed (**sap-adapter-insert.sql**) defines **98 KPIs**.

The full list is below.

### Dialog KPIs (from SWNC\_GET\_WORKLOAD\_SNAPSHOT USERTCODE/MEMORY, TASKTYPE=01) {#dialog-kpis-from-swnc-get-workload-snapshot-usertcode-memory-tasktype-01}

| **KPI String** | **Aggregator** | **Description** |
| --- | --- | --- |
| RESPTI | avg | Response time (dialog) |
| CPUTI | avg | CPU time |
| QUEUETI | avg | Queue wait time |
| PROCTI | avg | Processing time |
| ROLLWAITTI | avg | Roll-in wait time |
| READDIRCNT | avg | Direct reads request count |
| READDIRTI | avg | Direct read request time |
| READDIRBUF | avg | Direct read buffer rows |
| READDIRREC | avg | Direct read database rows |
| READSEQCNT | avg | Sequential reads request count |
| READSEQTI | avg | Sequential read request time |
| READSEQREC | avg | Sequential read database rows |
| READSEQBUF | avg | Sequential read buffer rows |
| PHYREADCNT | avg | Physical read count |
| CHNGCNT | avg | Number of changes |
| CHNGTI | avg | DB change request time |
| CHNGREC | avg | Number of DB changed rows |
| PHYCHNGREC | avg | Number of DB change calls |
| DSQLCNT | avg | Application request data |
| QUECNT | avg | Batch-input queue data |
| CPICCNT | avg | CPIC requests data |
| SLI\_CNT | avg | Sources &amp; loads data |
| GUITIME | avg | GUI response time |
| GUICNT | avg | Number of GUI roundtrips |
| GUINETTIME | avg | GUI network response time |
| MEMSUM | avg | Memory usage |
| USEDBYTES | avg | PRIV memory usage |
| PRIVSUM | avg | Extended memory usage |
| MAXBYTES | avg | Memory used in transaction |
| MAXBYTESDI | avg | Memory used in the dialog step |
| PRIVCOUNT | avg | WP PRIV mode count |
| RESTCOUNT | avg | WP restart count |

### Background Job KPIs (TASKTYPE=04, BJ\_ prefix) {#background-job-kpis-tasktype-04-bj-prefix}

Same 32 metrics as dialog, prefixed with BJ\_:

```
`BJ_RESPTI`, `BJ_CPUTI`, `BJ_QUEUETI`, `BJ_PROCTI`, `BJ_ROLLWAITTI`, `BJ_READDIRCNT`, `BJ_READDIRTI`, `BJ_READDIRBUF`, `BJ_READDIRREC`, `BJ_READSEQCNT`, `BJ_READSEQTI`, `BJ_READSEQREC`, `BJ_READSEQBUF`, `BJ_PHYREADCNT`, `BJ_CHNGCNT`, `BJ_CHNGTI`, `BJ_CHNGREC`, `BJ_PHYCHNGREC`, `BJ_DSQLCNT`, `BJ_QUECNT`, `BJ_CPICCNT`, `BJ_SLI_CNT`, `BJ_GUITIME`, `BJ_GUICNT`, `BJ_GUINETTIME`, `BJ_MEMSUM`, `BJ_USEDBYTES`, `BJ_PRIVSUM`, `BJ_MAXBYTES`, `BJ_MAXBYTESDI`, `BJ_PRIVCOUNT`, `BJ_RESTCOUNT`
```

### HTTP KPIs (TASKTYPE=65/66, HTTP\_ prefix) {#http-kpis-tasktype-65-66-http-prefix}

| **KPI String** | **Aggregator** |
| --- | --- |
| HTTP\_QUEUETI | avg |
| HTTP\_PROCTI | avg |
| HTTP\_REPLOADTI | avg |
| HTTP\_GENERATETI | avg |
| HTTP\_ROLLED\_OUT | avg |
| HTTP\_DBREQTIME | avg |
| HTTP\_LOCKTI | avg |
| HTTP\_ROLLINTI | avg |
| HTTP\_CPUTI | avg |
| HTTP\_RESPTI | avg |

### RFC KPIs (TASKTYPE=FE, RFC\_ prefix) {#rfc-kpis-tasktype-fe-rfc-prefix}

| **KPI String** | **Aggregator** |
| --- | --- |
| RFC\_QUEUETI | avg |
| RFC\_PROCTI | avg |
| RFC\_REPLOADTI | avg |
| RFC\_GENERATETI | avg |
| RFC\_ROLLED\_OUT | avg |
| RFC\_DBREQTIME | avg |
| RFC\_LOCKTI | avg |
| RFC\_ROLLINTI | avg |
| RFC\_CPUTI | avg |
| RFC\_RESPTI | avg |

### Error/Count KPIs {#error-count-kpis}

| **KPI String** | **Aggregator** | **Source FM** |
| --- | --- | --- |
| ABAP\_DUMP\_ROW\_COUNT | count | CNV\_MBT\_READ\_ST22\_DUMPS |
| TRFC\_ERROR\_ROW\_COUNT | count | /SDF/GPC\_GET\_TRFC\_ERRORS |
| UPDATE\_ERROR\_ROW\_COUNT | count | /SDF/EWA\_GET\_UPDATE\_ERRORS |
| QRFC\_OUT\_ROW\_COUNT | count | TRFC\_QOUT\_GET\_ERROR\_QUEUES |
| QRFC\_IN\_ROW\_COUNT | count | TRFC\_QIN\_GET\_ERROR\_QUEUES |
| QRFC\_OUT\_CURRENT\_ROW\_COUNT | count | TRFC\_QOUT\_GET\_CURRENT\_QUEUES |
| QRFC\_IN\_CURRENT\_ROW\_COUNT | count | TRFC\_QIN\_GET\_CURRENT\_QUEUES |
| LOCK\_ENTRY\_ROW\_COUNT | count | ENQUEUE\_READ |
| BJ\_SUCCESS\_JOB\_COUNT | count | RFC\_READ\_TABLE against TBTCO |
| BJ\_FAILURE\_JOB\_COUNT | count | RFC\_READ\_TABLE against TBTCO |

## Viewing KPI {#viewing-kpi}

After configuring the SAP connector using the Control Center, you can view the SAP service-related KPIs in the HEAL UI.

To view the KPIs, follow the steps below.

1.  Login to the HEAL UI application by entering the **Username** and **Password** you received in your email.

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_aa36937f2a_07c5d8c09f0b.png)

2.  After successful login, the dashboard below:

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_9e31a194de_244b061f2b1a.png)

3.  Choose the **Account** **ID (1)** from the drop-down, and then click Application pod (2).

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_30804b1c33_c5b224368ca7.png)

4.  The **Application** **summary** page: Click **SAP service** in the SDM screen to view the service details of the SAP service.

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_e568c4a3ae_224d8d180d38.png)

5.  The **Service Details** screen displays the number of instances running on this service, workload KPIs, behaviour KPIs, active signals, and events. You only have access to those services mapped to applications assigned to you.

To view the instance details, click a block with events at the instance level, as shown below.

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_957c348215_25d53f9b9527.png)

6.  The **Instance** **Details** screen displays the metrics related to that KPI category, as shown below.

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_592dc7b349_dcb6a1f763a2.png)
