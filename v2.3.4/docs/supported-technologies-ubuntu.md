---
title: "Ubuntu"
description: "HEAL host monitoring support for Ubuntu 16 and above."
reading_time: 6
updated: "Sep 3, 2026"
updated_iso: "2026-09-03T07:44:29.593Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "9c2579c5-f3b6-503c-a05c-d238dd4d501a"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| Host | Ubuntu | 16 and above |

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| Ubuntu | CPU Util | CPU\_UTIL | Percentage of cpu utilizied by the process | Percentage |
| Ubuntu | Memory Util | MEM\_UTIL | The percentage of memory utilization on the system. | Percentage |
| Ubuntu | Disk IO Read | DISK\_IOREAD | System input/output (I/O) devices (physical and logical) that are loaded. It also generates reports that can be used to change system configuration to better balance the I/O load between file systems physical volumes and adapters. | Kilobytes |
| Ubuntu | Disk IO Write | DISK\_IOWRITE | System input/output (I/O) devices (physical and logical) that are loaded. It also generates reports that can be used to change system configuration to better balance the I/O load between file systems physical volumes and adapters. | Kilobytes |
| Ubuntu | Load Average | LOAD\_AVERAGE | The load average represents the average system load over a period of time. | Count |
| Ubuntu | CPU Busy | CPU\_BUSY | Percentage of CPU time used by user-level processes. | Percentage |
| Ubuntu | CPU IO Wait | CPU\_IOWAIT | Percentage of CPU time spent waiting for input/output operations. | Percentage |
| Ubuntu | CTX Switches | CTX\_SWITCHES | The number of times the operating system switched from one task to another. | Count |
| Ubuntu | RPS | RPS | The number of read requests that were issued to the device per second | Count |
| Ubuntu | WPS | WPS | The number of write requests that were issued to the device per second | Count |
| Ubuntu | Disk Kbrps | DISK\_KBRPS | Indicate the amount of data read from the device expressed in kilobytes per second | Kilobytes |
| Ubuntu | Disk Kbwps | DISK\_KBWPS | Indicate the amount of data written to the device expressed in kilobytes per second. | Kilobytes |
| Ubuntu | SVC Time | SVCTIME | The average time it takes for a service call to complete. | Milliseconds |
| Ubuntu | Wait QLen | WAIT\_Q\_LEN | The average queue length of the requests that were issued to the device. | Count |
| Ubuntu | Device Busy | DEVICE\_BUSY | Percentage of CPU time during which I/O requests were issued to the device | Percentage |
| Ubuntu | File Handles | FILE\_HANDLES | Number of total file handles in the system | Count |
| Ubuntu | Total Size Host (MB) | TOTAL\_SIZE\_MB | The total size of the hosts disk in megabytes. | Megabytes |
| Ubuntu | Available Size Host (MB) | AVAIL\_SIZE\_MB | Refers to the amount of available memory in megabytes on the host system. | Megabytes |
| Ubuntu | Used Size Host (MB) | USED\_SIZE\_MB | The amount of used disk space on the host in megabytes. | Megabytes |
| Ubuntu | Packets Received | PACKETS\_RCVD | The number of network packets received. | Count |
| Ubuntu | Packets Sent | PACKETS\_SENT | The number of network packets sent. | Count |
| Ubuntu | Packets Dropped | PACKETS\_DROPPED | The number of network packets dropped. | Count |
| Ubuntu | Process CPU Util | PROC\_CPU\_UTIL | Percentage of cpu utilizied by the process | Percentage |
| Ubuntu | Process Memory Util | PROC\_MEM\_UTIL | Percentage of mem utilizied by the process | Percentage |
| Ubuntu | Process Thread Count | PROC\_THREAD\_COUNT | Number of threads used by the process | Count |
| Ubuntu | Process File Handles | PROC\_FILE\_HANDLES | Number of file handles opened by the process | Count |
| Ubuntu | Process Physical Memory | PROC\_PHYSICAL\_MEM | Physical memory used by the process | Megabytes |
| Ubuntu | Run Queue Length | RUN\_QUEUE\_LENGTH | The number of processes waiting for run time. | Count |
| Ubuntu | Swap Memory Util | SWAP\_MEM\_UTIL | Percentage of swap memory in use on the system. | Percentage |
| Ubuntu | Total Defunct Processes | TOTAL\_DEFUNCT\_PROCESSES | Total number of zombie processes at current time | Count |
| Ubuntu | Total Process Count | TOTAL\_PROCESS\_COUNT | Total number of running processes at current time | Count |
| Ubuntu | Established | ESTABLISHED | Number of established connections for a given port | Count |
| Ubuntu | Close Wait | CLOSE\_WAIT | Number of close\_wait connections for a given port | Count |
| Ubuntu | Sync Sent | SYN\_SENT | Number of sync sent connections for a given port | Count |
| Ubuntu | Time Wait | TIME\_WAIT | Number of time\_wait connections for a given port | Count |
| Ubuntu | Fin Wait | FIN\_WAIT | Number of fin\_wait connections for a given port | Count |
| Ubuntu | Uptime Days | UPTIME\_DAYS | Number of days since the machine is running | Count |
| Ubuntu | System Properties | SYSTEM\_KEY\_VALUE | Properties of the system. | Text |
| Ubuntu | Mount Point | MOUNT\_POINT | KPI shows mount point and its partitions | Text |
| Ubuntu | Mount Permission | MOUNT\_PERMISSIONS | KPI shows all the mount point permissions | Text |
| Ubuntu | Key Value | KEY\_VALUE | Modification status of the Key Value pairs in the configured file | Text |
| Ubuntu | File Watch | FILE\_WATCH | Monitors file changes in a directory or a specific file. | Text |
| Ubuntu | Sync Receive | SYN\_RCVD | Number of synchronously received messages. | Count |
| Ubuntu | Used Size Percentage | USED\_SIZE\_PER | The percentage of used disk space on the system. | Percentage |
| Ubuntu | Write Latency | WriteLatency | The time taken for a write operation to be completed on a disk | Milliseconds |
| Ubuntu | Read Latency | ReadLatency | The time taken for a read operation to be completed on a disk | Milliseconds |
| Ubuntu | Inbound Established | INBOUND\_ESTABLISHED | the number of established incoming network connections. | Count |
| Ubuntu | Inbound Close Wait | INBOUND\_CLOSE\_WAIT | the number of incoming connections in the CLOSE\_WAIT state waiting for the application to close them. | Count |
| Ubuntu | Inbound Syn Sent | INBOUND\_SYN\_SENT | the number of incoming network connections in the SYN\_SENT state. | Count |
| Ubuntu | Inbound Syn Received | INBOUND\_SYN\_RCVD | the number of incoming network connections in the SYN\_RECEIVED state. | Count |
| Ubuntu | Inbound Time Wait | INBOUND\_TIME\_WAIT | the number of incoming connections in the TIME\_WAIT state waiting to terminate. | Count |
| Ubuntu | Inbound Fin Wait | INBOUND\_FIN\_WAIT | the number of incoming connections in the FIN\_WAIT state waiting for the other end to close the connection. | Count |
| Ubuntu | Outbound Established | OUTBOUND\_ESTABLISHED | The number of outbound network connections that are in the ESTABLISHED" state" | Count |
| Ubuntu | Outbound Close Wait | OUTBOUND\_CLOSE\_WAIT | The number of outbound network connections that are in the CLOSE\_WAIT" state" | Count |
| Ubuntu | Outbound Syn Sent | OUTBOUND\_SYN\_SENT | The number of outbound network connections that are in the SYN\_WAIT" state" | Count |
| Ubuntu | Outbound Syn Received | OUTBOUND\_SYN\_RCVD | The number of outbound network connections that are in the SYN\_RCVD" state" | Count |
| Ubuntu | Outbound Time Wait | OUTBOUND\_TIME\_WAIT | The number of outbound network connections that are in the TIME\_WAIT" state" | Count |
| Ubuntu | Outbound Fin Wait | OUTBOUND\_FIN\_WAIT | The number of outbound network connections that are in the FIN\_WAIT" state" | Count |
| Ubuntu | Packet Loss | PacketLoss | Packet loss count on ping | Percentage |
| Ubuntu | Round Trip Time | RTT\_AVG | The total time it takes for a client to send a request and receive a response from a server. | Milliseconds |
| Ubuntu | Memory Pressure | MEM\_PRESSURE | the current memory pressure on the software. | Count |
| Ubuntu | Host Availability | HEAL\_HOST\_AVAILABILITY | Percentage of time a heal host was available in the specified time frame. | Count |
| Ubuntu | Fan Speed | FAN\_SPEED | The percent of maximum speed that the devices fan is currently intended to run at. | Percentage |
| Ubuntu | FB Used Memory | FB\_MEMORY\_USED | Reports the amount of memory used by the FileBeat tool. | Megabytes |
| Ubuntu | FB Free Memory | FB\_MEMORY\_FREE | Reports the amount of free memory available to the FileBeat tool. | Megabytes |
| Ubuntu | BAR1 Memory Used | BAR1\_MEMORY\_USED | The amount of memory used by BAR1 in the system. | Megabytes |
| Ubuntu | BAR1 Memory Free | BAR1\_MEMORY\_FREE | The amount of free memory available to BAR1 in the system. | Megabytes |
| Ubuntu | GPU Utilization | GPU\_UTILIZATION | Percent of time over the past sample period during which one or more kernels was executing on the GPU | Percentage |
| Ubuntu | Memory Utilization | MEMORY\_UTILIZATION | Percent of time over the past sample period during which global (device) memory was being read or written | Percentage |
| Ubuntu | GPU Temperature | GPU\_TEMPERATURE | Readings from temperature sensors on the board | Celsius |
| Ubuntu | Power Draw | POWER\_DRAW | 'The last measured power draw for the entire board, in watts' | Watt |
| Ubuntu | Uptime | UPTIME\_SECONDS | the total uptime of a system | Seconds |
| Ubuntu | Communication Status | COMM\_STATUS | The status of communication between nodes in a cluster. | Count |
| Ubuntu | Total Sessions | tcp\_server\_totalSessionCount | The total number of sessions that are detected by the agent since agent startup | Count |
| Ubuntu | Min Session Establishment Time | tcp\_server\_minSessionEstTime | Minimum time taken for completing the TCP connection establishment (SYN, SYN+ACK, ACK) | Microseconds |
| Ubuntu | Max Session Establishment Time | tcp\_server\_maxSessionEstTime | Maximum time taken for completing the TCP connection establishment (SYN, SYN+ACK, ACK) | Microseconds |
| Ubuntu | Avg Session Establishment Time | tcp\_server\_avgSessionEstTime | Average time taken for completing the TCP connection establishment (SYN, SYN+ACK, ACK) | Microseconds |
| Ubuntu | Refused Sessions | tcp\_server\_refusedSessionCount | The total number of sessions that have been refused by server or client. | Count |
| Ubuntu | Sessions Refused By Server | tcp\_server\_refusedByServerSessionCount | The total number of sessions that have been refused by server. | Count |
| Ubuntu | Sessions Refused By Client | tcp\_server\_refusedByClientSessionCount | The total number of sessions that have been refused by client. | Count |
| Ubuntu | Reset Sessions | tcp\_server\_resetSessionCount | The total number of sessions that have been reset by the server or client. | Count |
| Ubuntu | Sessions Reset By Server | tcp\_server\_resetByServerSessionCount | The total number of sessions that have been reset by the server. | Count |
| Ubuntu | Sessions Reset By Client | tcp\_server\_resetByClientSessionCount | The total number of sessions that have been reset by the client. | Count |
| Ubuntu | Closed Sessions | tcp\_server\_closedSessionCount | The total number of sessions that have been closed or terminated normally by either the client or the server. | Count |
| Ubuntu | Sessions Closed By Server | tcp\_server\_closedByServerSessionCount | The number of sessions that have been closed or terminated by the server. | Count |
| Ubuntu | Sessions Closed By Client | tcp\_server\_closedByClientSessionCount | The number of sessions that have been closed or terminated by the client. | Count |
| Ubuntu | Incomplete Sessions | tcp\_server\_incompleteSessionCount | The number of sessions that have started but were not completed successfully. | Count |
| Ubuntu | Min Session Life Time | tcp\_server\_minSessionLifeTime | Minimum life time of TCP connections | Microseconds |
| Ubuntu | Max Session Life Time | tcp\_server\_maxSessionLifeTime | Maximum life time of TCP connections | Microseconds |
| Ubuntu | Avg Session Life Time | tcp\_server\_avgSessionLifeTime | Average life time of TCP connections | Microseconds |
| Ubuntu | Tx Bytes | tcp\_server\_txBytes | The total amount of data transmitted from the server over a specific period. | Bytes |
| Ubuntu | Rx Bytes | tcp\_server\_rxBytes | The total amount of data received by the server over a specific period. | Bytes |
| Ubuntu | Current Sessions | tcp\_server\_currentSessionCount | The total number of active sessions that are currently being handled by the server. | Count |
| Ubuntu | Disk Inode Util | DISK\_INODE\_UTIL | The percentage of Disk inode utilization for the file system. | Count |
| Ubuntu | Min Session Response Time | tcp\_server\_minSessionResTime | The minimum time taken to respond to a request. This may be inaccurate if TCP server handles requests/responses asynchronously. | Microseconds |
| Ubuntu | Max Session Response Time | tcp\_server\_maxSessionResTime | The maximum time taken to respond to a request. This may be inaccurate if TCP server handles requests/responses asynchronously. | Microseconds |
| Ubuntu | Avg Session Response Time | tcp\_server\_avgSessionResTime | The average time taken to respond to a request. This may be inaccurate if TCP server handles requests/responses asynchronously. | Microseconds |
| Ubuntu | File Update Status | FILE\_UPDATE\_STATUS | It indicates whether the configured file has been modified within the last 5 minutes | Count |
| Ubuntu | Folder Based File Update Status | FOLDER\_BASED\_FILE\_UPDATE\_STATUS | It indicates whether the configured file has been modified within the last 5 minutes | Count |
| Ubuntu | Last Ack | LAST\_ACK | Total number of TCP connections in the LAST\_ACK state | Count |
| Ubuntu | Certificate Expiry Days | CERTIFICATE\_EXPIRY\_DAYS | Indicates the number of days remaining until the server certificate expires. | Count |

## Related documentation {#related-documentation}

-   [Supported technology](supported-technologies-ubuntu.md)
