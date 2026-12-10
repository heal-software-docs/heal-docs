---
title: "MariaDB"
description: "Supported MariaDB versions and how HEAL monitors them with SQL queries from the Component Agent."
reading_time: 2
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T09:58:14.518Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "8d9dff90-153f-41fd-a154-9fc787ba8a49"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| DB Server | Maria DB | 10.3.x and above |

## Monitoring Strategies for Components {#monitoring-strategies-for-components}

Monitoring of these DB servers is using database specific SQL queries triggered from HEAL’s Component Agent. The component agent can reside on the same host, or it can trigger these queries remotely.

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| Maria DB | Bytes Received Client | Bytes\_received | Number of bytes received from all clients since the last collection. | Bytes |
| Maria DB | Bytes Sent Client | Bytes\_sent | Total number of bytes sent to the client from the foreground processes | Bytes |
| Maria DB | Com Statement Execute | Com\_stmt\_execute | Number of Execute queries issued per interval. This includes both successful and unsuccessful queries. The Com\_stmt\_xxx status variables were added in 5.0.8: | Count |
| Maria DB | Com Statement Fetch | Com\_stmt\_fetch | Number of Fetch queries issued per interval. This includes both successful and unsuccessful queries. The Com\_stmt\_xxx status variables were added in 5.0.8: | Count |
| Maria DB | Com Statement Prepare | Com\_stmt\_prepare | Number of Prepare queries issued per interval. This includes both successful and unsuccessful queries. The Com\_stmt\_xxx status variables were added in 5.0.8: | Count |
| Maria DB | Connections | Connections | Number of connection attempts (successful or not) to the MySQL server since the last collection. | Count |
| Maria DB | Created tmp Files | Created\_tmp\_files | Number of temporary files MySQL has created since the last collection. | Count |
| Maria DB | Created tmp Tables | Created\_tmp\_tables | Number of in-memory temporary tables created automatically by the server while executing statements since the last collection. | Count |
| Maria DB | Handler Commit | Handler\_commit | Number of internal COMMIT statements since the last collection. | Count |
| Maria DB | Handler Rollback | Handler\_rollback | Number of requests for a storage engine to perform a rollback operation since the last collection. | Count |
| Maria DB | Innodb BufferPool Pages Total | Innodb\_buffer\_pool\_pages\_total | The total size of buffer pool in pages. Added in MySQL 5.0.2 | Count |
| Maria DB | Innodb BufferPool Wait Free | Innodb\_buffer\_pool\_wait\_free | Total number of waiting instances before writing to the InnoDB buffer pool. | Count |
| Maria DB | Innodb Log Writes | Innodb\_log\_writes | Number of physical writes to the log file since last collection. Added in MySQL 5.0.2 | Count |
| Maria DB | Innodb Rows Deleted | Innodb\_rows\_deleted | Number of rows deleted from InnoDB tables since the last collection. Added in MySQL 5.0.2. | Count |
| Maria DB | Innodb Rows Inserted | Innodb\_rows\_inserted | Number of rows inserted into InnoDB tables since the last collection. Added in MySQL 5.0.2 | Count |
| Maria DB | Innodb Rows Read | Innodb\_rows\_read | Number of rows read from InnoDB tables since the last collection. Added in MySQL 5.0.2. | Count |
| Maria DB | Innodb Rows Updated | Innodb\_rows\_updated | Number of rows updated in InnoDB tables since the last collection. Added in MySQL 5.0.2. | Count |
| Maria DB | Open Tables | Open\_tables | The number of currently open tables. | Count |
| Maria DB | Questions | Questions | Number of statements that clients have sent to the server since the last collection. | Count |
| Maria DB | Slow Queries | Slow\_queries | Number of queries that have taken more than long query time seconds since the last collection. | Count |
| Maria DB | Table Locks Waited | Table\_locks\_waited | Number of times the table locks could not be acquired immediately and a wait was needed since the last collection. | Count |
| Maria DB | Threads Connected | Threads\_connected | The number of currently open connections. | Count |
| Maria DB | Threads Running | Threads\_running | The current number of threads that are not sleeping. | Count |

## Related documentation {#related-documentation}

-   [Prerequisites and installation](prereq-db-mariadb.md)
-   [Control Center configuration](supporting-maria-db-component.md)
-   [Supported technology](supported-technologies-mariadb.md)
