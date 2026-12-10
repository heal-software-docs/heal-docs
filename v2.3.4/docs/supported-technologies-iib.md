---
title: "IBM Integration Bus (IIB)"
description: "Supported IIB versions and the user-extension log-based monitoring flow."
reading_time: 3
updated: "Sep 3, 2026"
updated_iso: "2026-09-03T07:44:29.281Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "c5ff8570-a2e9-4fc3-987d-a773454e031e"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| Instrumentation | IIB | 10.0.0.13, 10.0.0.20, 10.0.0.21 |

## Monitoring Strategies for Components {#monitoring-strategies-for-components}

For IIB, HEAL’s user extension is loaded into IIB. This user extension logs the necessary transaction information to a local log file.

This local log file is read by HEAL’s log agent and pushed to HEAL’s IIB connector, which interprets these logs into traces and pushes these traces into HEAL. This allows detailed visualization of transactions with a breakup of the time and error at node level.

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| IIB | Process CPU Util | IIB\_PROC\_CPU\_UTIL | Percentage of cpu utilizied by the process | Percentage |
| IIB | Process Memory Util | IIB\_PROC\_MEM\_UTIL | Percentage of mem utilizied by the process | Percentage |
| IIB | Process Thread Count | IIB\_PROC\_THREAD\_COUNT | Number of threads used by the process | Count |
| IIB | Process File Handles | IIB\_PROC\_FILE\_HANDLES | Number of file handles opened by the process | Count |
| IIB | Process Physical Memory | IIB\_PROC\_PHYSICAL\_MEM | Physical memory used by the process | Megabytes |
| IIB | Integration Node Status | IIB\_INTEGRATION\_NODE\_STATUS | the status of an IBM Integration Bus (IIB) node. | Count |
| IIB | Integration Server Status | IIB\_INTEGRATION\_SERVER\_STATUS | the status of an IBM Integration Bus (IIB) integration server. | Count |
| IIB | Total Elapsed Time | MF\_TotalElapsedTime | the total amount of time taken for a process or task to complete. | Milliseconds |
| IIB | Maximum Elapsed Time | MF\_MaximumElapsedTime | the maximum elapsed time taken by the software to complete a process. | Milliseconds |
| IIB | Minimum Elapsed Time | MF\_MinimumElapsedTime | the minimum elapsed time taken by the software to complete a process. | Milliseconds |
| IIB | Total CPU Time | MF\_TotalCPUTime | the total amount of CPU time used by a process or task. | Milliseconds |
| IIB | Maximum CPU Time | MF\_MaximumCPUTime | the maximum CPU time taken by the software to complete a process. | Milliseconds |
| IIB | Minimum CPU Time | MF\_MinimumCPUTime | the minimum CPU time taken by the software to complete a process. | Milliseconds |
| IIB | Total Elapsed Time | MFN\_TotalElapsedTime | the total amount of time taken for a process or task to complete. | Milliseconds |
| IIB | Maximum Elapsed Time | MFN\_MaximumElapsedTime | the maximum elapsed time taken by the software to complete a process. | Milliseconds |
| IIB | Minimum Elapsed Time | MFN\_MinimumElapsedTime | the minimum elapsed time taken by the software to complete a process. | Milliseconds |
| IIB | Total CPU Time | MFN\_TotalCPUTime | the total amount of CPU time used by a process or task. | Milliseconds |
| IIB | Maximum CPU Time | MFN\_MaximumCPUTime | the maximum CPU time taken by the software to complete a process. | Milliseconds |
| IIB | Minimum CPU Time | MFN\_MinimumCPUTime | the minimum CPU time taken by the software to complete a process. | Milliseconds |
| IIB | Count Of Invocations | MFN\_CountOfInvocations | the number of times a method or function has been called. | Count |
| IIB | CPU Time Waiting For Input Message | MF\_CPUTimeWaitingForInputMessage | The amount of CPU time spent waiting for input messages. | Count |
| IIB | Elapsed Time Waiting For Input Message | MF\_ElapsedTimeWaitingForInputMessage | measures the amount of time a process has been waiting for input messages to arrive. | Count |
| IIB | Total Input Messages | MF\_TotalInputMessages | the total number of messages received by the system. | Count |
| IIB | Total Size Of Input Messages | MF\_TotalSizeOfInputMessages | Total size of incoming messages in bytes. | Bytes |
| IIB | Maximum Size Of Input Messages | MF\_MaximumSizeOfInputMessages | the maximum size of input messages that can be processed by the software. | Bytes |
| IIB | Minimum Size Of Input Messages | MF\_MinimumSizeOfInputMessages | the minimum size of input messages that can be processed by the software. | Bytes |
| IIB | Number Of Threads In Pool | MF\_NumberOfThreadsInPool | Number of threads that are currently available in the connection pool. | Count |
| IIB | Times Maximum Number Of Threads Reached | MF\_TimesMaximumNumberOfThreadsReached | Number of times the maximum number of threads in a thread pool has been reached. | Count |
| IIB | Total Number Of MQ Errors | MF\_TotalNumberOfMQErrors | Total number of errors occurred while processing messages in MQ (Message Queue). | Count |
| IIB | Total Number Of Messages With Errors | MF\_TotalNumberOfMessagesWithErrors | Total number of messages that encountered errors during processing. | Count |
| IIB | Total Number Of Errors Processing Messages | MF\_TotalNumberOfErrorsProcessingMessages | Total number of errors encountered while processing messages. | Count |
| IIB | Total Number Of Time Outs Waiting For Aggregate Message | MF\_TotalNumberOfTimeOutsWaitingForRepliesToAggregateMessages | Total Number Of Time Outs Waiting For Replies To Aggregate Message | Count |
| IIB | Total Number Of Commits | MF\_TotalNumberOfCommits | Total number of commits made in a database. | Count |
| IIB | Total Number Of Backouts | MF\_TotalNumberOfBackouts | Total number of backouts made in a database. | Count |

## Related documentation {#related-documentation}

-   [Control Center configuration](supporting-iib-component.md)
-   [Supported technology](supported-technologies-iib.md)
