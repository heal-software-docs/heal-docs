---
title: "Core Banking Application (COBOL)"
description: "Monitor a COBOL core banking system: processes, queues, logs."
reading_time: 11
updated: "Dec 22, 2026"
updated_iso: "2026-12-22T09:57:44.650Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "ef544d4d-2142-41bc-9db1-eedda58cee1e"
---

HEAL monitors the COBOL-based core banking system (CBS) with its standard KPI sets: the application's server processes, the IPC message queues between them, the application logs and listening ports, and the business transactions recorded in the logs. As an option, the HEAL Network Agent measures the TCP traffic of the core banking gateway. HEAL also collects host KPIs (CPU, memory, disk and network) from the same servers, so that an application issue is seen next to the resource use behind it.

## What HEAL monitors {#what-heal-monitors}

| Area | What HEAL monitors | Source |
| --- | --- | --- |
| Application processes | Whether each configured core banking process runs, and how many instances; CPU, memory, threads and file handles per process; total and defunct processes on the server | Operating system process data, read by the Component Agent |
| Message queues | Messages waiting in each IPC message queue, the time since the last send and receive, and signs of a problem, such as a queue that fills up or messages that stay in the queue | Operating system queue data, or the queue status file of the core banking system, read by the Component Agent |
| Logs | Whether agreed error or message patterns appear in the application logs | Core banking log files, read by the Component Agent |
| Ports | Whether the application's listening ports are open | Component Agent |
| Transactions | Volume, successes, response time and its percentiles, slow, failed, timed-out and unknown transactions, and technical and business declines, by transaction type or channel | Core banking transaction logs, through the HEAL log pipeline |
| Gateway traffic (optional) | TCP sessions, connection set-up, response and session times, refused, reset and closed sessions, retransmissions, and the expiry of the server certificate | HEAL Network Agent on the gateway server |
| Host | CPU, memory, disk, network and availability of each server | Component Agent host KPIs |

## How HEAL collects the data {#how-heal-collects-the-data}

-   **Processes, log patterns and ports.** The HEAL Component Agent runs on each core banking application server as a non-root user. At every collection interval (60 seconds by default) it reads the status of the configured processes and ports from the operating system, checks the configured log files for the agreed patterns, and sends the KPIs to HEAL over HTTPS.
-   **Message queues.** At the same interval, the Component Agent runs a HEAL script that reads the IPC message queues. The method depends on the server. See the table below.
-   **Transactions.** A log forwarder (HEAL's Log Forwarding Agent or Filebeat) on each server reads the agreed log files and sends new lines to HEAL. HEAL parses each line with the agreed log format and stores the logs for search. At every interval, HEAL's Log Metric Connector derives the transaction KPIs from the parsed logs.
-   **Gateway traffic (optional).** The HEAL Network Agent runs on the gateway server and captures the TCP traffic on the configured ports, up to the TCP header of each packet. It turns the traffic into KPIs every minute and passes them to the Component Agent, which sends them to HEAL.

**Note:** HEAL only reads process, queue, port, log and network information. It does not change the core banking configuration, queues or logs.

### Methods for the message queues {#methods-for-the-message-queues}

| Method | Servers | How it works |
| --- | --- | --- |
| Automatic discovery | Linux | The script finds the message queues on the server itself. There is no queue list to enter. |
| Queue list | HP-UX | The script reads the queues that you enter in Control Center, each with its name and key. |
| Queue status file | Linux or HP-UX | The core banking system writes the state of its queues to a text file. The script reads this file and finds the queues in it. |

## Prerequisites {#prerequisites}

### Access on each application server {#access-on-each-application-server}

-   The [Component Agent prerequisites](ca-guide-prerequisites.md).
-   An operating system user for HEAL (not root) that can run `ipcs` and has read permission on the message queues to monitor. `ipcs -q` shows the owner and the permissions of each queue.
-   For a queue status file: read permission for this user on the file.
-   Read permission for this user on the core banking log files and their directories, including rotated files.
-   For the Network Agent (optional): a Linux (x86-64) or HP-UX (Itanium) gateway server, and permission for the agent to capture packets on the network interface.

### Information to share {#information-to-share}

-   The application servers in scope: host name, IP address, operating system and version, and the core banking version.
-   The core banking server processes to monitor, with the expected number of instances of each.
-   The IPC message queues to monitor, with their normal depth where known. For HP-UX servers, also the key of each queue, as `ipcs -q` shows it.
-   For a queue status file: its path, and how often the file is updated.
-   The ports that the application listens on.
-   The log files to monitor: paths, file naming and rotation, a sample of each log and its format (fields and timestamp format), and the error or message patterns to look for.
-   For transaction monitoring: how a transaction appears in the logs (transaction ID, transaction type or channel, start and end time or response time) and the response codes, each marked as success, technical decline or business decline.
-   For the Network Agent (optional): the gateway server, its network interface and the ports to capture.

### Queue status file {#queue-status-file}

Only needed if HEAL reads the queues from a file. The file has one line for each queue, with these values in this order: queue name, messages, bytes, percentage of the queue in use, seconds since the last send, and seconds since the last receive. For example:

```text
QUEUE_1   12   4096   0.25   0000000004   0000000002
```

Each queue name must be unique in the file. The core banking system must update the file at least once in every collection interval. If the file has not changed, HEAL has no queue data for that interval.

### Network {#network}

-   Component Agent → HEAL HAProxy: 9998/TCP (HTTPS).
-   Log forwarder → HEAL log ingestion: port provided by HEAL.

## Setup {#setup}

1.  In HEAL Control Center, add the servers as host instances and the core banking application as a component instance of the core banking service.
2.  Create a Component Agent in Control Center for each application server and map it to the instances of that server. See [Configuring Agents](configuring-agents.md) and [Mapping Agents to Instances](mapping-agents-to-instances.md).
3.  Install the agent on each application server and start it. See [Installation of Component Agent](ca-guide-installation-of-component-agent.md) and [Configuration of Component Agent](ca-guide-configuration-of-component-agent.md).
4.  Add the process names, log patterns and ports as group values of the instance: **Setup &gt; Monitoring &gt; Services**, select the service, then **Configuration &gt; Instances**, select the instance and choose **Actions &gt; Group Values**.
5.  For the message queues, add an IPCQ component instance and map the Component Agent to it. See [Supporting IPCQ Component](supporting-ipcq-component.md). For a queue list, add each queue as a group value in the form `<queue name>,<queue key>`, for example `queue_1,0x02a5b6c`. The other two methods need no group values.
6.  Install the log forwarder on each server and point it to the agreed log files.
7.  HEAL configures log parsing and the transaction KPIs from the agreed log format and samples.
8.  Optional: install the HEAL Network Agent on the gateway server and configure the network interface and the ports to capture. See [Configuration of NetAgent](na-guide-configuration-of-netagent.md).
9.  Set the agreed static thresholds, for example for the messages waiting in each queue. HEAL's ML-based thresholds apply once HEAL has learnt the normal behaviour of each KPI.
10.  Check that the KPIs appear for the core banking service in HEAL, and that test alerts reach the agreed recipients.

**Note:** If Control Center does not list the queue KPIs that you need, ask your HEAL team to add them. They also provide the collection script and set the path of a queue status file.

## KPIs collected {#kpis-collected}

### Process KPIs per configured process (8) {#process-kpis-per-configured-process-8}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Process Running | `PROCESS_RUNNING` | Count | Number of running instances of the configured process. 0 means the process is down. |
| Process CPU Util | `PROC_CPU_UTIL` | Percentage | CPU used by the process, as a percentage. |
| Process Memory Util | `PROC_MEM_UTIL` | Percentage | Memory used by the process, as a percentage of total memory. |
| Process Physical Memory | `PROC_PHYSICAL_MEM` | Megabytes | Physical memory used by the process. |
| Process Thread Count | `PROC_THREAD_COUNT` | Count | Threads used by the process. |
| Process File Handles | `PROC_FILE_HANDLES` | Count | File handles opened by the process. |
| Total Process Count | `TOTAL_PROCESS_COUNT` | Count | Processes running on the server. |
| Total Defunct Processes | `TOTAL_DEFUNCT_PROCESSES` | Count | Defunct (zombie) processes on the server. |

Available for servers on AIX, HP-UX, Solaris, Red Hat Enterprise Linux, CentOS and SUSE Linux.

### Message queue KPIs (12) {#message-queue-kpis-12}

Which KPIs you get depends on the method:

-   **Automatic discovery (9):** Current Message Count, Time Since Last Send, Time Since Last Receive, and the 6 KPIs in the next table.
-   **Queue list (11):** all KPIs in this table except IPCQ Status.
-   **Queue status file (7):** Current Message Count, Current Bytes, Used, Free, Time Since Last Send, Time Since Last Receive and IPCQ Status.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Current Message Count | `IPCQ_CURRENT_COUNT` | Count | Messages currently in the queue. |
| Current Bytes | `IPCQ_CURRENT_BYTES` | Bytes | Bytes currently held by the messages in the queue. |
| Used | `IPCQ_CURRENT_USAGE` | Percentage | Queue space in use, as a percentage of the queue's maximum size. |
| Free | `IPCQ_CURRENT_FREE` | Percentage | Queue space free, as a percentage of the queue's maximum size. |
| Time Since Last Send | `IPCQ_SECS_SINCE_STIME` | Seconds | Seconds since a message was last sent to the queue. |
| Time Since Last Receive | `IPCQ_SECS_SINCE_RTIME` | Seconds | Seconds since a message was last read from the queue. |
| Queue key Value | `IPCSQ_KEY_VALUE` | Count | Properties of the queue, such as its creation time, maximum size, owner and permissions. |
| Availability | `IPCSQ_AVAIL` | Count | Availability of the configured IPC queue group. |
| Send Queue Stuck | `IPCQ_LAST_SEND_TIMESTAMP` | Seconds | Seconds since a message was last sent to the queue. A value of 0 means that the queue is stuck. |
| Receive Queue Stuck | `IPCQ_LAST_RECV_TIMESTAMP` | Seconds | Seconds since a message was last read from the queue. A value of 0 means that the queue is stuck. |
| Avg Message Size | `IPCQ_AVG_MSG_SIZE` | Bytes | Average size of the messages in the queue. |
| IPCQ Status | `QUEUE_STATUS` | Count | Health of the queue status file. 0: healthy. 1: not updated, and the process is not running. 2: not updated, but the process is running. 3: updated, but the same data repeats. |

### More message queue KPIs with automatic discovery (6) {#more-message-queue-kpis-with-automatic-discovery-6}

| Identifier | Description |
| --- | --- |
| `IPCQ_STATUS` | Health status of the queue. |
| `IPCQ_RECEIVE_DELAY` | Delay before messages are received from the queue. No value while the queue is idle. |
| `IPCQ_HWM` | Highest number of messages in the queue over the last hour. |
| `IPCQ_STUCK_COUNT` | Messages that have waited in the queue for more than 5 minutes. The real number can be higher. |
| `IPCQ_SECS_TO_FULL` | Seconds until the queue is full, at its current growth rate. No value while the queue is idle. |
| `IPCQ_ERRORS` | Problems found at each collection, such as a stalled queue, a full queue or a receiving process that no longer runs. |

### Log KPIs per configured log file and pattern (2) {#log-kpis-per-configured-log-file-and-pattern-2}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Pattern Found | `PATTERN_FOUND` | Count | Whether the configured pattern appears in the configured log file. |
| Pattern Count | `HP_UX_PATTERN_COUNT` | Count | Occurrences of the configured pattern in the configured log file. HP-UX servers only. |

### Port KPIs per configured port (1) {#port-kpis-per-configured-port-1}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Listen Status | `LISTEN_STATUS` | Count | Whether the configured port is in the LISTEN state. |

### Transaction KPIs per transaction type or channel (15) {#transaction-kpis-per-transaction-type-or-channel-15}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Volume | `TOTAL_VOLUME` | Count | Transactions in the interval. |
| Success | `SUCCESS_VOLUME` | Count | Successful transactions in the interval. |
| Response Time | `RESPONSE_TIME` | Milliseconds | Average response time of the transactions. |
| Response Time 90 Percentile | `RESPONSE_TIME_90.0_P` | Milliseconds | 90th percentile response time of the successful transactions. |
| Response Time 95 Percentile | `RESPONSE_TIME_95.0_P` | Milliseconds | 95th percentile response time of the successful transactions. |
| Response Time 99 Percentile | `RESPONSE_TIME_99.0_P` | Milliseconds | 99th percentile response time of the successful transactions. |
| Slow | `SLOW_VOLUME` | Count | Transactions slower than the agreed response time threshold. |
| Slow % | `SLOW_PERCENTAGE` | Percentage | Slow transactions as a percentage of all transactions. |
| Fail | `FAIL_VOLUME` | Count | Failed transactions in the interval. |
| Fail % | `FAIL_PERCENTAGE` | Percentage | Failed transactions as a percentage of all transactions. |
| Timeout | `TIMEOUT_VOLUME` | Count | Transactions that timed out. |
| Timeout % | `TIMEOUT_PERCENTAGE` | Percentage | Timed-out transactions as a percentage of all transactions. |
| Unknown | `UNKNOWN_VOLUME` | Count | Transactions whose status could not be determined. |
| TD | `Txn_TD` | Count | Transactions declined for technical reasons, such as a timeout or a system error. |
| BD | `Txn_BD` | Count | Transactions declined for business reasons, such as insufficient funds. |

The transaction KPI set also has 16 HTTP status code KPIs (for example `STATUS_CODE_500`). They apply to HTTP-based transactions.

### Decline KPIs per transaction type or channel (4) {#decline-kpis-per-transaction-type-or-channel-4}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Transaction Declines | `TECHNICAL_DECLINES_ERRORCODES` | Count | Technical declines, counted by the agreed technical decline response codes. |
| Business Declines | `BUSINESS_DECLINES_ERRORCODES` | Count | Business declines, counted by the agreed business decline response codes. |
| TD % | `TECHNICAL_DECLINES_PERCENTAGE` | Percentage | Technical declines as a percentage of all transactions. |
| BD % | `BUSINESS_DECLINES_PERCENTAGE` | Percentage | Business declines as a percentage of all transactions. |

### Gateway traffic KPIs from the HEAL Network Agent, optional (30) {#gateway-traffic-kpis-from-the-heal-network-agent-optional-30}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Total Sessions | `cbsg_totalSessionCount` | Count | The total number of sessions that are detected by the agent since agent startup. |
| Min Session Establish Time | `cbsg_minSessionEstTime` | Microseconds | Minimum time taken for completing the TCP connection establishment (SYN, SYN+ACK, ACK). |
| Max Session Establish Time | `cbsg_maxSessionEstTime` | Microseconds | Maximum time taken for completing the TCP connection establishment (SYN, SYN+ACK, ACK). |
| Avg Session Establish Time | `cbsg_avgSessionEstTime` | Microseconds | Average time taken for completing the TCP connection establishment (SYN, SYN+ACK, ACK). |
| Refused Sessions | `cbsg_refusedSessionCount` | Count | The total number of sessions that have been refused by server or client. |
| Refused By Server Sessions | `cbsg_refusedByServerSessionCount` | Count | The total number of sessions that have been refused by server. |
| Refused By Client Sessions | `cbsg_refusedByClientSessionCount` | Count | The total number of sessions that have been refused by client. |
| Reset Sessions | `cbsg_resetSessionCount` | Count | The total number of sessions that have been reset by the server or client. |
| Reset By Server Sessions | `cbsg_resetByServerSessionCount` | Count | The total number of sessions that have been reset by the server. |
| Reset By Client Sessions | `cbsg_resetByClientSessionCount` | Count | The total number of sessions that have been reset by the client. |
| Closed Sessions | `cbsg_closedSessionCount` | Count | The total number of sessions that have been closed or terminated normally by either the client or the server. |
| Closed By Server Sessions | `cbsg_closedByServerSessionCount` | Count | The number of sessions that have been closed or terminated by the server. |
| Closed By Client Sessions | `cbsg_closedByClientSessionCount` | Count | The number of sessions that have been closed or terminated by the client. |
| Incomplete Sessions | `cbsg_incompleteSessionCount` | Count | The number of sessions that have started but were not completed successfully. |
| Min Session Life Time | `cbsg_minSessionLifeTime` | Microseconds | The shortest duration for which TCP connections have remained active before being closed or terminated. |
| Max Session Life Time | `cbsg_maxSessionLifeTime` | Microseconds | The longest duration for which TCP connections have remained active before being closed or terminated. |
| Avg Session Life Time | `cbsg_avgSessionLifeTime` | Microseconds | The average duration for which TCP connections have remained active before being closed or terminated. |
| Tx Bytes | `cbsg_txBytes` | Bytes | The total amount of data transmitted from the server over a specific period. |
| Rx Bytes | `cbsg_rxBytes` | Bytes | The total amount of data received by the server over a specific period. |
| Current Sessions | `cbsg_currentSessionCount` | Count | The total number of active sessions that are currently being handled by the server. |
| Min Session Response Time | `cbsg_minSessionResTime` | Microseconds | The minimum time taken to respond to a request. This may be inaccurate if TCP server handles requests/responses asynchronously. |
| Max Session Response Time | `cbsg_maxSessionResTime` | Microseconds | The maximum time taken to respond to a request. This may be inaccurate if TCP server handles requests/responses asynchronously. |
| Avg Session Response Time | `cbsg_avgSessionResTime` | Microseconds | The average time taken to respond to a request. This may be inaccurate if TCP server handles requests/responses asynchronously. |
| Duplicate Packets Transmitted | `cbsg_dupTxCount` | Count | Number of packets that were sent from server to client after the client's acknowledgement. |
| Duplicate Packets Received | `cbsg_dupRxCount` | Count | Number of packets that were sent from client to server after the server's acknowledgement. |
| Retransmitted Sent Packets | `cbsg_retransTxCount` | Count | Number of packets that were sent from server to client before the client's acknowledgement. |
| Retransmitted Received Packets | `cbsg_retransRxCount` | Count | Number of packets that were sent from client to server before the server's acknowledgement. |
| Duplicate Data Transmitted | `cbsg_dupTxBytes` | Bytes | Number of bytes that were sent from server to client after the client's acknowledgement. |
| Duplicate Data Received | `cbsg_dupRxBytes` | Bytes | Number of bytes that were sent from client to server after the server's acknowledgement. |
| Certificate Expiry Days | `CERTIFICATE_EXPIRY_DAYS` | Count | Indicates the number of days remaining until the server certificate expires. |

## Related documentation {#related-documentation}

-   [Component Agent — Prerequisites](ca-guide-prerequisites.md)
-   [Installation of Component Agent](ca-guide-installation-of-component-agent.md)
-   [Editing Group Values](editing-group-values.md)
-   [Supporting IPCQ Component](supporting-ipcq-component.md)
-   [Log Monitoring Overview](heal-apm-log-monitoring.md)
-   [Transaction Declines KPI reference](csv-kpi-reference-transactiondeclines.md)
-   [NetAgent Guide — Prerequisites](na-guide-prerequisites.md)
-   [Configuration of NetAgent](na-guide-configuration-of-netagent.md)
-   [CBS Gateway KPI reference](csv-kpi-reference-cbs-gateway.md)
