---
title: "SAP Server"
description: "SAP Server support and KPI collection from the SAP message server."
reading_time: 8
updated: "Sep 3, 2026"
updated_iso: "2026-09-03T07:44:29.506Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "c7fadfb1-40ec-474e-8635-1010ebb58074"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| App Server | SAP Server | 7.5 and above |

## Monitoring Strategies for Components {#monitoring-strategies-for-components}

Monitoring SAP Server involves fetching the KPIs and transactions data from the SAP message server. HEAL KPIs Adapter does the transformation of the data and loads the data to HEAL. Metrics can be response time, CPU time etc. Transactions are related to SAP events.

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| SAP Server | Response Time | SAP\_RESPONSE\_TIME | The time it takes for a system to respond to a request made by a user or a client. | Microseconds |
| SAP Server | CPU Time | SAP\_CPU\_TIME | The amount of CPU time used by the process. | Microseconds |
| SAP Server | Queue Wait Time | SAP\_QUEUE\_WAIT\_TIME | refers to the amount of time a process has to wait in a queue before it can be executed. | Microseconds |
| SAP Server | Processing Time | SAP\_PROCESSING\_TIME | The amount of time taken by a process to complete its execution. | Microseconds |
| SAP Server | Roll in time | SAP\_ROLL\_IN\_TIME | The time it takes to process and load data from a data source to a data warehouse. | Microseconds |
| SAP Server | Direct Reads Req Count | SAP\_DIRECT\_READS\_REQ\_COUNT | The number of direct read requests made to the database. | Count |
| SAP Server | Direct Read Request Time | SAP\_DIRECT\_READ\_REQUEST\_TIME | The time taken to execute direct read requests to the database. | Microseconds |
| SAP Server | Direct Read Buffer Row | SAP\_DIRECT\_READ\_BUFFER\_ROW | The number of rows fetched from buffer while executing direct reads. | Count |
| SAP Server | Direct Read Database Row | SAP\_DIRECT\_READ\_DATABASE\_ROW | The number of rows fetched from the database while executing direct reads. | Count |
| SAP Server | Seq Reads Req Count | SAP\_SEQ\_READS\_REQ\_COUNT | The number of sequential read requests made to the database. | Count |
| SAP Server | Seq Reads Request Time | SAP\_SEQ\_READS\_REQUEST\_TIME | The time taken to process sequential read requests made to the database. | Microseconds |
| SAP Server | Seq Read Database Row | SAP\_SEQ\_READ\_DATABASE\_ROW | The number of rows read sequentially from the database. | Count |
| SAP Server | Seq Read Buffer rows | SAP\_SEQ\_READ\_BUFFER\_ROWS | The number of rows read from the buffer sequentially. | Count |
| SAP Server | Seq Read Database calls | SAP\_SEQ\_READ\_DATABASE\_CALLS | The number of sequential read requests made to the database. | Count |
| SAP Server | Number of Changes Count | SAP\_NUMBER\_OF\_CHANGES\_COUNT | The number of changes made to a database table or schema. | Count |
| SAP Server | DB Request Change Time | SAP\_DB\_REQUEST\_CHANGE\_TIME | The time at which the database request was last changed. | Microseconds |
| SAP Server | Number of DB Changed Rows | SAP\_NUMBER\_OF\_DB\_CHANGED\_ROWS | The number of rows that have been affected by changes to a database table. | Count |
| SAP Server | Number of DB changes calls | SAP\_NUMBER\_OF\_DB\_CHANGES\_CALLS | The number of times that a database has been updated or modified. | Count |
| SAP Server | Application Req Data | SAP\_APPLICATION\_REQ\_DATA | refers to the data associated with an application request. | Bytes |
| SAP Server | Batch-Input queue Data | SAP\_BATCH-INPUT\_QUEUE\_DATA | measures the number of batch-input jobs currently in the queue for processing. | Bytes |
| SAP Server | CPIC Req Data | SAP\_CPIC\_REQ\_DATA | The number of bytes of data requested from the CPIC. | Bytes |
| SAP Server | Sources&amp;Loads Data | SAP\_SOURCES&amp;LOADS\_DATA | Total number of data sources and loads in the system. | Bytes |
| SAP Server | GUI Response Time | SAP\_GUI\_RESPONSE\_TIME | the time taken for the GUI to respond to a user action. | Microseconds |
| SAP Server | Number of Roundtrips | SAP\_NUMBER\_OF\_ROUNDTRIPS | The number of times that a request and response are sent between a client and a server. | Count |
| SAP Server | GUI Network Response Time | SAP\_GUI\_NETWORK\_RESPONSE\_TIME | the time taken for the GUI to respond to a user action that involves network communication. | Microseconds |
| SAP Server | Terminal In-message | SAP\_TERMINAL\_IN-MESSAGE | The number of incoming messages received by a terminal. | Bytes |
| SAP Server | Terminal Out-message | SAP\_TERMINAL\_OUT-MESSAGE | The number of outgoing messages sent by a terminal. | Bytes |
| SAP Server | Memory Usage | SAP\_MEMORY\_USAGE | the current memory usage of the HEAL Appnomic software. | Bytes |
| SAP Server | PRIV Memory Usage | SAP\_PRIV\_MEMORY\_USAGE | The amount of memory used by a process that cannot be shared with other processes. | Bytes |
| SAP Server | Extended Memory Usage | SAP\_EXTENDED\_MEMORY\_USAGE | represents the memory used by the extended memory subsystem. | Bytes |
| SAP Server | Mem used In trans | SAP\_MEM\_USED\_IN\_TRANS | the memory used by transactions. | Bytes |
| SAP Server | Mem used In DIA Step | SAP\_MEM\_USED\_IN\_DIA\_STEP | the memory used in Direct Input/Output Access (DIA) step. | Bytes |
| SAP Server | WP PRIV Mode Count | SAP\_WP\_PRIV\_MODE\_COUNT | the number of times the WebSphere Application Server process has entered privileged mode. | Count |
| SAP Server | WP Restart Count | SAP\_WP\_RESTART\_COUNT | the number of times the WebSphere Application Server process has been restarted. | Count |
| SAP Server | BJ Response Time | SAP\_BJ\_RESPONSE\_TIME | The average time taken by a background job to respond to a request in milliseconds. | Microseconds |
| SAP Server | BJ CPU Time | SAP\_BJ\_CPU\_TIME | The amount of CPU time consumed by a background job in milliseconds. | Microseconds |
| SAP Server | BJ Queue Wait Time | SAP\_BJ\_QUEUE\_WAIT\_TIME | The average time a background job spent waiting in the queue before being processed in milliseconds. | Microseconds |
| SAP Server | BJ Processing Time | SAP\_BJ\_PROCESSING\_TIME | The average time taken by a background job to process a request in milliseconds. | Microseconds |
| SAP Server | BJ Roll in time | SAP\_BJ\_ROLL\_IN\_TIME | The average time taken by a background job to roll in i.e. to become available for processing in milliseconds. | Microseconds |
| SAP Server | BJ Direct Reads Req | SAP\_BJ\_DIRECT\_READS\_REQ | Number of direct reads requests in a background job. | Count |
| SAP Server | BJ Direct Read Request Time | SAP\_BJ\_DIRECT\_READ\_REQUEST\_TIME | Time taken to perform direct read requests in a background job. | Microseconds |
| SAP Server | BJ Direct Read Buffer Row | SAP\_BJ\_DIRECT\_READ\_BUFFER\_ROW | Number of buffer rows read during direct read requests in a background job. | Count |
| SAP Server | BJ Direct Read Database Row | SAP\_BJ\_DIRECT\_READ\_DATABASE\_ROW | Number of database rows read during direct read requests in a background job. | Count |
| SAP Server | BJ Seq Reads Req Count | SAP\_BJ\_SEQ\_READS\_REQ\_COUNT | Number of sequential reads requests in a background job. | Count |
| SAP Server | BJ Seq Reads Request Time | SAP\_BJ\_SEQ\_READS\_REQUEST\_TIME | Time taken to perform sequential read requests in a background job. | Microseconds |
| SAP Server | BJ Seq Read Database Row | SAP\_BJ\_SEQ\_READ\_DATABASE\_ROW | Number of database rows read during sequential read requests in a background job. | Count |
| SAP Server | BJ Seq Read Buffer rows | SAP\_BJ\_SEQ\_READ\_BUFFER\_ROWS | Number of buffer rows read during sequential read requests in a background job. | Count |
| SAP Server | BJ Seq Read Database calls | SAP\_BJ\_SEQ\_READ\_DATABASE\_CALLS | Number of database calls made during sequential read requests in a background job. | Count |
| SAP Server | BJ Number of Changes Count | SAP\_BJ\_NUMBER\_OF\_CHANGES\_COUNT | the number of changes made to the database by the background job. | Count |
| SAP Server | BJ DB Request Change Time | SAP\_BJ\_DB\_REQUEST\_CHANGE\_TIME | the time taken by the background job to make changes to the database. | Microseconds |
| SAP Server | BJ Number of DB Changed Rows | SAP\_BJ\_NUMBER\_OF\_DB\_CHANGED\_ROWS | the number of rows changed in the database by the background job. | Count |
| SAP Server | BJ Number of DB Changes Calls | SAP\_BJ\_NUMBER\_OF\_DB\_CHANGES\_CALLS | the number of calls made to the database by the background job to make changes. | Count |
| SAP Server | BJ Application Req Data | SAP\_BJ\_APPLICATION\_REQ\_DATA | the amount of data transferred between the application server and the background job. | Bytes |
| SAP Server | BJ Batch-Input queue Data | SAP\_BJ\_BATCH-INPUT\_QUEUE\_DATA | the amount of data in the batch-input queue. | Bytes |
| SAP Server | BJ CPIC/RFC Req Data | SAP\_BJ\_CPIC/RFC\_REQ\_DATA | the amount of data transferred between the background job and the SAP system. | Bytes |
| SAP Server | BJ Sources&amp;Loads Data | SAP\_BJ\_SOURCES&amp;LOADS\_DATA | the amount of data transferred between the background job and data sources/loads. | Bytes |
| SAP Server | BJ GUI Response Time | SAP\_BJ\_GUI\_RESPONSE\_TIME | the time taken by the GUI to respond to user actions in the background job. | Microseconds |
| SAP Server | BJ Number of Roundtrips | SAP\_BJ\_NUMBER\_OF\_ROUNDTRIPS | the number of requests made by the GUI to the background job. | Count |
| SAP Server | BJ GUI Network Response Time | SAP\_BJ\_GUI\_NETWORK\_RESPONSE\_TIME | the time taken by the network to respond to the GUI requests made to the background job. | Microseconds |
| SAP Server | BJ Terminal In-message | SAP\_BJ\_TERMINAL\_IN-MESSAGE | Number of input messages to the back-end job. | Bytes |
| SAP Server | BJ Terminal Out-message | SAP\_BJ\_TERMINAL\_OUT-MESSAGE | Number of output messages from the back-end job. | Bytes |
| SAP Server | BJ Memory Usage | SAP\_BJ\_MEMORY\_USAGE | Amount of memory used by the back-end job. | Bytes |
| SAP Server | BJ PRIV Memory Usage | SAP\_BJ\_PRIV\_MEMORY\_USAGE | Amount of private memory used by the back-end job. | Bytes |
| SAP Server | BJ Extended Memory Usage | SAP\_BJ\_EXTENDED\_MEMORY\_USAGE | Amount of extended memory used by the back-end job. | Bytes |
| SAP Server | BJ Mem used In trans | SAP\_BJ\_MEM\_USED\_IN\_TRANS | Amount of memory used during a transaction. | Bytes |
| SAP Server | BJ Mem used In DIA Step | SAP\_BJ\_MEM\_USED\_IN\_DIA\_STEP | Amount of memory used during a dialog step. | Bytes |
| SAP Server | BJ WP PRIV Mode Count | SAP\_BJ\_WP\_PRIV\_MODE\_COUNT | Number of work processes in private mode. | Count |
| SAP Server | BJ WP Restart Count | SAP\_BJ\_WP\_RESTART\_COUNT | Number of work process restarts. | Count |
| SAP Server | Http Response Time | SAP\_HTTP\_RESPONSE\_TIME | The time taken by the system to respond to an HTTP request. | Microseconds |
| SAP Server | Http CPU Time | SAP\_HTTP\_CPU\_TIME | The amount of CPU time used for processing an HTTP request. | Microseconds |
| SAP Server | Http Queue Wait Time | SAP\_HTTP\_QUEUE\_WAIT\_TIME | The time a request spends in the queue before being processed. | Microseconds |
| SAP Server | Http Processing Time | SAP\_HTTP\_PROCESSING\_TIME | The time taken by the system to process an HTTP request. | Microseconds |
| SAP Server | Http Roll in time | SAP\_HTTP\_ROLL\_IN\_TIME | The time taken to switch a transaction from one server to another in a cluster. | Microseconds |
| SAP Server | Rfc Response Time | SAP\_RFC\_RESPONSE\_TIME | The time it takes to receive a response from an RFC (Remote Function Call) service. | Microseconds |
| SAP Server | Rfc CPU Time | SAP\_RFC\_CPU\_TIME | The amount of CPU time used by an RFC service. | Microseconds |
| SAP Server | Rfc Queue Wait Time | SAP\_RFC\_QUEUE\_WAIT\_TIME | The amount of time a request spends in a queue waiting for an RFC service to become available. | Microseconds |
| SAP Server | Rfc Processing Time | SAP\_RFC\_PROCESSING\_TIME | The amount of time it takes to process an RFC request. | Microseconds |
| SAP Server | Rfc Roll in time | SAP\_RFC\_ROLL\_IN\_TIME | Time taken for the RFC request to be processed from the time of enqueuing to the time of processing. | Microseconds |
| SAP Server | Http Load time | SAP\_HTTP\_REPLOADTI | The time taken for a web page to load. | Microseconds |
| SAP Server | Http Generating time | SAP\_HTTP\_GENERATETI | The time taken to generate a web page. | Microseconds |
| SAP Server | Http Roll in wait time | SAP\_HTTP\_ROLLED\_OUT | The time a transaction waits to be rolled into a new server in a cluster. | Microseconds |
| SAP Server | Http Database request time | SAP\_HTTP\_DBREQTIME | The time taken to process a database request for an HTTP request. | Microseconds |
| SAP Server | Http Enqueue time | SAP\_HTTP\_LOCKTI | The time taken to enqueue an HTTP request. | Microseconds |
| SAP Server | Http RFC Response Time | SAP\_HTTP\_RFCTI | The time taken to receive a response to an RFC request. | Microseconds |
| SAP Server | Rfc Load time | SAP\_RFC\_REPLOADTI | Time taken to load an RFC request. | Microseconds |
| SAP Server | Rfc Generating time | SAP\_RFC\_GENERATETI | Time taken to generate an RFC request. | Microseconds |
| SAP Server | Rfc Roll in wait time | SAP\_RFC\_ROLLED\_OUT | Time taken for an RFC request to be queued. | Microseconds |
| SAP Server | Rfc Database request time | SAP\_RFC\_DBREQTIME | Time taken for an RFC request to be processed by the database. | Microseconds |
| SAP Server | Rfc Enqueue time | SAP\_RFC\_LOCKTI | Time taken to enqueue an RFC request. | Microseconds |
| SAP Server | Rfc RFC Response Time | SAP\_RFC\_RFCTI | Time taken to receive a response for an RFC request. | Microseconds |
| SAP Server | ABAP DUMP ROW COUNT | abap\_dump\_row\_count | The number of rows in ABAP DUMP table | Count |
| SAP Server | TRFC ERROR ROW COUNT | trfc\_error\_row\_count | The number of rows in TRFC Error table | Count |
| SAP Server | UPDATE ERROR ROW COUNT | update\_error\_row\_count | The number of rows in UPDAET ERROR table | Count |
| SAP Server | QRFC OUT ROW COUNT | qrfc\_out\_row\_count | The number of rows in QRFC OUT table | Count |
| SAP Server | QRFC IN ROW COUNT | qrfc\_in\_row\_count | The number of rows in QRFC IN table | Count |
| SAP Server | QRFC OUT CURRENT ROW COUNT | qrfc\_out\_curent\_row\_count | The number of rows in QRFC OUT CURRENT table | Count |
| SAP Server | QRFC IN CURRENT ROW COUNT | qrfc\_in\_current\_row\_count | The number of rows in QRFC IN CURRENT table | Count |
| SAP Server | LOCK ENTRY ROW COUNT | lock\_entry\_row\_count | The number of rows in LOCK ENTRY table | Count |
| SAP Server | Instance Availability | SAP\_INSTANCE | This KPI fetches SAP Instances and gives us their availability. | Count |
| SAP Server | SAP DIA System Used | WP\_DIA\_USE\_PERC | KPI fetches Used Percentage of DIA Systems in SAP | Percentage |
| SAP Server | SAP BTC System Used | WP\_BTC\_USE\_PERC | KPI fetches Used Percentage of BTC Systems in SAP | Percentage |
| SAP Server | SAP UPD System Used | WP\_UPD\_USE\_PERC | KPI fetches Used Percentage of UPD Systems in SAP | Percentage |
| SAP Server | SAP UP2 System Used | WP\_UP2\_USE\_PERC | KPI fetches Used Percentage of UP2 Systems in SAP | Percentage |
| SAP Server | SAP SPO System Used | WP\_SPO\_USE\_PERC | KPI fetches Used Percentage of SPO Systems in SAP | Percentage |
| SAP Server | Background Job Success Count | BJ\_SUCCESS\_JOB\_COUNT | The number of successfully completed background jobs. | Count |
| SAP Server | Background Job Failure Count | BJ\_FAILURE\_JOB\_COUNT | The number of Background job Failed | Count |
| SAP Server | Memory Cunsumption per user | MEMSUMKB | Amount of memory consumed by the application per user. | Count |
| SAP Server | Active System user | BNAME | the number of active system users currently logged in. | Text |
| SAP Server | Certificate Expiry Days | CERTIFICATE\_EXPIRY\_DAYS | Indicates the number of days remaining until the server certificate expires. | Count |

## Related documentation {#related-documentation}

-   [Installation and setup](setting-up-sap-connector.md)
-   [Supported technology](supported-technologies-sap-netweaver.md)
