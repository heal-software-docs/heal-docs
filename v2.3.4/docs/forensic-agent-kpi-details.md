---
title: "Forensic Agent KPI Details"
description: "Details on KPI categories collected by forensic scripts, DB KPI mappings, and commands per platform."
reading_time: 1
updated: "Jul 12, 2026"
updated_iso: "2026-07-11T18:56:35.497Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "606e3bca-ca95-47a9-bd5c-2c60ebcdeb24"
---

## KPI Categories {#kpi-categories}

Forensic scripts are designed to gather data on the following KPI categories:

**1.** CPU

**2.** Memory

**3.** Disk

**4.** Network

**5.** DB Scripts (Oracle and MSSQL)

**6.** Process (Total\_Defunct\_Process)

## DB KPI Mapping {#db-kpi-mapping}

The mapping of KPIs within the Database (**DB**) category is as follows:

| KPI Category | KPI Name |
| --- | --- |
| DBDiskIO | SORTS\_DISK |
| DBTablescans | TABLESCANS\_LONG |
| DBLocks | HOLDER\_WAITER |
| DBSequence | DB\_SEQUENCE, DB\_SEQUENCE\_CYCLIC |
| DBtablespace | TABLESPACE\_FULL |
| DBCPU | CPU\_USAGE |
| DBExecutions | CURRENT\_OPEN\_CURSORS |
| DBSessions | ORACLE\_DB\_SESSIONS |
| DBQueryPerformance | LONG\_RUNNING\_QUERIES |

## KPI Categories and its Corresponding Commands {#kpi-categories-and-its-corresponding-commands}

| KPI Category | Commands on Linux | Commands on AIX | Commands on Solaris | Commands on HP-UX |
| --- | --- | --- | --- | --- |
| CPU | ps, pstree, pstack, strace, uptime | ps, proctree, procstack, truss, uptime | ps, ptree, pstack, truss, uptime | ps, pstree, pstack, tusc, uptime |
| Memory | ps, pstree, uptime, pstack, strace, vmstat | ps, proctree, procstack, truss, uptime, vmstat | ps, ptree, pstack, truss, uptime | ps, pstree, pstack, tusc, uptime |
| Disk | sar | sar | sar | sar |
| Network | sar, netstat | netstat | netstat | netstat |
| DB | Java | Java | Java | Java |
| Process | ps, wc | ps, wc | ps, wc | ps, wc |
