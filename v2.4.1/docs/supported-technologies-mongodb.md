---
title: "MongoDB"
description: "Supported MongoDB versions and how HEAL monitors them out of the box."
reading_time: 5
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T09:58:15.457Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "cd802904-2263-433a-b166-0a841c6c3c59"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| DB Server | Mongo DB | 4.0.5 and above |

## Monitoring Strategies for Components {#monitoring-strategies-for-components}

MongoDB is available out of the box from HEAL. The producer scripts uses MongoDB specific command line arguments and SQL queries. The metrics produced by this producer script are pushed to HEAL’s Ingestion API layer by the Component Agent.

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| Mongo DB | Current Connections | MONGODB\_CURRENT\_CONNECTIONS | The number of incoming connections from clients to the database server | Count |
| Mongo DB | Available Connections | MONGODB\_AVAILABLE\_CONNECTIONS | measures the number of available connections to a database or server. | Count |
| Mongo DB | Total Created Connections | MONGODB\_TOTALCREATED\_CONNECTIONS | Count of all incoming connections created to the server. | Count |
| Mongo DB | Active Connections | MONGODB\_ACTIVE\_CONNECTIONS | the number of active client connections in the system at a given time. | Count |
| Mongo DB | Threaded Connections | MONGODB\_THREADED\_CONNECTIONS | The number of incoming connections from clients that are assigned to threads that service client requests. | Count |
| Mongo DB | Page Faults | MONGODB\_PAGE\_FAULTS | The total number of page faults | Count |
| Mongo DB | Insert Opertaions | MONGODB\_INSERT\_OPERATIONS | The total number of insert operations received since the mongod instance last started. | Count |
| Mongo DB | Query Operations | MONGODB\_QUERY\_OPERATIONS | The total number of queries received since the mongod instance last started. | Count |
| Mongo DB | Update Operations | MONGODB\_UPDATE\_OPERATIONS | The total number of update operations received since the mongod instance last started. | Count |
| Mongo DB | Delete Operations | MONGODB\_DELETE\_OPERATIONS | The total number of delete operations since the mongod instance last started. | Count |
| Mongo DB | Retried Commands Count | MONGODB\_RETRIED\_COMMANDS\_COUNT | The total number of retry attempts that have been received after the corresponding retryable write command has already been committed. | Count |
| Mongo DB | Retried Statements Count | MONGODB\_RETRIED\_STATEMENTS\_COUNT | The total number of write statements associated with the retried commands | Count |
| Mongo DB | Transactions Collection Write Count | MONGODB\_TRANSACTIONS\_COLLECTION\_WRITE | The total includes writes to a server config.transactions collection that occur as part of a migration. | Count |
| Mongo DB | Current Active | MONGODB\_CURRENT\_ACTIVE | The total number of open transactions currently executing a command. | Count |
| Mongo DB | Current Inactive | MONGODB\_CURRENT\_INACTIVE | The total number of open transactions that are not currently executing a command. | Count |
| Mongo DB | Current Open | MONGODB\_CURRENT\_OPEN | The total number of open transactions | Count |
| Mongo DB | Total Aborted | MONGODB\_TOTAL\_ABORTED | The total number of transactions aborted on this instance since its last startup. | Count |
| Mongo DB | Total Committed | MONGODB\_TOTAL\_COMMITTED | The total number of transactions committed on the instance since its last startup. | Count |
| Mongo DB | Total Started | MONGODB\_TOTAL\_STARTED | The total number of transactions started on this instance since its last startup. | Count |
| Mongo DB | Total Prepared | MONGODB\_TOTAL\_PREPARED | The total number of transactions in prepared state on this server since the mongod process last startup. | Count |
| Mongo DB | Total Prepared Then Committed | MONGODB\_TOTAL\_PREPARED\_THEN\_COMMITTED | The total number of transactions that were prepared and committed on this server since the mongod process last startup. | Count |
| Mongo DB | Total Prepared Then Aborted | MONGODB\_TOTAL\_PREPARED\_THEN\_ABORTED | The total number of transactions that were prepared and aborted on this server since the mongod process last startup. | Count |
| Mongo DB | Current Prepared | MONGODB\_CURRENT\_PREPARED | The current number of transactions in prepared state on this server. | Count |
| Mongo DB | Awaiting Topology Changes | MONGODB\_AWAITINGTOPOLOGYCHANGES\_CONNECTIONS | Number of connections that are currently waiting for changes to the MongoDB servers topology to occur before they can be utilized. | Count |
| Mongo DB | Input blocks | MONGODB\_INPUT\_BLOCKS | Input blocks refer to blocks of data read from storage or disk during database operations. | Count |
| Mongo DB | Output blocks | MONGODB\_OUTPUT\_BLOCKS | Output blocks refer to blocks of data written to storage or disk during database operations. | Count |
| Mongo DB | Page reclaims | MONGODB\_PAGE\_RECLAIMS | This metric typically represents the number of times MongoDB has managed to free up memory pages that were previously in use but are no longer needed. | Count |
| Mongo DB | Bytes In | MONGODB\_BYTESIN | This indicates the total number of bytes received by the MongoDB server since it started. It represents incoming network traffic to the server. | Bytes |
| Mongo DB | Bytes Out | MONGODB\_BYTESOUT | This indicates the total number of bytes sent by the MongoDB server since it started. It represents outgoing network traffic from the server. | Bytes |
| Mongo DB | Number of requests | MONGODB\_NUMREQUESTS | This represents the total number of requests received by the MongoDB server since it started. It includes all types of requests, such as queries, inserts, updates, deletes, and administrative commands | Count |
| Mongo DB | Physical Bytes In | MONGODB\_PHYSICALBYTESIN | This metric represents the total number of uncompressed bytes received by the MongoDB server process over the network since the server started. | Bytes |
| Mongo DB | Physical Bytes Out | MONGODB\_PHYSICALBYTESOUT | This metric represents the total number of uncompressed bytes sent by the MongoDB server process over the network since the server started. | Bytes |
| Mongo DB | Resident Memory | MONGODB\_RESIDENT\_MEM | This indicates the amount of memory (in bytes) that is currently being used by the MongoDB server process and is held in RAM (resident memory). | Bytes |
| Mongo DB | Virtual Memory | MONGODB\_VIRTUAL\_MEM | 'This indicates the total amount of memory (in bytes) that is allocated to the MongoDB server process, including both resident and virtual memory.' | Bytes |
| Mongo DB | Bytes Written To Cache | MONGODB\_BYTES\_WRITTEN | This metric represents the cumulative size of data written from the cache (memory) to disk. | Bytes |
| Mongo DB | Total Bytes of Page Images | MONGODB\_TOTAL\_BYTES\_OF\_PAGE\_IMAGES | This metric represents the total number of bytes belonging to page images currently stored in the cache. | Bytes |
| Mongo DB | Total Bytes of Overflow Table | TOTAL\_BYTES\_OF\_OVERFLOW\_TABLE | This metric represents the total number of bytes belonging to the cache overflow table currently stored in the cache. | Bytes |
| Mongo DB | Total Bytes in Cache | MONGODB\_TOTAL\_BYTES | This metric represents the total number of bytes currently stored in the cache. | Bytes |
| Mongo DB | Total Dirty Bytes in Cache | MONGODB\_TOTAL\_DIRTY\_BYTES | This metric represents the cumulative total number of dirty bytes in the cache. | Bytes |
| Mongo DB | Total Bytes Not in Page Images | MONGODB\_TOTAL\_BYTES\_NOT\_IN\_PAGE\_IMAGES | This metric represents the total number of bytes not belonging to page images currently stored in the cache. | Bytes |
| Mongo DB | No of checkpoint locks acquired | MONGODB\_CHECKPOINT\_LOCK\_ACQUIRED | Number of times the checkpoint lock has been acquired by operations in the WiredTiger storage engine. | Count |
| Mongo DB | No of Table Read Locks acquired | MONGODB\_TABLE\_READ\_LOCK\_ACQUIRED | Number of times the table-level read lock has been acquired in MongoDB | Count |
| Mongo DB | No of Table Write Locks acquired | MONGODB\_TABLE\_WRITE\_LOCK\_ACQUIRED | Number of times the table-level write lock has been acquired in MongoDB | Count |
| Mongo DB | No of Schema Locks | MONGODB\_SCHEMA\_LOCK\_ACQUIRED | Number of times schema locks have been acquired in MongoDB | Count |
| Mongo DB | No of wait for global read lock | MONGODB\_TOTAL\_NO\_OF\_WAIT\_FOR\_READ\_LOCK | Number of times threads had to wait to acquire the global read lock. | Count |
| Mongo DB | Total time for Global Read Lock | MONGODB\_TOTAL\_TIME\_FOR\_READ\_LOCK | Total time spent acquiring the global read lock in microseconds. | Microseconds |
| Mongo DB | No of Database Read Locks acquired | MONGODB\_TOTAL\_NO\_OF\_WAIT\_FOR\_DB\_READ\_LOCK | Number of times the lock has been acquired for database read | Count |
| Mongo DB | No of Database Write Locks acquired | MONGODB\_TOTAL\_NO\_OF\_WAIT\_FOR\_DB\_WRITE\_LOCK | Number of times the lock has been acquired for database write | Count |
| Mongo DB | No of Collection Read Locks acquired | MONGODB\_TOTAL\_NO\_OF\_WAIT\_FOR\_COLLECTION\_READ\_LOCK | Number of times the lock has been acquired for Collection read | Count |
| Mongo DB | No of Collection Write Locks acquired | MONGODB\_TOTAL\_NO\_OF\_WAIT\_FOR\_COLLECTION\_WRITE\_LOCK | Number of times the lock has been acquired for Collection write | Count |
| Mongo DB | No of times for operation read lock | MONGODB\_TOTAL\_NO\_OF\_WAIT\_FOR\_OPERATION\_READ\_LOCK | Number of times the lock has been acquired for all operation read. | Count |
| Mongo DB | Total Log Buffer size | MONGODB\_TOTAL\_LOG\_BUFFER\_SIZE | The log buffer is a temporary storage area in memory where log entries are accumulated before being flushed to the log files on disk. | Bytes |
| Mongo DB | Max Log File Size | MONGODB\_MAXIMUM\_LOG\_FILE\_SIZE | 'This metric represents the maximum size limit for individual log files, typically measured in bytes.' | Bytes |
| Mongo DB | Total Log Bytes Writtten | MONGODB\_LOG\_BYTES\_WRITTEN | This metric represents the cumulative size of data written to the log files on disk. | Bytes |
| Mongo DB | Number Of Read Count | MONGODB\_NO\_OF\_READ\_COUNT | The total number of read operations performed on the database within a specified timeframe | Count |
| Mongo DB | Number Of Write Count | MONGODB\_NO\_OF\_WRITE\_COUNT | The total number of write operations performed on the database within a specified timeframe | Count |

## Related documentation {#related-documentation}

-   [Prerequisites and installation](prereq-db-mongodb.md)
-   [Control Center configuration](supporting-mongo-db-component.md)
-   [Supported technology](supported-technologies-mongodb.md)
