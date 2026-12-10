---
title: "SUSE Linux"
description: "Supported SUSE Linux host versions with links to related documentation."
reading_time: 5
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T09:58:14.375Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "1de68eb4-a421-4f7c-8b69-82598f7327e0"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| Host | Suse Linux | 12.x, 15.1 |

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| Suse Linux | CPU Util | CPU\_UTIL | Percentage of cpu utilizied by the process | Percentage |
| Suse Linux | Memory Util | MEM\_UTIL | The percentage of memory utilization on the system. | Percentage |
| Suse Linux | Disk IO Read | DISK\_IOREAD | System input/output (I/O) devices (physical and logical) that are loaded. It also generates reports that can be used to change system configuration to better balance the I/O load between file systems physical volumes and adapters. | Kilobytes |
| Suse Linux | Disk IO Write | DISK\_IOWRITE | System input/output (I/O) devices (physical and logical) that are loaded. It also generates reports that can be used to change system configuration to better balance the I/O load between file systems physical volumes and adapters. | Kilobytes |
| Suse Linux | Load Average | LOAD\_AVERAGE | The load average represents the average system load over a period of time. | Count |
| Suse Linux | CPU Busy | CPU\_BUSY | Percentage of CPU time used by user-level processes. | Percentage |
| Suse Linux | CPU IO Wait | CPU\_IOWAIT | Percentage of CPU time spent waiting for input/output operations. | Percentage |
| Suse Linux | CTX Switches | CTX\_SWITCHES | The number of times the operating system switched from one task to another. | Count |
| Suse Linux | RPS | RPS | The number of read requests that were issued to the device per second | Count |
| Suse Linux | WPS | WPS | The number of write requests that were issued to the device per second | Count |
| Suse Linux | Disk Kbrps | DISK\_KBRPS | Indicate the amount of data read from the device expressed in kilobytes per second | Kilobytes |
| Suse Linux | Disk Kbwps | DISK\_KBWPS | Indicate the amount of data written to the device expressed in kilobytes per second. | Kilobytes |
| Suse Linux | SVC Time | SVCTIME | The average time it takes for a service call to complete. | Milliseconds |
| Suse Linux | Wait QLen | WAIT\_Q\_LEN | The average queue length of the requests that were issued to the device. | Count |
| Suse Linux | Device Busy | DEVICE\_BUSY | Percentage of CPU time during which I/O requests were issued to the device | Percentage |
| Suse Linux | File Handles | FILE\_HANDLES | Number of total file handles in the system | Count |
| Suse Linux | Total Size Host (MB) | TOTAL\_SIZE\_MB | The total size of the hosts disk in megabytes. | Megabytes |
| Suse Linux | Available Size Host (MB) | AVAIL\_SIZE\_MB | Refers to the amount of available memory in megabytes on the host system. | Megabytes |
| Suse Linux | Used Size Host (MB) | USED\_SIZE\_MB | The amount of used disk space on the host in megabytes. | Megabytes |
| Suse Linux | Packets Received | PACKETS\_RCVD | The number of network packets received. | Count |
| Suse Linux | Packets Sent | PACKETS\_SENT | The number of network packets sent. | Count |
| Suse Linux | Packets Dropped | PACKETS\_DROPPED | The number of network packets dropped. | Count |
| Suse Linux | Process CPU Util | PROC\_CPU\_UTIL | Percentage of cpu utilizied by the process | Percentage |
| Suse Linux | Process Memory Util | PROC\_MEM\_UTIL | Percentage of mem utilizied by the process | Percentage |
| Suse Linux | Process Thread Count | PROC\_THREAD\_COUNT | Number of threads used by the process | Count |
| Suse Linux | Process File Handles | PROC\_FILE\_HANDLES | Number of file handles opened by the process | Count |
| Suse Linux | Process Physical Memory | PROC\_PHYSICAL\_MEM | Physical memory used by the process | Megabytes |
| Suse Linux | Run Queue Length | RUN\_QUEUE\_LENGTH | The number of processes waiting for run time. | Count |
| Suse Linux | Swap Memory Util | SWAP\_MEM\_UTIL | Percentage of swap memory in use on the system. | Percentage |
| Suse Linux | Total Defunct Processes | TOTAL\_DEFUNCT\_PROCESSES | Total number of zombie processes at current time | Count |
| Suse Linux | Total Process Count | TOTAL\_PROCESS\_COUNT | Total number of running processes at current time | Count |
| Suse Linux | Established | ESTABLISHED | Number of established connections for a given port | Count |
| Suse Linux | Close Wait | CLOSE\_WAIT | Number of close\_wait connections for a given port | Count |
| Suse Linux | Sync Sent | SYN\_SENT | Number of sync sent connections for a given port | Count |
| Suse Linux | Time Wait | TIME\_WAIT | Number of time\_wait connections for a given port | Count |
| Suse Linux | Fin Wait | FIN\_WAIT | Number of fin\_wait connections for a given port | Count |
| Suse Linux | Uptime Days | UPTIME\_DAYS | Number of days since the machine is running | Count |
| Suse Linux | System Properties | SYSTEM\_KEY\_VALUE | Properties of the system. | Text |
| Suse Linux | Mount Point | MOUNT\_POINT | KPI shows mount point and its partitions | Text |
| Suse Linux | Mount Permission | MOUNT\_PERMISSIONS | KPI shows all the mount point permissions | Text |
| Suse Linux | Key Value | KEY\_VALUE | Modification status of the Key Value pairs in the configured file | Text |
| Suse Linux | File Watch | FILE\_WATCH | Monitors file changes in a directory or a specific file. | Text |
| Suse Linux | Communication Status | COMM\_STATUS | The status of communication between nodes in a cluster. | Count |
| Suse Linux | Modified Status | MODIFIED\_STATUS | File modified status in last interval | Count |
| Suse Linux | Exists | EXISTS | indicates whether a particular object exists or not. | Count |
| Suse Linux | Pattern Found | PATTERN\_FOUND | Pattern availability in the given file | Count |
| Suse Linux | Process Running | PROCESS\_RUNNING | The number of processes currently running in the system. | Count |
| Suse Linux | Ping Status | PING\_STATUS | IP availability based on ping | Count |
| Suse Linux | Cluster Status | CLUSTER\_STATUS | the current state of the cluster (e.g. up down syncing). | Count |
| Suse Linux | Established Status | ESTABLISHED\_STATUS | It indicates the current status of established connections. | Count |
| Suse Linux | Listen Status | LISTEN\_STATUS | Listen status of a port | Count |
| Suse Linux | Sync Receive | SYN\_RCVD | Number of synchronously received messages. | Count |
| Suse Linux | Used Size Percentage | USED\_SIZE\_PER | The percentage of used disk space on the system. | Percentage |
| Suse Linux | Write Latency | WriteLatency | The time taken for a write operation to be completed on a disk | Milliseconds |
| Suse Linux | Read Latency | ReadLatency | The time taken for a read operation to be completed on a disk | Milliseconds |
| Suse Linux | Inbound Established | INBOUND\_ESTABLISHED | the number of established incoming network connections. | Count |
| Suse Linux | Inbound Close Wait | INBOUND\_CLOSE\_WAIT | the number of incoming connections in the CLOSE\_WAIT state waiting for the application to close them. | Count |
| Suse Linux | Inbound Syn Sent | INBOUND\_SYN\_SENT | the number of incoming network connections in the SYN\_SENT state. | Count |
| Suse Linux | Inbound Syn Received | INBOUND\_SYN\_RCVD | the number of incoming network connections in the SYN\_RECEIVED state. | Count |
| Suse Linux | Inbound Time Wait | INBOUND\_TIME\_WAIT | the number of incoming connections in the TIME\_WAIT state waiting to terminate. | Count |
| Suse Linux | Inbound Fin Wait | INBOUND\_FIN\_WAIT | the number of incoming connections in the FIN\_WAIT state waiting for the other end to close the connection. | Count |
| Suse Linux | Outbound Established | OUTBOUND\_ESTABLISHED | The number of outbound network connections that are in the ESTABLISHED" state" | Count |
| Suse Linux | Outbound Close Wait | OUTBOUND\_CLOSE\_WAIT | The number of outbound network connections that are in the CLOSE\_WAIT" state" | Count |
| Suse Linux | Outbound Syn Sent | OUTBOUND\_SYN\_SENT | The number of outbound network connections that are in the SYN\_WAIT" state" | Count |
| Suse Linux | Outbound Syn Received | OUTBOUND\_SYN\_RCVD | The number of outbound network connections that are in the SYN\_RCVD" state" | Count |
| Suse Linux | Outbound Time Wait | OUTBOUND\_TIME\_WAIT | The number of outbound network connections that are in the TIME\_WAIT" state" | Count |
| Suse Linux | Outbound Fin Wait | OUTBOUND\_FIN\_WAIT | The number of outbound network connections that are in the FIN\_WAIT" state" | Count |
| Suse Linux | Packet Loss | PacketLoss | Packet loss count on ping | Percentage |
| Suse Linux | Round Trip Time | RTT\_AVG | The total time it takes for a client to send a request and receive a response from a server. | Milliseconds |
| Suse Linux | Memory Pressure | MEM\_PRESSURE | the current memory pressure on the software. | Count |
| Suse Linux | Packets Errors | PACKETS\_ERROR | Number of data packets Errors | Count |
| Suse Linux | Packets Receive Errors | PACKETS\_RCVD\_ERROR | Number of data packets received errors | Count |
| Suse Linux | Packets Sent Errors | PACKET\_SENT\_ERROR | Number of data packets sent errors | Count |
| Suse Linux | Packets Maximum Transmission | PACKET\_MAX\_TRANS | Maximum transmission unit | Count |
| Suse Linux | Host Availability | HEAL\_HOST\_AVAILABILITY | Percentage of time a heal host was available in the specified time frame. | Count |
| Suse Linux | Uptime | UPTIME\_SECONDS | the total uptime of a system | Seconds |
| Suse Linux | Disk Inode Util | DISK\_INODE\_UTIL | The percentage of Disk inode utilization for the file system. | Count |
| Suse Linux | Last Ack | LAST\_ACK | Total number of TCP connections in the LAST\_ACK state | Count |
| Suse Linux | Certificate Expiry Days | CERTIFICATE\_EXPIRY\_DAYS | Indicates the number of days remaining until the server certificate expires. | Count |

## Related documentation {#related-documentation}

-   [Prerequisites and installation](operating-system-host-prerequisites.md)
-   [Control Center configuration](supporting-suse-linux-host.md)
-   [Supported technology](supported-technologies-suse-linux.md)
