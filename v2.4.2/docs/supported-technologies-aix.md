---
title: "AIX"
description: "AIX 6.1, 7.1, and 7.2 host support, with setup and KPI references."
reading_time: 5
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T09:58:13.327Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "03c4df0b-3211-4268-9117-ecc4c56d75bc"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| Host | AIX | 6.1, 7.1, 7.2, 7.3 |

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| AIX | CPU Util | CPU\_UTIL | Percentage of cpu utilizied by the process | Percentage |
| AIX | Memory Util | MEM\_UTIL | The percentage of memory utilization on the system. | Percentage |
| AIX | Disk IO Read | DISK\_IOREAD | System input/output (I/O) devices (physical and logical) that are loaded. It also generates reports that can be used to change system configuration to better balance the I/O load between file systems physical volumes and adapters. | Kilobytes |
| AIX | Disk IO Write | DISK\_IOWRITE | System input/output (I/O) devices (physical and logical) that are loaded. It also generates reports that can be used to change system configuration to better balance the I/O load between file systems physical volumes and adapters. | Kilobytes |
| AIX | EC CPU Util | EC\_CPU\_UTIL | The percentage of CPU utilization on the EC (environment controller). | Percentage |
| AIX | Load Average | LOAD\_AVERAGE | The load average represents the average system load over a period of time. | Count |
| AIX | Swap Space Used | SWAP\_SPACE\_USED | The amount of swap space that is currently being used. | Percentage |
| AIX | CPU Busy | CPU\_BUSY | Percentage of CPU time used by user-level processes. | Percentage |
| AIX | CPU IO Wait | CPU\_IOWAIT | Percentage of CPU time spent waiting for input/output operations. | Percentage |
| AIX | RPS | RPS | The number of read requests that were issued to the device per second | Count |
| AIX | WPS | WPS | The number of write requests that were issued to the device per second | Count |
| AIX | Disk Kbrps | DISK\_KBRPS | Indicate the amount of data read from the device expressed in kilobytes per second | Kilobytes |
| AIX | Disk Kbwps | DISK\_KBWPS | Indicate the amount of data written to the device expressed in kilobytes per second. | Kilobytes |
| AIX | SVC Time | SVCTIME | The average time it takes for a service call to complete. | Milliseconds |
| AIX | Wait QLen | WAIT\_Q\_LEN | The average queue length of the requests that were issued to the device. | Count |
| AIX | Device Busy | DEVICE\_BUSY | Percentage of CPU time during which I/O requests were issued to the device | Percentage |
| AIX | Total Size Host (MB) | TOTAL\_SIZE\_MB | The total size of the hosts disk in megabytes. | Megabytes |
| AIX | Available Size Host (MB) | AVAIL\_SIZE\_MB | Refers to the amount of available memory in megabytes on the host system. | Megabytes |
| AIX | Used Size Host (MB) | USED\_SIZE\_MB | The amount of used disk space on the host in megabytes. | Megabytes |
| AIX | Kernel Util | KERNEL\_UTIL | Reports the percentage of time the processor or processors spent in execution at the system (or kernel) level. | Percentage |
| AIX | CPU Wait | CPU\_WAIT | Reports the percentage of time the processor(s) were idle during which the system had outstanding disk/NFS I/O request(s) | Percentage |
| AIX | Idle Util | IDLE\_UTIL | Reports the percentage of time the processor or processors were idle with no outstanding disk I/O requests. | Percentage |
| AIX | Packets Received | PACKETS\_RCVD | The number of network packets received. | Count |
| AIX | Packets Sent | PACKETS\_SENT | The number of network packets sent. | Count |
| AIX | Packets Dropped | PACKETS\_DROPPED | The number of network packets dropped. | Count |
| AIX | NIC Kbps | NIC\_KBPS | The total throughput in kilobytes per second over the monitoring interval. This field is the sum of kilobytes received and kilobytes sent per second. | Kilobytes |
| AIX | IN Packets | IN\_PCKTS | The number of incoming network packets. | Count |
| AIX | OUT Packets | OUT\_PCKTS | The number of outgoing network packets. | Count |
| AIX | KB In | KB\_IN | The amount of incoming network traffic in kilobytes. | Kilobytes |
| AIX | KB Out | KB\_OUT | The amount of outgoing network traffic in kilobytes. | Kilobytes |
| AIX | Page Space In Use | PAGE\_SPACE\_INUSE | Reports percntage of swap memory used currently | Percentage |
| AIX | Process CPU Util | PROC\_CPU\_UTIL | Percentage of cpu utilizied by the process | Percentage |
| AIX | Process Memory Util | PROC\_MEM\_UTIL | Percentage of mem utilizied by the process | Percentage |
| AIX | Process Thread Count | PROC\_THREAD\_COUNT | Number of threads used by the process | Count |
| AIX | Process File Handles | PROC\_FILE\_HANDLES | Number of file handles opened by the process | Count |
| AIX | Process Physical Memory | PROC\_PHYSICAL\_MEM | Physical memory used by the process | Megabytes |
| AIX | Run Queue Occupied | RUNQUE\_OCCUPIED | Reports the average number of kernel threads in the run queue | Count |
| AIX | Run Queue Size | RUNQUE\_SIZE | Reports the percentage of the time the run queue is occupied | Percentage |
| AIX | Swap Queue Occupied | SWAPQUE\_OCCUPIED | Reports the average number of kernel threads that are waiting in the virtual memory manager queue for resource input or output. | Count |
| AIX | Swap Queue Size | SWAPQUE\_SIZE | Reports the percentage of the time the swap queue is occupied | Percentage |
| AIX | Total Defunct Processes | TOTAL\_DEFUNCT\_PROCESSES | Total number of zombie processes at current time | Count |
| AIX | Total Process Count | TOTAL\_PROCESS\_COUNT | Total number of running processes at current time | Count |
| AIX | Established | ESTABLISHED | Number of established connections for a given port | Count |
| AIX | Close Wait | CLOSE\_WAIT | Number of close\_wait connections for a given port | Count |
| AIX | Sync Sent | SYN\_SENT | Number of sync sent connections for a given port | Count |
| AIX | Time Wait | TIME\_WAIT | Number of time\_wait connections for a given port | Count |
| AIX | Fin Wait | FIN\_WAIT | Number of fin\_wait connections for a given port | Count |
| AIX | Uptime Days | UPTIME\_DAYS | Number of days since the machine is running | Count |
| AIX | System Properties | SYSTEM\_KEY\_VALUE | Properties of the system. | Text |
| AIX | Ent CPU | ENT\_CPU | Entitled CPU capacity on AIX | Percentage |
| AIX | Ent Memory | ENT\_MEM | Entitled Memory capacity on AIX | Megabytes |
| AIX | Mount Point | MOUNT\_POINT | KPI shows mount point and its partitions | Text |
| AIX | Mount Permission | MOUNT\_PERMISSIONS | KPI shows all the mount point permissions | Text |
| AIX | Key Value | KEY\_VALUE | Modification status of the Key Value pairs in the configured file | Text |
| AIX | File Watch | FILE\_WATCH | Monitors file changes in a directory or a specific file. | Text |
| AIX | Communication Status | COMM\_STATUS | The status of communication between nodes in a cluster. | Count |
| AIX | Modified Status | MODIFIED\_STATUS | File modified status in last interval | Count |
| AIX | Exists | EXISTS | indicates whether a particular object exists or not. | Count |
| AIX | Pattern Found | PATTERN\_FOUND | Pattern availability in the given file | Count |
| AIX | Process Running | PROCESS\_RUNNING | The number of processes currently running in the system. | Count |
| AIX | Ping Status | PING\_STATUS | IP availability based on ping | Count |
| AIX | Cluster Status | CLUSTER\_STATUS | the current state of the cluster (e.g. up down syncing). | Count |
| AIX | Subsystem Status | SUBSYSTEM\_STATUS | Status of the subsystem. | Count |
| AIX | Established Status | ESTABLISHED\_STATUS | It indicates the current status of established connections. | Count |
| AIX | Listen Status | LISTEN\_STATUS | Listen status of a port | Count |
| AIX | Sync Receive | SYN\_RCVD | Number of synchronously received messages. | Count |
| AIX | Used Size Percentage | USED\_SIZE\_PER | The percentage of used disk space on the system. | Percentage |
| AIX | Write Latency | WriteLatency | The time taken for a write operation to be completed on a disk | Milliseconds |
| AIX | Read Latency | ReadLatency | The time taken for a read operation to be completed on a disk | Milliseconds |
| AIX | Inbound Established | INBOUND\_ESTABLISHED | the number of established incoming network connections. | Count |
| AIX | Inbound Close Wait | INBOUND\_CLOSE\_WAIT | the number of incoming connections in the CLOSE\_WAIT state waiting for the application to close them. | Count |
| AIX | Inbound Syn Sent | INBOUND\_SYN\_SENT | the number of incoming network connections in the SYN\_SENT state. | Count |
| AIX | Inbound Syn Received | INBOUND\_SYN\_RCVD | the number of incoming network connections in the SYN\_RECEIVED state. | Count |
| AIX | Inbound Time Wait | INBOUND\_TIME\_WAIT | the number of incoming connections in the TIME\_WAIT state waiting to terminate. | Count |
| AIX | Inbound Fin Wait | INBOUND\_FIN\_WAIT | the number of incoming connections in the FIN\_WAIT state waiting for the other end to close the connection. | Count |
| AIX | Outbound Established | OUTBOUND\_ESTABLISHED | The number of outbound network connections that are in the ESTABLISHED" state" | Count |
| AIX | Outbound Close Wait | OUTBOUND\_CLOSE\_WAIT | The number of outbound network connections that are in the CLOSE\_WAIT" state" | Count |
| AIX | Outbound Syn Sent | OUTBOUND\_SYN\_SENT | The number of outbound network connections that are in the SYN\_WAIT" state" | Count |
| AIX | Outbound Syn Received | OUTBOUND\_SYN\_RCVD | The number of outbound network connections that are in the SYN\_RCVD" state" | Count |
| AIX | Outbound Time Wait | OUTBOUND\_TIME\_WAIT | The number of outbound network connections that are in the TIME\_WAIT" state" | Count |
| AIX | Outbound Fin Wait | OUTBOUND\_FIN\_WAIT | The number of outbound network connections that are in the FIN\_WAIT" state" | Count |
| AIX | Packet Loss | PacketLoss | Packet loss count on ping | Percentage |
| AIX | Round Trip Time | RTT\_AVG | The total time it takes for a client to send a request and receive a response from a server. | Milliseconds |
| AIX | Error Report | ERRPT | A KPI that provides a detailed report of errors encountered by the HEAL Appnomic software. | Count |
| AIX | Computational Memory | Computational\_Mem\_Util | The amount of memory used for computation. | Percentage |
| AIX | Memory Pressure | MEM\_PRESSURE | the current memory pressure on the software. | Count |
| AIX | Packets Errors | PACKETS\_ERROR | Number of data packets Errors | Count |
| AIX | Packets Receive Errors | PACKETS\_RCVD\_ERROR | Number of data packets received errors | Count |
| AIX | Packets Sent Errors | PACKET\_SENT\_ERROR | Number of data packets sent errors | Count |
| AIX | Packets Maximum Transmission | PACKET\_MAX\_TRANS | Maximum transmission unit | Count |
| AIX | Host Availability | HEAL\_HOST\_AVAILABILITY | Percentage of time a heal host was available in the specified time frame. | Count |
| AIX | Uptime | UPTIME\_SECONDS | the total uptime of a system | Seconds |
| AIX | Disk Inode Util | DISK\_INODE\_UTIL | The percentage of Disk inode utilization for the file system. | Count |
| AIX | Recv-Q Local | NETWORK\_RECEIVE\_QUEUE\_LOCAL | Network Reveive Queue for local address | Bytes |
| AIX | Send-Q Local | NETWORK\_SEND\_QUEUE\_LOCAL | Network Send Queue for local address | Bytes |
| AIX | Recv-Q Remote | NETWORK\_RECEIVE\_QUEUE\_REMOTE | Network Reveive Queue for remote address | Bytes |
| AIX | Send-Q Remote | NETWORK\_SEND\_QUEUE\_REMOTE | Network Send Queue for remote address | Bytes |
| AIX | File Update Status | FILE\_UPDATE\_STATUS | It indicates whether the configured file has been modified within the last 5 minutes | Count |
| AIX | Folder Based File Update Status | FOLDER\_BASED\_FILE\_UPDATE\_STATUS | It indicates whether the configured file has been modified within the last 5 minutes | Count |
| AIX | Last Ack | LAST\_ACK | Total number of TCP connections in the LAST\_ACK state | Count |
| AIX | Certificate Expiry Days | CERTIFICATE\_EXPIRY\_DAYS | Indicates the number of days remaining until the server certificate expires. | Count |

## Related documentation {#related-documentation}

-   [Prerequisites and installation](operating-system-host-prerequisites.md)
-   [Supported technology](supported-technologies-aix.md)
