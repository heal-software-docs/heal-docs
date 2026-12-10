---
title: "RHEL"
description: "Supported RHEL host versions and related monitoring documentation."
reading_time: 7
updated: "Oct 26, 2026"
updated_iso: "2026-10-26T06:23:22.544Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "fb2f3cd7-0165-4200-959b-edcac8744ec1"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| Host | RHEL | 6.x and above |

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| RHEL | CPU Util | CPU\_UTIL | Percentage of cpu utilizied by the process | Percentage |
| RHEL | Memory Util | MEM\_UTIL | The percentage of memory utilization on the system. | Percentage |
| RHEL | Disk IO Read | DISK\_IOREAD | System input/output (I/O) devices (physical and logical) that are loaded. It also generates reports that can be used to change system configuration to better balance the I/O load between file systems physical volumes and adapters. | Kilobytes |
| RHEL | Disk IO Write | DISK\_IOWRITE | System input/output (I/O) devices (physical and logical) that are loaded. It also generates reports that can be used to change system configuration to better balance the I/O load between file systems physical volumes and adapters. | Kilobytes |
| RHEL | Load Average | LOAD\_AVERAGE | The load average represents the average system load over a period of time. | Count |
| RHEL | CPU Busy | CPU\_BUSY | Percentage of CPU time used by user-level processes. | Percentage |
| RHEL | CPU IO Wait | CPU\_IOWAIT | Percentage of CPU time spent waiting for input/output operations. | Percentage |
| RHEL | Physical Core | PHYSICAL\_CORE\_COUNT | Total number of physical CPU cores available on the host server. It represents the actual processing cores provided by the physical CPU hardware. | Count |
| RHEL | Virtual Core | VIRTUAL\_CORE\_COUNT | Total number of virtual CPU cores (vCPUs) allocated or assigned to the host or virtualized environment for processing workloads. | Count |
| RHEL | Total Compute Power | TOTAL\_COMPUTE\_POWER | Total CPU processing capacity available on the host, representing the aggregate computational resources provided by its CPU cores. The value depends on the measurement method and may be expressed as a normalized capacity or benchmark-based score. | Count |
| RHEL | CTX Switches | CTX\_SWITCHES | The number of times the operating system switched from one task to another. | Count |
| RHEL | RPS | RPS | The number of read requests that were issued to the device per second | Count |
| RHEL | WPS | WPS | The number of write requests that were issued to the device per second | Count |
| RHEL | Disk Kbrps | DISK\_KBRPS | Indicate the amount of data read from the device expressed in kilobytes per second | Kilobytes |
| RHEL | Disk Kbwps | DISK\_KBWPS | Indicate the amount of data written to the device expressed in kilobytes per second. | Kilobytes |
| RHEL | SVC Time | SVCTIME | The average time it takes for a service call to complete. | Milliseconds |
| RHEL | Wait QLen | WAIT\_Q\_LEN | The average queue length of the requests that were issued to the device. | Count |
| RHEL | Device Busy | DEVICE\_BUSY | Percentage of CPU time during which I/O requests were issued to the device | Percentage |
| RHEL | File Handles | FILE\_HANDLES | Number of total file handles in the system | Count |
| RHEL | Total Size Host (MB) | TOTAL\_SIZE\_MB | The total size of the hosts disk in megabytes. | Megabytes |
| RHEL | Available Size Host (MB) | AVAIL\_SIZE\_MB | Refers to the amount of available memory in megabytes on the host system. | Megabytes |
| RHEL | Used Size Host (MB) | USED\_SIZE\_MB | The amount of used disk space on the host in megabytes. | Megabytes |
| RHEL | Packets Received | PACKETS\_RCVD | The number of network packets received. | Count |
| RHEL | Packets Sent | PACKETS\_SENT | The number of network packets sent. | Count |
| RHEL | Packets Dropped | PACKETS\_DROPPED | The number of network packets dropped. | Count |
| RHEL | Process CPU Util | PROC\_CPU\_UTIL | Percentage of cpu utilizied by the process | Percentage |
| RHEL | Process Memory Util | PROC\_MEM\_UTIL | Percentage of mem utilizied by the process | Percentage |
| RHEL | Process Thread Count | PROC\_THREAD\_COUNT | Number of threads used by the process | Count |
| RHEL | Process File Handles | PROC\_FILE\_HANDLES | Number of file handles opened by the process | Count |
| RHEL | Process Physical Memory | PROC\_PHYSICAL\_MEM | Physical memory used by the process | Megabytes |
| RHEL | Run Queue Length | RUN\_QUEUE\_LENGTH | The number of processes waiting for run time. | Count |
| RHEL | Swap Memory Util | SWAP\_MEM\_UTIL | Percentage of swap memory in use on the system. | Percentage |
| RHEL | Total Defunct Processes | TOTAL\_DEFUNCT\_PROCESSES | Total number of zombie processes at current time | Count |
| RHEL | Total Process Count | TOTAL\_PROCESS\_COUNT | Total number of running processes at current time | Count |
| RHEL | Established | ESTABLISHED | Number of established connections for a given port | Count |
| RHEL | Close Wait | CLOSE\_WAIT | Number of close\_wait connections for a given port | Count |
| RHEL | Sync Sent | SYN\_SENT | Number of sync sent connections for a given port | Count |
| RHEL | Time Wait | TIME\_WAIT | Number of time\_wait connections for a given port | Count |
| RHEL | Fin Wait | FIN\_WAIT | Number of fin\_wait connections for a given port | Count |
| RHEL | Uptime Days | UPTIME\_DAYS | Number of days since the machine is running | Count |
| RHEL | System Properties | SYSTEM\_KEY\_VALUE | Properties of the system. | Text |
| RHEL | Mount Point | MOUNT\_POINT | KPI shows mount point and its partitions | Text |
| RHEL | Mount Permission | MOUNT\_PERMISSIONS | KPI shows all the mount point permissions | Text |
| RHEL | Key Value | KEY\_VALUE | Modification status of the Key Value pairs in the configured file | Text |
| RHEL | File Watch | FILE\_WATCH | Monitors file changes in a directory or a specific file. | Text |
| RHEL | Communication Status | COMM\_STATUS | The status of communication between nodes in a cluster. | Count |
| RHEL | Modified Status | MODIFIED\_STATUS | File modified status in last interval | Count |
| RHEL | Exists | EXISTS | indicates whether a particular object exists or not. | Count |
| RHEL | Pattern Found | PATTERN\_FOUND | Pattern availability in the given file | Count |
| RHEL | Process Running | PROCESS\_RUNNING | The number of processes currently running in the system. | Count |
| RHEL | Ping Status | PING\_STATUS | IP availability based on ping | Count |
| RHEL | Cluster Status | CLUSTER\_STATUS | the current state of the cluster (e.g. up down syncing). | Count |
| RHEL | Established Status | ESTABLISHED\_STATUS | It indicates the current status of established connections. | Count |
| RHEL | Listen Status | LISTEN\_STATUS | Listen status of a port | Count |
| RHEL | Sync Receive | SYN\_RCVD | Number of synchronously received messages. | Count |
| RHEL | Used Size Percentage | USED\_SIZE\_PER | The percentage of used disk space on the system. | Percentage |
| RHEL | Write Latency | WriteLatency | The time taken for a write operation to be completed on a disk | Milliseconds |
| RHEL | Read Latency | ReadLatency | The time taken for a read operation to be completed on a disk | Milliseconds |
| RHEL | Inbound Established | INBOUND\_ESTABLISHED | the number of established incoming network connections. | Count |
| RHEL | Inbound Close Wait | INBOUND\_CLOSE\_WAIT | the number of incoming connections in the CLOSE\_WAIT state waiting for the application to close them. | Count |
| RHEL | Inbound Syn Sent | INBOUND\_SYN\_SENT | the number of incoming network connections in the SYN\_SENT state. | Count |
| RHEL | Inbound Syn Received | INBOUND\_SYN\_RCVD | the number of incoming network connections in the SYN\_RECEIVED state. | Count |
| RHEL | Inbound Time Wait | INBOUND\_TIME\_WAIT | the number of incoming connections in the TIME\_WAIT state waiting to terminate. | Count |
| RHEL | Inbound Fin Wait | INBOUND\_FIN\_WAIT | the number of incoming connections in the FIN\_WAIT state waiting for the other end to close the connection. | Count |
| RHEL | Outbound Established | OUTBOUND\_ESTABLISHED | The number of outbound network connections that are in the ESTABLISHED" state" | Count |
| RHEL | Outbound Close Wait | OUTBOUND\_CLOSE\_WAIT | The number of outbound network connections that are in the CLOSE\_WAIT" state" | Count |
| RHEL | Outbound Syn Sent | OUTBOUND\_SYN\_SENT | The number of outbound network connections that are in the SYN\_WAIT" state" | Count |
| RHEL | Outbound Syn Received | OUTBOUND\_SYN\_RCVD | The number of outbound network connections that are in the SYN\_RCVD" state" | Count |
| RHEL | Outbound Time Wait | OUTBOUND\_TIME\_WAIT | The number of outbound network connections that are in the TIME\_WAIT" state" | Count |
| RHEL | Outbound Fin Wait | OUTBOUND\_FIN\_WAIT | The number of outbound network connections that are in the FIN\_WAIT" state" | Count |
| RHEL | Packet Loss | PacketLoss | Packet loss count on ping | Percentage |
| RHEL | Round Trip Time | RTT\_AVG | The total time it takes for a client to send a request and receive a response from a server. | Milliseconds |
| RHEL | Memory Pressure | MEM\_PRESSURE | the current memory pressure on the software. | Count |
| RHEL | Packets Errors | PACKETS\_ERROR | Number of data packets Errors | Count |
| RHEL | Packets Receive Errors | PACKETS\_RCVD\_ERROR | Number of data packets received errors | Count |
| RHEL | Packets Sent Errors | PACKET\_SENT\_ERROR | Number of data packets sent errors | Count |
| RHEL | Packets Maximum Transmission | PACKET\_MAX\_TRANS | Maximum transmission unit | Count |
| RHEL | Host Availability | HEAL\_HOST\_AVAILABILITY | Percentage of time a heal host was available in the specified time frame. | Count |
| RHEL | TLS Details | TLS\_DETAILS | 'This KPI fetches TLS Security related informations such as TLS Status, TLS Version, TLS Cert Type, TLS Weak Ciphers on port by port basis.' | Count |
| RHEL | TLS Status | TLS\_ENABLED | This KPI fetches TLS Security Certificate availability on port by port basis. | Count |
| RHEL | TLS Cert Expiry Days | TLS\_CERT\_EXPIRY | This KPI fetches TLS Certificate Expiry Information on port by port basis. | Count |
| RHEL | Docker Stat CPU Perc | Docker\_Stat\_CPU\_Perc | To determine the current CPU utilization in Percentage of each Docker/Podman Container | Percentage |
| RHEL | Docker Stat MEM Perc | Docker\_Stat\_MEM\_Perc | To determine the current Memory utilization in Percentage of each Docker/Podman Container | Percentage |
| RHEL | SERVICE STATUS | SERVICE\_STATUS | To determine the service status of the given service. | Count |
| RHEL | Component Properties | Component\_Properties | The properties of a component such as its version and configuration. | Text |
| RHEL | Log Size Status | LOG\_SIZE\_STATUS | To determine if the current log folder size is more than the size it is defined in consul keys. | Count |
| RHEL | Uptime | UPTIME\_SECONDS | the total uptime of a system | Seconds |
| RHEL | Received Bytes | RX\_BYTES | Total number of bytes received | Bytes |
| RHEL | Received Errors | RX\_ERRORS | Total number of count received Errors | Count |
| RHEL | Received Dropped | RX\_DROPPED | Total number of Count Received Dropped | Count |
| RHEL | Received Overruns | RX\_OVERRUNS | Total number of Count Overruns received | Count |
| RHEL | Transmitted Bytes | TX\_BYTES | Total number of bytes Transmitted | Bytes |
| RHEL | Transmitted Errors | TX\_ERRORS | Total number of Count Errors Transmitted | Count |
| RHEL | Transmitted Dropped | TX\_DROPPED | Total number of Count Transmitted Dropped | Count |
| RHEL | Transmitted Overruns | TX\_OVERRUNS | Total number of Count Transmitted Overruns | Count |
| RHEL | Transmitted Collisions | TX\_COLLISIONS | Total number of Count Transmitted Collisions | Count |
| RHEL | Total Sessions | tcp\_server\_totalSessionCount | The total number of sessions that are detected by the agent since agent startup | Count |
| RHEL | Min Session Establishment Time | tcp\_server\_minSessionEstTime | Minimum time taken for completing the TCP connection establishment (SYN, SYN+ACK, ACK) | Microseconds |
| RHEL | Max Session Establishment Time | tcp\_server\_maxSessionEstTime | Maximum time taken for completing the TCP connection establishment (SYN, SYN+ACK, ACK) | Microseconds |
| RHEL | Avg Session Establishment Time | tcp\_server\_avgSessionEstTime | Average time taken for completing the TCP connection establishment (SYN, SYN+ACK, ACK) | Microseconds |
| RHEL | Refused Sessions | tcp\_server\_refusedSessionCount | The total number of sessions that have been refused by server or client. | Count |
| RHEL | Sessions Refused By Server | tcp\_server\_refusedByServerSessionCount | The total number of sessions that have been refused by server. | Count |
| RHEL | Sessions Refused By Client | tcp\_server\_refusedByClientSessionCount | The total number of sessions that have been refused by client. | Count |
| RHEL | Reset Sessions | tcp\_server\_resetSessionCount | The total number of sessions that have been reset by the server or client. | Count |
| RHEL | Sessions Reset By Server | tcp\_server\_resetByServerSessionCount | The total number of sessions that have been reset by the server. | Count |
| RHEL | Sessions Reset By Client | tcp\_server\_resetByClientSessionCount | The total number of sessions that have been reset by the client. | Count |
| RHEL | Closed Sessions | tcp\_server\_closedSessionCount | The total number of sessions that have been closed or terminated normally by either the client or the server. | Count |
| RHEL | Sessions Closed By Server | tcp\_server\_closedByServerSessionCount | The number of sessions that have been closed or terminated by the server. | Count |
| RHEL | Sessions Closed By Client | tcp\_server\_closedByClientSessionCount | The number of sessions that have been closed or terminated by the client. | Count |
| RHEL | Incomplete Sessions | tcp\_server\_incompleteSessionCount | The number of sessions that have started but were not completed successfully. | Count |
| RHEL | Min Session Life Time | tcp\_server\_minSessionLifeTime | Minimum life time of TCP connections | Microseconds |
| RHEL | Max Session Life Time | tcp\_server\_maxSessionLifeTime | Maximum life time of TCP connections | Microseconds |
| RHEL | Avg Session Life Time | tcp\_server\_avgSessionLifeTime | Average life time of TCP connections | Microseconds |
| RHEL | Tx Bytes | tcp\_server\_txBytes | The total amount of data transmitted from the server over a specific period. | Bytes |
| RHEL | Rx Bytes | tcp\_server\_rxBytes | The total amount of data received by the server over a specific period. | Bytes |
| RHEL | Current Sessions | tcp\_server\_currentSessionCount | The total number of active sessions that are currently being handled by the server. | Count |
| RHEL | Disk Inode Util | DISK\_INODE\_UTIL | The percentage of Disk inode utilization for the file system. | Count |
| RHEL | Recv-Q Local | NETWORK\_RECEIVE\_QUEUE\_LOCAL | Network Reveive Queue for local address | Bytes |
| RHEL | Send-Q Local | NETWORK\_SEND\_QUEUE\_LOCAL | Network Send Queue for local address | Bytes |
| RHEL | Recv-Q Remote | NETWORK\_RECEIVE\_QUEUE\_REMOTE | Network Reveive Queue for remote address | Bytes |
| RHEL | Send-Q Remote | NETWORK\_SEND\_QUEUE\_REMOTE | Network Send Queue for remote address | Bytes |
| RHEL | Min Session Response Time | tcp\_server\_minSessionResTime | The minimum time taken to respond to a request. This may be inaccurate if TCP server handles requests/responses asynchronously. | Microseconds |
| RHEL | Max Session Response Time | tcp\_server\_maxSessionResTime | The maximum time taken to respond to a request. This may be inaccurate if TCP server handles requests/responses asynchronously. | Microseconds |
| RHEL | Avg Session Response Time | tcp\_server\_avgSessionResTime | The average time taken to respond to a request. This may be inaccurate if TCP server handles requests/responses asynchronously. | Microseconds |
| RHEL | File Update Status | FILE\_UPDATE\_STATUS | It indicates whether the configured file has been modified within the last 5 minutes | Count |
| RHEL | Folder Based File Update Status | FOLDER\_BASED\_FILE\_UPDATE\_STATUS | It indicates whether the configured file has been modified within the last 5 minutes | Count |
| RHEL | Last Ack | LAST\_ACK | Total number of TCP connections in the LAST\_ACK state | Count |
| RHEL | Url Response Time | URL\_RESPONSE\_TIME | The time taken for a URL to respond to a request from when the request is initiated to when the response is fully received. | Milliseconds |
| RHEL | Certificate Expiry Days | CERTIFICATE\_EXPIRY\_DAYS | Indicates the number of days remaining until the server certificate expires. | Count |
| RHEL | Docker Ps Running | DOCKER\_PS\_RUNNING | docker process running status. | Count |
| RHEL | Docker Ps Exited | DOCKER\_PS\_EXITED | docker process failure status. | Count |

## Related documentation {#related-documentation}

-   [Prerequisites and installation](operating-system-host-prerequisites.md)
-   [Supported technology](supported-technologies-rhel.md)
