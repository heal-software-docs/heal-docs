---
title: "CentOS"
description: "Supported CentOS host versions and related monitoring documentation."
reading_time: 7
updated: "Sep 3, 2026"
updated_iso: "2026-09-03T07:44:29.159Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "2d06a7c4-9d91-55e5-b94b-46faae92202c"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| Host | CentOS | 6.x, 7.x and above |

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| CentOS | CPU Util | CPU\_UTIL | Percentage of cpu utilizied by the process | Percentage |
| CentOS | Memory Util | MEM\_UTIL | The percentage of memory utilization on the system. | Percentage |
| CentOS | Disk IO Read | DISK\_IOREAD | System input/output (I/O) devices (physical and logical) that are loaded. It also generates reports that can be used to change system configuration to better balance the I/O load between file systems physical volumes and adapters. | Kilobytes |
| CentOS | Disk IO Write | DISK\_IOWRITE | System input/output (I/O) devices (physical and logical) that are loaded. It also generates reports that can be used to change system configuration to better balance the I/O load between file systems physical volumes and adapters. | Kilobytes |
| CentOS | Load Average | LOAD\_AVERAGE | The load average represents the average system load over a period of time. | Count |
| CentOS | CPU Busy | CPU\_BUSY | Percentage of CPU time used by user-level processes. | Percentage |
| CentOS | CPU IO Wait | CPU\_IOWAIT | Percentage of CPU time spent waiting for input/output operations. | Percentage |
| CentOS | CTX Switches | CTX\_SWITCHES | The number of times the operating system switched from one task to another. | Count |
| CentOS | RPS | RPS | The number of read requests that were issued to the device per second | Count |
| CentOS | WPS | WPS | The number of write requests that were issued to the device per second | Count |
| CentOS | Disk Kbrps | DISK\_KBRPS | Indicate the amount of data read from the device expressed in kilobytes per second | Kilobytes |
| CentOS | Disk Kbwps | DISK\_KBWPS | Indicate the amount of data written to the device expressed in kilobytes per second. | Kilobytes |
| CentOS | SVC Time | SVCTIME | The average time it takes for a service call to complete. | Milliseconds |
| CentOS | Wait QLen | WAIT\_Q\_LEN | The average queue length of the requests that were issued to the device. | Count |
| CentOS | Device Busy | DEVICE\_BUSY | Percentage of CPU time during which I/O requests were issued to the device | Percentage |
| CentOS | File Handles | FILE\_HANDLES | Number of total file handles in the system | Count |
| CentOS | Total Size Host (MB) | TOTAL\_SIZE\_MB | The total size of the hosts disk in megabytes. | Megabytes |
| CentOS | Available Size Host (MB) | AVAIL\_SIZE\_MB | Refers to the amount of available memory in megabytes on the host system. | Megabytes |
| CentOS | Used Size Host (MB) | USED\_SIZE\_MB | The amount of used disk space on the host in megabytes. | Megabytes |
| CentOS | Packets Received | PACKETS\_RCVD | The number of network packets received. | Count |
| CentOS | Packets Sent | PACKETS\_SENT | The number of network packets sent. | Count |
| CentOS | Packets Dropped | PACKETS\_DROPPED | The number of network packets dropped. | Count |
| CentOS | Process CPU Util | PROC\_CPU\_UTIL | Percentage of cpu utilizied by the process | Percentage |
| CentOS | Process Memory Util | PROC\_MEM\_UTIL | Percentage of mem utilizied by the process | Percentage |
| CentOS | Process Thread Count | PROC\_THREAD\_COUNT | Number of threads used by the process | Count |
| CentOS | Process File Handles | PROC\_FILE\_HANDLES | Number of file handles opened by the process | Count |
| CentOS | Process Physical Memory | PROC\_PHYSICAL\_MEM | Physical memory used by the process | Megabytes |
| CentOS | Run Queue Length | RUN\_QUEUE\_LENGTH | The number of processes waiting for run time. | Count |
| CentOS | Swap Memory Util | SWAP\_MEM\_UTIL | Percentage of swap memory in use on the system. | Percentage |
| CentOS | Total Defunct Processes | TOTAL\_DEFUNCT\_PROCESSES | Total number of zombie processes at current time | Count |
| CentOS | Total Process Count | TOTAL\_PROCESS\_COUNT | Total number of running processes at current time | Count |
| CentOS | Established | ESTABLISHED | Number of established connections for a given port | Count |
| CentOS | Close Wait | CLOSE\_WAIT | Number of close\_wait connections for a given port | Count |
| CentOS | Sync Sent | SYN\_SENT | Number of sync sent connections for a given port | Count |
| CentOS | Time Wait | TIME\_WAIT | Number of time\_wait connections for a given port | Count |
| CentOS | Fin Wait | FIN\_WAIT | Number of fin\_wait connections for a given port | Count |
| CentOS | Uptime Days | UPTIME\_DAYS | Number of days since the machine is running | Count |
| CentOS | System Properties | SYSTEM\_KEY\_VALUE | Properties of the system. | Text |
| CentOS | Mount Point | MOUNT\_POINT | KPI shows mount point and its partitions | Text |
| CentOS | Mount Permission | MOUNT\_PERMISSIONS | KPI shows all the mount point permissions | Text |
| CentOS | Key Value | KEY\_VALUE | Modification status of the Key Value pairs in the configured file | Text |
| CentOS | File Watch | FILE\_WATCH | Monitors file changes in a directory or a specific file. | Text |
| CentOS | Communication Status | COMM\_STATUS | The status of communication between nodes in a cluster. | Count |
| CentOS | Modified Status | MODIFIED\_STATUS | File modified status in last interval | Count |
| CentOS | Exists | EXISTS | indicates whether a particular object exists or not. | Count |
| CentOS | Pattern Found | PATTERN\_FOUND | Pattern availability in the given file | Count |
| CentOS | Process Running | PROCESS\_RUNNING | The number of processes currently running in the system. | Count |
| CentOS | Ping Status | PING\_STATUS | IP availability based on ping | Count |
| CentOS | Cluster Status | CLUSTER\_STATUS | the current state of the cluster (e.g. up down syncing). | Count |
| CentOS | Established Status | ESTABLISHED\_STATUS | It indicates the current status of established connections. | Count |
| CentOS | Listen Status | LISTEN\_STATUS | Listen status of a port | Count |
| CentOS | Sync Receive | SYN\_RCVD | Number of synchronously received messages. | Count |
| CentOS | Used Size Percentage | USED\_SIZE\_PER | The percentage of used disk space on the system. | Percentage |
| CentOS | Write Latency | WriteLatency | The time taken for a write operation to be completed on a disk | Milliseconds |
| CentOS | Read Latency | ReadLatency | The time taken for a read operation to be completed on a disk | Milliseconds |
| CentOS | Inbound Established | INBOUND\_ESTABLISHED | the number of established incoming network connections. | Count |
| CentOS | Inbound Close Wait | INBOUND\_CLOSE\_WAIT | the number of incoming connections in the CLOSE\_WAIT state waiting for the application to close them. | Count |
| CentOS | Inbound Syn Sent | INBOUND\_SYN\_SENT | the number of incoming network connections in the SYN\_SENT state. | Count |
| CentOS | Inbound Syn Received | INBOUND\_SYN\_RCVD | the number of incoming network connections in the SYN\_RECEIVED state. | Count |
| CentOS | Inbound Time Wait | INBOUND\_TIME\_WAIT | the number of incoming connections in the TIME\_WAIT state waiting to terminate. | Count |
| CentOS | Inbound Fin Wait | INBOUND\_FIN\_WAIT | the number of incoming connections in the FIN\_WAIT state waiting for the other end to close the connection. | Count |
| CentOS | Outbound Established | OUTBOUND\_ESTABLISHED | The number of outbound network connections that are in the ESTABLISHED" state" | Count |
| CentOS | Outbound Close Wait | OUTBOUND\_CLOSE\_WAIT | The number of outbound network connections that are in the CLOSE\_WAIT" state" | Count |
| CentOS | Outbound Syn Sent | OUTBOUND\_SYN\_SENT | The number of outbound network connections that are in the SYN\_WAIT" state" | Count |
| CentOS | Outbound Syn Received | OUTBOUND\_SYN\_RCVD | The number of outbound network connections that are in the SYN\_RCVD" state" | Count |
| CentOS | Outbound Time Wait | OUTBOUND\_TIME\_WAIT | The number of outbound network connections that are in the TIME\_WAIT" state" | Count |
| CentOS | Outbound Fin Wait | OUTBOUND\_FIN\_WAIT | The number of outbound network connections that are in the FIN\_WAIT" state" | Count |
| CentOS | Packet Loss | PacketLoss | Packet loss count on ping | Percentage |
| CentOS | Round Trip Time | RTT\_AVG | The total time it takes for a client to send a request and receive a response from a server. | Milliseconds |
| CentOS | Memory Pressure | MEM\_PRESSURE | the current memory pressure on the software. | Count |
| CentOS | Packets Errors | PACKETS\_ERROR | Number of data packets Errors | Count |
| CentOS | Packets Receive Errors | PACKETS\_RCVD\_ERROR | Number of data packets received errors | Count |
| CentOS | Packets Sent Errors | PACKET\_SENT\_ERROR | Number of data packets sent errors | Count |
| CentOS | Packets Maximum Transmission | PACKET\_MAX\_TRANS | Maximum transmission unit | Count |
| CentOS | Host Availability | HEAL\_HOST\_AVAILABILITY | Percentage of time a heal host was available in the specified time frame. | Count |
| CentOS | TLS Details | TLS\_DETAILS | 'This KPI fetches TLS Security related informations such as TLS Status, TLS Version, TLS Cert Type, TLS Weak Ciphers on port by port basis.' | Count |
| CentOS | TLS Status | TLS\_ENABLED | This KPI fetches TLS Security Certificate availability on port by port basis. | Count |
| CentOS | TLS Cert Expiry Days | TLS\_CERT\_EXPIRY | This KPI fetches TLS Certificate Expiry Information on port by port basis. | Count |
| CentOS | Docker Stat CPU Perc | Docker\_Stat\_CPU\_Perc | To determine the current CPU utilization in Percentage of each Docker/Podman Container | Percentage |
| CentOS | Docker Stat MEM Perc | Docker\_Stat\_MEM\_Perc | To determine the current Memory utilization in Percentage of each Docker/Podman Container | Percentage |
| CentOS | SERVICE STATUS | SERVICE\_STATUS | To determine the service status of the given service. | Count |
| CentOS | Component Properties | Component\_Properties | The properties of a component such as its version and configuration. | Text |
| CentOS | Log Size Status | LOG\_SIZE\_STATUS | To determine if the current log folder size is more than the size it is defined in consul keys. | Count |
| CentOS | Uptime | UPTIME\_SECONDS | the total uptime of a system | Seconds |
| CentOS | Total Sessions | tcp\_server\_totalSessionCount | The total number of sessions that are detected by the agent since agent startup | Count |
| CentOS | Min Session Establishment Time | tcp\_server\_minSessionEstTime | Minimum time taken for completing the TCP connection establishment (SYN, SYN+ACK, ACK) | Microseconds |
| CentOS | Max Session Establishment Time | tcp\_server\_maxSessionEstTime | Maximum time taken for completing the TCP connection establishment (SYN, SYN+ACK, ACK) | Microseconds |
| CentOS | Avg Session Establishment Time | tcp\_server\_avgSessionEstTime | Average time taken for completing the TCP connection establishment (SYN, SYN+ACK, ACK) | Microseconds |
| CentOS | Refused Sessions | tcp\_server\_refusedSessionCount | The total number of sessions that have been refused by server or client. | Count |
| CentOS | Sessions Refused By Server | tcp\_server\_refusedByServerSessionCount | The total number of sessions that have been refused by server. | Count |
| CentOS | Sessions Refused By Client | tcp\_server\_refusedByClientSessionCount | The total number of sessions that have been refused by client. | Count |
| CentOS | Reset Sessions | tcp\_server\_resetSessionCount | The total number of sessions that have been reset by the server or client. | Count |
| CentOS | Sessions Reset By Server | tcp\_server\_resetByServerSessionCount | The total number of sessions that have been reset by the server. | Count |
| CentOS | Sessions Reset By Client | tcp\_server\_resetByClientSessionCount | The total number of sessions that have been reset by the client. | Count |
| CentOS | Closed Sessions | tcp\_server\_closedSessionCount | The total number of sessions that have been closed or terminated normally by either the client or the server. | Count |
| CentOS | Sessions Closed By Server | tcp\_server\_closedByServerSessionCount | The number of sessions that have been closed or terminated by the server. | Count |
| CentOS | Sessions Closed By Client | tcp\_server\_closedByClientSessionCount | The number of sessions that have been closed or terminated by the client. | Count |
| CentOS | Incomplete Sessions | tcp\_server\_incompleteSessionCount | The number of sessions that have started but were not completed successfully. | Count |
| CentOS | Min Session Life Time | tcp\_server\_minSessionLifeTime | Minimum life time of TCP connections | Microseconds |
| CentOS | Max Session Life Time | tcp\_server\_maxSessionLifeTime | Maximum life time of TCP connections | Microseconds |
| CentOS | Avg Session Life Time | tcp\_server\_avgSessionLifeTime | Average life time of TCP connections | Microseconds |
| CentOS | Tx Bytes | tcp\_server\_txBytes | The total amount of data transmitted from the server over a specific period. | Bytes |
| CentOS | Rx Bytes | tcp\_server\_rxBytes | The total amount of data received by the server over a specific period. | Bytes |
| CentOS | Current Sessions | tcp\_server\_currentSessionCount | The total number of active sessions that are currently being handled by the server. | Count |
| CentOS | Disk Inode Util | DISK\_INODE\_UTIL | The percentage of Disk inode utilization for the file system. | Count |
| CentOS | Min Session Response Time | tcp\_server\_minSessionResTime | The minimum time taken to respond to a request. This may be inaccurate if TCP server handles requests/responses asynchronously. | Microseconds |
| CentOS | Max Session Response Time | tcp\_server\_maxSessionResTime | The maximum time taken to respond to a request. This may be inaccurate if TCP server handles requests/responses asynchronously. | Microseconds |
| CentOS | Avg Session Response Time | tcp\_server\_avgSessionResTime | The average time taken to respond to a request. This may be inaccurate if TCP server handles requests/responses asynchronously. | Microseconds |
| CentOS | File Update Status | FILE\_UPDATE\_STATUS | It indicates whether the configured file has been modified within the last 5 minutes | Count |
| CentOS | Folder Based File Update Status | FOLDER\_BASED\_FILE\_UPDATE\_STATUS | It indicates whether the configured file has been modified within the last 5 minutes | Count |
| CentOS | Last Ack | LAST\_ACK | Total number of TCP connections in the LAST\_ACK state | Count |
| CentOS | Certificate Expiry Days | CERTIFICATE\_EXPIRY\_DAYS | Indicates the number of days remaining until the server certificate expires. | Count |

## Related documentation {#related-documentation}

-   [Prerequisites and installation](operating-system-host-prerequisites.md)
-   [Supported technology](supported-technologies-centos.md)
