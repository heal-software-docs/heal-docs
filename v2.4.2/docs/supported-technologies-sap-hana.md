---
title: "SAP HANA"
description: "Monitor SAP HANA 2.1 with HEAL's HANA Connector."
reading_time: 6
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T09:58:13.289Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "c7da4364-2fe3-431b-a2fa-080247437017"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| DB Server | Hana\_DB | All versions |

## Monitoring Strategies for Components {#monitoring-strategies-for-components}

HANA DB is monitored using HEAL's HANA Connector. This connector collects performance metrics and operational data directly from the HANA database. The HANA Connector gathers various metrics, such as memory usage, query execution times, and system resource utilization. HEAL’s Component Agent then pushes these metrics to HEAL’s Ingestion API layer for comprehensive analysis and monitoring.

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| Hana\_DB | Count Of open SQL connections. | INDEXSERVER\_CONNECTION\_COUNT | The number of currently active SQL connections. | Count |
| Hana\_DB | Count Of open SQL transactions. | INDEXSERVER\_TRANSACTION\_COUNT | The number of currently active SQL transactions. | Count |
| Hana\_DB | Count Of blocked SQL transactions. | INDEXSERVER\_BLOCKED\_TRANSACTION\_COUNT | The number of SQL transactions that are currently blocked and waiting for resources. | Count |
| Hana\_DB | Count Of finished SQL statements. | INDEXSERVER\_STATEMENT\_COUNT | The total number of SQL statements that have been executed. | Count |
| Hana\_DB | Count Of active MVCC versions. | INDEXSERVER\_MVCC\_VERSION\_COUNT | The number of active multi-version concurrency control (MVCC) versions in the system. | Count |
| Hana\_DB | Count Of pending requests. | INDEXSERVER\_PENDING\_SESSION\_COUNT | The number of requests that are currently waiting for a response. | Count |
| Hana\_DB | Count Of acquired record locks. | INDEXSERVER\_RECORD\_LOCK\_COUNT | The number of record locks currently held by the system. | Count |
| Hana\_DB | Count Of read requests (SELECT). | INDEXSERVER\_CS\_READ\_COUNT | The total number of read requests (SELECT statements) executed. | Count |
| Hana\_DB | 'Count Of write requests (INSERT, UPDATE, DELETE).' | INDEXSERVER\_CS\_WRITE\_COUNT | The total number of write requests (INSERT UPDATE DELETE statements) executed. | Count |
| Hana\_DB | Count Of merge requests. | INDEXSERVER\_CS\_MERGE\_COUNT | The total number of merge requests executed. | Count |
| Hana\_DB | Count Of column unloads. | INDEXSERVER\_CS\_UNLOAD\_COUNT | The total number of column unloads executed. | Count |
| Hana\_DB | Count Of active threads. | INDEXSERVER\_ACTIVE\_THREAD\_COUNT | The number of currently active threads. | Count |
| Hana\_DB | Count Of waiting threads. | INDEXSERVER\_WAITING\_THREAD\_COUNT | The number of threads currently waiting for resources. | Count |
| Hana\_DB | Total count of threads. | INDEXSERVER\_TOTAL\_THREAD\_COUNT | The number of threads currently active in the system. | Count |
| Hana\_DB | Count Of active SQLExecutors. | INDEXSERVER\_ACTIVE\_SQL\_EXECUTOR\_COUNT | The number of currently active SQLExecutors. | Count |
| Hana\_DB | Count Of waiting SQLExecutors. | INDEXSERVER\_WAITING\_SQL\_EXECUTOR\_COUNT | The number of SQLExecutors currently waiting for resources. | Count |
| Hana\_DB | Total count of SQLExecutors. | INDEXSERVER\_TOTAL\_SQL\_EXECUTOR\_COUNT | The number of SQL executors currently active in the system. | Count |
| Hana\_DB | Count Of collisions on mutexes. | INDEXSERVER\_MUTEX\_COLLISION\_COUNT | The total number of collisions on mutexes. | Count |
| Hana\_DB | Count Of collisions on read/write locks. | INDEXSERVER\_READ\_WRITE\_LOCK\_COLLISION\_COUNT | The total number of collisions on read/write locks. | Count |
| Hana\_DB | Count Of admission requests admitted by admission control. | INDEXSERVER\_ADMISSION\_CONTROL\_ADMIT\_COUNT | The number of requests admitted by admission control. | Count |
| Hana\_DB | Count Of session requests rejected by admission control. | INDEXSERVER\_ADMISSION\_CONTROL\_REJECT\_COUNT | The number of session requests rejected by admission control. | Count |
| Hana\_DB | Count Of open internal SQL connections. | INDEXSERVER\_INTERNAL\_CONNECTION\_COUNT | The number of currently open internal SQL connections. | Count |
| Hana\_DB | Count Of open External SQL connections. | INDEXSERVER\_EXTERNAL\_CONNECTION\_COUNT | The number of currently open external SQL connections. | Count |
| Hana\_DB | Count Of open IDLE SQL connections. | INDEXSERVER\_IDLE\_CONNECTION\_COUNT | The number of currently open IDLE SQL connections. | Count |
| Hana\_DB | Count Of internal transactions. | INDEXSERVER\_INTERNAL\_TRANSACTION\_COUNT | The number of currently active internal transactions. | Count |
| Hana\_DB | Count Of external transactions. | INDEXSERVER\_EXTERNAL\_TRANSACTION\_COUNT | The number of currently active external transactions. | Count |
| Hana\_DB | Count Of User Transaction | INDEXSERVER\_USER\_TRANSACTION\_COUNT | The number of user transactions that are currently active. | Count |
| Hana\_DB | Count Of open SQL connections | XSENGINE\_CONNECTION\_COUNT | The number of currently active SQL connections. | Count |
| Hana\_DB | Count Of open SQL transactions | XSENGINE\_TRANSACTION\_COUNT | The number of currently active SQL transactions. | Count |
| Hana\_DB | Count Of blocked SQL transactions | XSENGINE\_BLOCKED\_TRANSACTION\_COUNT | The number of SQL transactions that are currently blocked and waiting for resources. | Count |
| Hana\_DB | Count Of finished SQL statements | XSENGINE\_STATEMENT\_COUNT | The total number of SQL statements that have been executed. | Count |
| Hana\_DB | Count Of active MVCC versions | XSENGINE\_MVCC\_VERSION\_COUNT | The number of active multi-version concurrency control (MVCC) versions in the system. | Count |
| Hana\_DB | Count Of pending requests | XSENGINE\_PENDING\_SESSION\_COUNT | The number of requests that are currently waiting for a response. | Count |
| Hana\_DB | Count Of acquired record locks | XSENGINE\_RECORD\_LOCK\_COUNT | The number of record locks currently held by the system. | Count |
| Hana\_DB | Count Of read requests (SELECT) | XSENGINE\_CS\_READ\_COUNT | The total number of read requests (SELECT statements) executed. | Count |
| Hana\_DB | ''Count Of write requests (INSERT, UPDATE, DELETE)'' | XSENGINE\_CS\_WRITE\_COUNT | 'The total count of write requests for inserting, updating, and deleting data in the application.' | Count |
| Hana\_DB | Count Of merge requests | XSENGINE\_CS\_MERGE\_COUNT | The total number of merge requests executed. | Count |
| Hana\_DB | Count Of column unloads | XSENGINE\_CS\_UNLOAD\_COUNT | The total number of column unloads executed. | Count |
| Hana\_DB | Count Of active threads | XSENGINE\_ACTIVE\_THREAD\_COUNT | The number of currently active threads. | Count |
| Hana\_DB | Count Of waiting threads | XSENGINE\_WAITING\_THREAD\_COUNT | The number of threads currently waiting for resources. | Count |
| Hana\_DB | Total count of threads | XSENGINE\_TOTAL\_THREAD\_COUNT | The number of threads currently active in the system. | Count |
| Hana\_DB | Count Of active SQLExecutors | XSENGINE\_ACTIVE\_SQL\_EXECUTOR\_COUNT | The number of currently active SQLExecutors. | Count |
| Hana\_DB | Count Of waiting SQLExecutors | XSENGINE\_WAITING\_SQL\_EXECUTOR\_COUNT | The number of SQLExecutors currently waiting for resources. | Count |
| Hana\_DB | Total count of SQLExecutors | XSENGINE\_TOTAL\_SQL\_EXECUTOR\_COUNT | The total number of collisions on mutexes. | Count |
| Hana\_DB | Count Of collisions on mutexes | XSENGINE\_MUTEX\_COLLISION\_COUNT | The total number of collisions on mutexes. | Count |
| Hana\_DB | Count Of collisions on read write locks | XSENGINE\_READ\_WRITE\_LOCK\_COLLISION\_COUNT | The total number of collisions on read/write locks. | Count |
| Hana\_DB | Count Of admission requests admitted by admission control | XSENGINE\_ADMISSION\_CONTROL\_ADMIT\_COUNT | The number of requests admitted by admission control. | Count |
| Hana\_DB | Count Of session requests rejected by admission control | XSENGINE\_ADMISSION\_CONTROL\_REJECT\_COUNT | The number of session requests rejected by admission control. | Count |
| Hana\_DB | Count Of open internal SQL connections | XSENGINE\_INTERNAL\_CONNECTION\_COUNT | The number of currently open internal SQL connections. | Count |
| Hana\_DB | Count Of open External SQL connections | XSENGINE\_EXTERNAL\_CONNECTION\_COUNT | The number of currently open external SQL connections. | Count |
| Hana\_DB | Count Of open IDLE SQL connections | XSENGINE\_IDLE\_CONNECTION\_COUNT | The number of currently open IDLE SQL connections. | Count |
| Hana\_DB | Count Of internal transactions | XSENGINE\_INTERNAL\_TRANSACTION\_COUNT | The number of currently active internal transactions. | Count |
| Hana\_DB | Count Of external transactions | XSENGINE\_EXTERNAL\_TRANSACTION\_COUNT | The number of currently active external transactions. | Count |
| Hana\_DB | Count Of User Transaction | XSENGINE\_USER\_TRANSACTION\_COUNT | The number of user transactions that are currently active. | Count |
| Hana\_DB | Avg Resp.Time for writing to data area Minute | INDEXSERVER\_DATA\_WRITE\_TIME | the average response time for writing data to the primary storage area in minutes. | Microseconds |
| Hana\_DB | Avg Resp. Time for writing to the log area Minute | INDEXSERVER\_LOG\_WRITE\_TIME | the average response time for writing data to the transaction log area in minutes. | Microseconds |
| Hana\_DB | Avg Resp. time for reading from the data area Minute | INDEXSERVER\_DATA\_READ\_TIME | the average response time for reading data from the primary storage area in minutes. | Microseconds |
| Hana\_DB | Avg Resp. time for reading from the log area Minute | INDEXSERVER\_LOG\_READ\_TIME | the average response time for reading data from the transaction log area in minutes. | Microseconds |
| Hana\_DB | Avg Resp. time for writing to the data backup Minute | INDEXSERVER\_DATA\_BACKUP\_WRITE\_TIME | the average response time for writing data to the backup storage area in minutes. | Microseconds |
| Hana\_DB | Avg Resp.time for writing to the log backup Minute | INDEXSERVER\_LOG\_BACKUP\_WRITE\_TIME | the average response time for writing data to the transaction log backup area in minutes. | Microseconds |
| Hana\_DB | Avg Total Wait Time ADMISSION CONTROL Minute | INDEXSERVER\_ADMISSION\_CONTROL\_WAIT\_TIME | The average total time spent waiting for admission control to allow access to a resource. | Microseconds |
| Hana\_DB | Avg Resp.Time for writing to data area Minute | XSENGINE\_DATA\_WRITE\_TIME | the average response time for writing data to the primary storage area in minutes. | Microseconds |
| Hana\_DB | Avg Resp. Time for writing to the log area Minute | XSENGINE\_LOG\_WRITE\_TIME | the average response time for writing data to the transaction log area in minutes. | Microseconds |
| Hana\_DB | Avg Resp. time for reading from the data area Minute | XSENGINE\_DATA\_READ\_TIME | the average response time for reading data from the primary storage area in minutes. | Microseconds |
| Hana\_DB | Avg Resp. time for reading from the log area Minute | XSENGINE\_LOG\_READ\_TIME | the average response time for reading data from the transaction log area in minutes. | Microseconds |
| Hana\_DB | Avg Resp. time for writing to the data backup Minute | XSENGINE\_DATA\_BACKUP\_WRITE\_TIME | the average response time for writing data to the backup storage area in minutes. | Microseconds |
| Hana\_DB | Avg Resp.time for writing to the log backup Minute | XSENGINE\_LOG\_BACKUP\_WRITE\_TIME | the average response time for writing data to the transaction log backup area in minutes. | Microseconds |
| Hana\_DB | Avg Total Wait Time ADMISSION CONTROL Minute | XSENGINE\_ADMISSION\_CONTROL\_WAIT\_TIME | The average total time spent waiting for admission control to allow access to a resource. | Microseconds |
| Hana\_DB | TOTAL DATA WRITE MB Min | INDEXSERVER\_DATA\_WRITE\_SIZE | The total amount of data written to the disk in megabytes per minute. | Bytes |
| Hana\_DB | TOTAL LOG WRITE MB Min | INDEXSERVER\_LOG\_WRITE\_SIZE | The total amount of log data written to the disk in megabytes per minute. | Bytes |
| Hana\_DB | TOTAL DATA READ MB Min | INDEXSERVER\_DATA\_READ\_SIZE | The total amount of data read from the disk in megabytes per minute. | Bytes |
| Hana\_DB | TOTAL LOG READ MB Min | INDEXSERVER\_LOG\_READ\_SIZE | The total amount of log data read from the disk in megabytes per minute. | Bytes |
| Hana\_DB | TOTAL DATA BACKUP WRITE MB Min | INDEXSERVER\_DATA\_BACKUP\_WRITE\_SIZE | The total amount of data written during backup operations in megabytes per minute. | Bytes |
| Hana\_DB | TOTAL LOG BACKUP WRITE MB Min | INDEXSERVER\_LOG\_BACKUP\_WRITE\_SIZE | The total amount of log data written during backup operations in megabytes per minute. | Bytes |
| Hana\_DB | TOTAL DATA WRITE MB Min | XSENGINE\_DATA\_WRITE\_SIZE | Total amount of data written to the database in MB per minute. | Bytes |
| Hana\_DB | TOTAL LOG WRITE MB Min | XSENGINE\_LOG\_WRITE\_SIZE | Total amount of log data written to the database in MB per minute. | Bytes |
| Hana\_DB | TOTAL DATA READ MB Min | XSENGINE\_DATA\_READ\_SIZE | Total amount of data read from the database in MB per minute. | Bytes |
| Hana\_DB | TOTAL LOG READ MB Min | XSENGINE\_LOG\_READ\_SIZE | Total amount of log data read from the database in MB per minute. | Bytes |
| Hana\_DB | TOTAL DATA BACKUP WRITE MB Min | XSENGINE\_DATA\_BACKUP\_WRITE\_SIZE | Total amount of data written to a backup file in MB per minute. | Bytes |
| Hana\_DB | TOTAL LOG BACKUP WRITE MB Min | XSENGINE\_LOG\_BACKUP\_WRITE\_SIZE | Total amount of log data written to a backup file in MB per minute. | Bytes |
| Hana\_DB | Xsengine Admission Control Queue Size | XSENGINE\_ADMISSION\_CONTROL\_QUEUE\_SIZE | Count Of session requests waiting in the admission control queue. | Bytes |
| Hana\_DB | Admission Control Queue Size | INDEXSERVER\_ADMISSION\_CONTROL\_QUEUE\_SIZE | Count Of session requests waiting in the admission control queue. | Bytes |
| Hana\_DB | Current Size in GB | NSE\_CURRENT\_BUFFER\_SIZE\_IN\_GB | The current size of the data in gigabytes. | Count |
| Hana\_DB | Max Buffer Size in GB | NSE\_MAX\_BUFFER\_SIZE\_IN\_GB | Max Buffer Size in GB for NSE Buffer | Count |
| Hana\_DB | Hana Schema Size In GB | SIZE\_GB | The total size of the Hana database schema in gigabytes. | Megabytes |

## Related documentation {#related-documentation}

-   [Prerequisites](sap-hana-prerequisites.md)
-   [Installation and setup](setting-up-sap-hana-connector.md)
-   [Supported technology](supported-technologies-sap-hana.md)
