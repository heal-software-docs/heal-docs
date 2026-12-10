---
title: "Oracle Tuxedo"
description: "Oracle Tuxedo support and custom-script-based monitoring in HEAL."
reading_time: 2
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T09:58:13.877Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "5db84035-23c2-4268-930b-d211dc3c8cf9"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| App Server | TUXEDO | 12C |

## Monitoring Strategies for Components {#monitoring-strategies-for-components}

Monitoring of TUXEDO is achieved using custom scripts. HEAL’s Component Agent collects metrics such as transaction throughput, response times, and system resource usage from TUXEDO servers and pushes this data to the HEAL platform.

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| Tuxedo | Max servers | TUXEDO\_MAXSERVERS | Specifies the maximum number of servers to be accommodated in the bulletin board server table for this application | Count |
| Tuxedo | Max Services | TUXEDO\_MAXSERVICES | Specifies the maximum total number of services to be accommodated in the services table of the bulletin board. | Count |
| Tuxedo | Max Accessers | TUXEDO\_MAXACCESSERS | Specifies the default maximum number of clients and servers that can be simultaneously connected to the bulletin board on any particular machine in this application | Count |
| Tuxedo | Max Gtt | TUXEDO\_MAXGTT | Specifies the maximum number of simultaneous global transactions in which any particular machine in this application can be involved | Count |
| Tuxedo | Max Conv | TUXEDO\_MAXCONV | Specifies the maximum number of simultaneous conversations in which clients and servers on any particular machine in this application can be involved. | Count |
| Tuxedo | Max Buf Type | TUXEDO\_MAXBUFTYPE | Specifies the maximum number of buffer types that can be accommodated in the buffer type table in the bulletin board. | Count |
| Tuxedo | Max Bufs Type | TUXEDO\_MAXBUFSTYPE | Specifies the maximum number of buffer subtypes that can be accommodated in the buffer subtype table in the bulletin board | Count |
| Tuxedo | Max Objects | TUXEDO\_MAXOBJECTS | Specify the maximum number of active objects in the application | Count |
| Tuxedo | Max Interfaces | TUXEDO\_MAXINTERFACES | Specifies the maximum number of interfaces that can be advertised in the application | Count |
| Tuxedo | Ipckey | TUXEDO\_IPCKEY | Specifies the numeric key for the well-known address in a BEA Tuxedo system bulletin board. | Count |
| Tuxedo | Scanunit | TUXEDO\_SCANUNIT | The interval of time (in seconds) between which periodic scans are done by the BBL to find old transactions and timed-out blocking calls within service requests | Count |
| Tuxedo | Sanity Scan | TUXEDO\_SANITYSCAN | Sets a multiplier of the basic SCANUNIT between sanity checks of the system.Sanity checks include checking servers as well as the bulletin board data structure itself | Count |
| Tuxedo | Db Bl Wait | TUXEDO\_DBBLWAIT | Sets a multiplier of the basic SCANUNIT for the maximum amount of wall time a DBBL should wait for replies from all its BBLs before timing out | Count |
| Tuxedo | Bbl Query | TUXEDO\_BBLQUERY | Sets a multiplier of the basic SCANUNIT for the maximum amount of wall time a DBBL should Query for replies from all its BBLs before timing out | Count |
| Tuxedo | Block Time | TUXEDO\_BLOCKTIME | Sets a multiplier of the basic SCANUNIT after which a blocking call (for example receiving a reply) times out. The value of BLOCKTIME must be greater than 0. If this parameter is not specified the default is set so that (SCANUNIT \* BLOCKTIME) is approximately 60 seconds. | Count |
| Tuxedo | Num Of Servers | TUXEDO\_NUM\_OF\_SERVERS | Number of database servers being monitored. | Count |
| Tuxedo | Num Of Services | TUXEDO\_NUM\_OF\_SERVICES | Number of database services being monitored. | Count |
| Tuxedo | Num Of Request Queues | TUXEDO\_NUM\_OF\_REQUEST\_QUEUES | Number of database request queues being monitored. | Count |
| Tuxedo | Num Of Server Groups | TUXEDO\_NUM\_OF\_SERVER\_GROUPS | Number of database server groups being monitored. | Count |
| Tuxedo | Num Of Interfaces | TUXEDO\_NUM\_OF\_INTERFACES | Number of database interfaces being monitored. | Count |
| Tuxedo | Tuxedo Semaphore Status | TUXEDO\_SEMAPHORE\_STATUS | Specifies Tuxedo Semaphore Availablity | Count |
| Tuxedo | Certificate Expiry Days | CERTIFICATE\_EXPIRY\_DAYS | Indicates the number of days remaining until the server certificate expires. | Count |

## Related documentation {#related-documentation}

-   [Supported technology](supported-technologies-tuxedo.md)
