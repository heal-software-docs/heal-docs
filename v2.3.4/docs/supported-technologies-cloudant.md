---
title: "IBM Cloudant"
description: "IBM Cloudant monitoring via REST APIs from HEAL's component agent."
reading_time: 4
updated: "Sep 3, 2026"
updated_iso: "2026-09-03T07:44:29.176Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "690c3951-df3f-44ec-bfdf-0c2f02ddfd1d"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| DB Server | CLOUDANT | 1.1 |

## Monitoring Strategies for Components {#monitoring-strategies-for-components}

Cloudant DB monitoring is done by triggering its REST APIs from HEAL’s component agent. The agent pushes the generated metrics to HEAL’s ingestion API layer.

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| CLOUDANT | CHANGES READ FAILURES | CLOUDANT\_CHANGES\_READ\_FAILURES | the number of times a read operation failed in the changes stream. | Count |
| CLOUDANT | CHANGES READER DEATHS | CLOUDANT\_CHANGES\_READER\_DEATHS | the number of times the change reader process died. | Count |
| CLOUDANT | CHANGES MANAGER DEATHS | CLOUDANT\_CHANGES\_MANAGER\_DEATHS | the number of times the change manager process died. | Count |
| CLOUDANT | CHANGES Queue DEATHS | CLOUDANT\_CHANGES\_QUEUE\_DEATHS | the number of times the change queue process died. | Count |
| CLOUDANT | CHECKPOINTS SUCCESS | CLOUDANT\_CHECKPOINTS\_SUCCESS | the number of successful checkpoints. | Count |
| CLOUDANT | CHECKPOINTS FAILURE | CLOUDANT\_CHECKPOINTS\_FAILURE | Number of failed checkpoint saves | Count |
| CLOUDANT | FAILED STARTS | CLOUDANT\_FAILED\_STARTS | Number of replications that have failed to start | Count |
| CLOUDANT | REPLICATOR RequestS | CLOUDANT\_REPLICATOR\_REQUESTS | Number of replication requests made to the database. | Count |
| CLOUDANT | RESPONSE SUCCESS | CLOUDANT\_RESPONSE\_SUCCESS | Number of successful responses received from the server. | Count |
| CLOUDANT | RESPONSE FAILURE | CLOUDANT\_RESPONSE\_FAILURE | Number of failed responses received from the server. | Count |
| CLOUDANT | STREAM RESPONSE FAILURE | CLOUDANT\_STREAM\_RESPONSE\_FAILURE | Number of failed streaming HTTP responses received by the replicator | Count |
| CLOUDANT | STREAM RequestS SUCCESS | CLOUDANT\_STREAM\_REQUESTS\_SUCCESS | Number of successful streaming HTTP responses received by the replicator | Count |
| CLOUDANT | WORKER DEATHS | CLOUDANT\_WORKER\_DEATHS | Number of failed replicator workers | Count |
| CLOUDANT | WORKERS STARTED | CLOUDANT\_WORKERS\_STARTED | Number of replicator workers started | Count |
| CLOUDANT | AQUIRE LOCK | CLOUDANT\_AQUIRE\_LOCK | Number of lock acquisitions performed by dbcopy | Count |
| CLOUDANT | NOOP | CLOUDANT\_NOOP | No-operation operation used to check if a connection is still active and available for use. | Count |
| CLOUDANT | Update DOC | CLOUDANT\_UPDATE\_DOC | Number of dbcopy write operations attempted | Count |
| CLOUDANT | Update ERROR | CLOUDANT\_UPDATE\_ERROR | Number of failed dbcopy writes | Count |
| CLOUDANT | Aborted RequestS | CLOUDANT\_ABORTED\_REQUESTS | The number of requests that were aborted or terminated prematurely. | Count |
| CLOUDANT | Bulk RequestS | CLOUDANT\_BULK\_REQUESTS | Number of requests sent in bulk. | Count |
| CLOUDANT | RequestS | CLOUDANT\_REQUESTS | Total number of requests sent. | Count |
| CLOUDANT | TEMPORARY View READS | CLOUDANT\_TEMPORARY\_VIEW\_READS | Number of temporary view reads | Count |
| CLOUDANT | CLIENTS RequestING CHANGES | CLOUDANT\_CLIENTS\_REQUESTING\_CHANGES | the number of clients requesting changes. | Count |
| CLOUDANT | Auth Cache HITS | CLOUDANT\_AUTH\_CACHE\_HITS | measures the number of successful authentications made using a cached authentication token. | Count |
| CLOUDANT | Auth Cache MISSES | CLOUDANT\_AUTH\_CACHE\_MISSES | measures the number of authentication attempts that did not match a cached token and required a new authentication attempt. | Count |
| CLOUDANT | Database Writes | CLOUDANT\_DATABASE\_WRITES | Number of times a database was changed | Count |
| CLOUDANT | Database READS | CLOUDANT\_DATABASE\_READS | Number of times a document was read from a database | Count |
| CLOUDANT | DB Open TIME MIN | CLOUDANT\_DB\_OPEN\_TIME\_MIN | Minimum time required to open a database | Milliseconds |
| CLOUDANT | DB Open TIME MAX | CLOUDANT\_DB\_OPEN\_TIME\_MAX | Maximum time required to open a database | Milliseconds |
| CLOUDANT | Document INSERTS | CLOUDANT\_DOCUMENT\_INSERTS | Number of documents inserted | Count |
| CLOUDANT | Document Writes | CLOUDANT\_DOCUMENT\_WRITES | Number of document write operations | Count |
| CLOUDANT | Local Document Writes | CLOUDANT\_LOCAL\_DOCUMENT\_WRITES | Number of \_local document write operations | Count |
| CLOUDANT | Httpd Request Method COPY | CLOUDANT\_HTTPD\_REQUEST\_METHOD\_COPY | Number of HTTP COPY requests | Count |
| CLOUDANT | Httpd Request Method DELETE | CLOUDANT\_HTTPD\_REQUEST\_METHOD\_DELETE | Number of HTTP DELETE requests | Count |
| CLOUDANT | Httpd Request Method GET | CLOUDANT\_HTTPD\_REQUEST\_METHOD\_GET | Number of HTTP GET requests | Count |
| CLOUDANT | Httpd Request Method HEAD | CLOUDANT\_HTTPD\_REQUEST\_METHOD\_HEAD | Number of HTTP HEAD requests | Count |
| CLOUDANT | Httpd Request Method OPTIONS | CLOUDANT\_HTTPD\_REQUEST\_METHOD\_OPTIONS | Number of HTTP OPTION requests | Count |
| CLOUDANT | Httpd Request Method POST | CLOUDANT\_HTTPD\_REQUEST\_METHOD\_POST | Number of HTTP POST requests | Count |
| CLOUDANT | Httpd Request Method PUT | CLOUDANT\_HTTPD\_REQUEST\_METHOD\_PUT | Number of HTTP PUT requests | Count |
| CLOUDANT | Httpd Status Codes 200 | CLOUDANT\_HTTPD\_STATUS\_CODES\_200 | Number of HTTP 200 OK responses | Count |
| CLOUDANT | Httpd Status Codes 201 | CLOUDANT\_HTTPD\_STATUS\_CODES\_201 | Number of HTTP 201 Created responses | Count |
| CLOUDANT | Httpd Status Codes 202 | CLOUDANT\_HTTPD\_STATUS\_CODES\_202 | Number of HTTP 202 Accepted responses | Count |
| CLOUDANT | Httpd Status Codes 204 | CLOUDANT\_HTTPD\_STATUS\_CODES\_204 | Number of HTTP 204 No Content responses | Count |
| CLOUDANT | Httpd Status Codes 206 | CLOUDANT\_HTTPD\_STATUS\_CODES\_206 | Number of HTTP 206 Partial Content | Count |
| CLOUDANT | Httpd Status Codes 301 | CLOUDANT\_HTTPD\_STATUS\_CODES\_301 | Number of HTTP 301 Moved Permanently responses | Count |
| CLOUDANT | Httpd Status Codes 302 | CLOUDANT\_HTTPD\_STATUS\_CODES\_302 | Number of HTTP 302 Found responses | Count |
| CLOUDANT | Httpd Status Codes 304 | CLOUDANT\_HTTPD\_STATUS\_CODES\_304 | Number of HTTP 304 Not Modified responses | Count |
| CLOUDANT | Httpd Status Codes 400 | CLOUDANT\_HTTPD\_STATUS\_CODES\_400 | Number of HTTP 400 Bad Request responses | Count |
| CLOUDANT | Httpd Status Codes 401 | CLOUDANT\_HTTPD\_STATUS\_CODES\_401 | Number of HTTP 401 Unauthorized responses | Count |
| CLOUDANT | Httpd Status Codes 403 | CLOUDANT\_HTTPD\_STATUS\_CODES\_403 | Number of HTTP 403 Forbidden responses | Count |
| CLOUDANT | Httpd Status Codes 404 | CLOUDANT\_HTTPD\_STATUS\_CODES\_404 | Number of HTTP 404 Not Found responses | Count |
| CLOUDANT | Httpd Status Codes 405 | CLOUDANT\_HTTPD\_STATUS\_CODES\_405 | Number of HTTP 405 Method Not Allowed responses | Count |
| CLOUDANT | Httpd Status Codes 406 | CLOUDANT\_HTTPD\_STATUS\_CODES\_406 | Number of HTTP 406 Not Acceptable responses | Count |
| CLOUDANT | Httpd Status Codes 409 | CLOUDANT\_HTTPD\_STATUS\_CODES\_409 | Number of HTTP 409 Conflict responses | Count |
| CLOUDANT | Httpd Status Codes 412 | CLOUDANT\_HTTPD\_STATUS\_CODES\_412 | Number of HTTP 412 Precondition Failed responses | Count |
| CLOUDANT | Httpd Status Codes 413 | CLOUDANT\_HTTPD\_STATUS\_CODES\_413 | Number of HTTP 413 Request Entity Too Long responses | Count |
| CLOUDANT | Httpd Status Codes 414 | CLOUDANT\_HTTPD\_STATUS\_CODES\_414 | Number of HTTP 414 Request URI Too Long responses | Count |
| CLOUDANT | Httpd Status Codes 415 | CLOUDANT\_HTTPD\_STATUS\_CODES\_415 | Number of HTTP 415 Unsupported Media Type responses | Count |
| CLOUDANT | Httpd Status Codes 416 | CLOUDANT\_HTTPD\_STATUS\_CODES\_416 | Number of HTTP 416 Requested Range Not Satisfiable responses | Count |
| CLOUDANT | Httpd Status Codes 417 | CLOUDANT\_HTTPD\_STATUS\_CODES\_417 | Number of HTTP 417 Expectation Failed responses | Count |
| CLOUDANT | Httpd Status Codes 500 | CLOUDANT\_HTTPD\_STATUS\_CODES\_500 | Number of HTTP 500 Internal Server Error responses | Count |
| CLOUDANT | Httpd Status Codes 501 | CLOUDANT\_HTTPD\_STATUS\_CODES\_501 | Number of HTTP 501 Not Implemented responses | Count |
| CLOUDANT | Open DatabaseS | CLOUDANT\_OPEN\_DATABASES | Number of open databases | Count |
| CLOUDANT | VDU REJECTS | CLOUDANT\_VDU\_REJECTS | Number of rejections by validate\_doc\_update function | Count |
| CLOUDANT | VDU PROCESS TIME MIN | CLOUDANT\_VDU\_PROCESS\_TIME\_MIN | Minimum duration of validate\_doc\_update function calls | Milliseconds |
| CLOUDANT | VDU PROCESS TIME MAX | CLOUDANT\_VDU\_PROCESS\_TIME\_MAX | Maximum duration of validate\_doc\_update function calls | Milliseconds |
| CLOUDANT | IO Queue OSPROC | CLOUDANT\_IO\_QUEUE\_OSPROC | Number of requests routed through IO os queue | Count |
| CLOUDANT | IO Queue READS | CLOUDANT\_IO\_QUEUE\_READS | Number of read requests routed through IO queue | Count |
| CLOUDANT | IO Queue WRITE | CLOUDANT\_IO\_QUEUE\_WRITE | Number of write requests routed through IO queue | Count |
| CLOUDANT | IO Queue UNDEFINED | CLOUDANT\_IO\_QUEUE\_UNDEFINED | Number of requests routed through IO queue without I/O class | Count |
| CLOUDANT | IO Queue UNKNOWN | CLOUDANT\_IO\_QUEUE\_UNKNOWN | Number of unknown requests routed through IO queue | Count |
| CLOUDANT | IO Queue DB Update | CLOUDANT\_IO\_QUEUE\_DB\_UPDATE | DB update requests routed through IO queue | Count |
| CLOUDANT | IO Queue DB COMPACT | CLOUDANT\_IO\_QUEUE\_DB\_COMPACT | DB compaction requests routed through IO queue | Count |
| CLOUDANT | IO Queue View COMPACT | CLOUDANT\_IO\_QUEUE\_VIEW\_COMPACT | View compaction requests routed through IO queue | Count |
| CLOUDANT | IO Queue View Update | CLOUDANT\_IO\_QUEUE\_VIEW\_UPDATE | View indexing requests routed through IO queue | Count |
| CLOUDANT | IO Queue Interactive | CLOUDANT\_IO\_QUEUE\_INTERACTIVE | IO directly triggered by client requests | Count |
| CLOUDANT | IO Queue INTERNAL REPL | CLOUDANT\_IO\_QUEUE\_INTERNAL\_REPL | the size of the internal replication IO queue. | Count |
| CLOUDANT | IO Queue OTHER | CLOUDANT\_IO\_QUEUE\_OTHER | the size of the other IO queue. | Count |
| CLOUDANT | IO Queue Latency MIN | CLOUDANT\_IO\_QUEUE\_LATENCY\_MIN | Minimum delay introduced by routing request through IO queue | Milliseconds |
| CLOUDANT | IO Queue Latency MAX | CLOUDANT\_IO\_QUEUE\_LATENCY\_MAX | Maximum delay introduced by routing request through IO queue | Milliseconds |
| CLOUDANT | PREAD EXCEED EOF | CLOUDANT\_PREAD\_EXCEED\_EOF | Number of the attempts to read beyond end of db file | Count |
| CLOUDANT | PREAD EXCEED LIMIT | CLOUDANT\_PREAD\_EXCEED\_LIMIT | Number of the attempts to read beyond set limit | Count |
| CLOUDANT | DDOC Cache HIT | CLOUDANT\_DDOC\_CACHE\_HIT | The number of times DDOC cache was accessed successfully. | Count |
| CLOUDANT | DDOC Cache MISS | CLOUDANT\_DDOC\_CACHE\_MISS | The number of times DDOC cache was accessed unsuccessfully. | Count |
| CLOUDANT | DDOC Cache Recovery | CLOUDANT\_DDOC\_CACHE\_RECOVERY | The time taken for DDOC cache recovery. | Count |

## Related documentation {#related-documentation}

-   [Control Center configuration](supporting-cloudant-db-component.md)
-   [Supported technology](supported-technologies-cloudant.md)
