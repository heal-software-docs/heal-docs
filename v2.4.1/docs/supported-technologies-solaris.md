---
title: "Solaris"
description: "Supported Solaris host versions with links to installation and KPI documentation."
reading_time: 5
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T09:58:13.411Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "3b9d5edc-7201-4164-a3e4-75a05a25d2a4"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| Host | SOLARIS | 10, 11 |

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| SOLARIS | CPU Util | CPU\_UTIL | Percentage of cpu utilizied by the process | Percentage |
| SOLARIS | Memory Util | MEM\_UTIL | The percentage of memory utilization on the system. | Percentage |
| SOLARIS | Disk IO Read | DISK\_IOREAD | System input/output (I/O) devices (physical and logical) that are loaded. It also generates reports that can be used to change system configuration to better balance the I/O load between file systems physical volumes and adapters. | Kilobytes |
| SOLARIS | Disk IO Write | DISK\_IOWRITE | System input/output (I/O) devices (physical and logical) that are loaded. It also generates reports that can be used to change system configuration to better balance the I/O load between file systems physical volumes and adapters. | Kilobytes |
| SOLARIS | Load Average | LOAD\_AVERAGE | The load average represents the average system load over a period of time. | Count |
| SOLARIS | Swap Space Used | SWAP\_SPACE\_USED | The amount of swap space that is currently being used. | Percentage |
| SOLARIS | CPU Busy | CPU\_BUSY | Percentage of CPU time used by user-level processes. | Percentage |
| SOLARIS | CPU IO Wait | CPU\_IOWAIT | Percentage of CPU time spent waiting for input/output operations. | Percentage |
| SOLARIS | RPS | RPS | The number of read requests that were issued to the device per second | Count |
| SOLARIS | WPS | WPS | The number of write requests that were issued to the device per second | Count |
| SOLARIS | Disk Kbrps | DISK\_KBRPS | Indicate the amount of data read from the device expressed in kilobytes per second | Kilobytes |
| SOLARIS | Disk Kbwps | DISK\_KBWPS | Indicate the amount of data written to the device expressed in kilobytes per second. | Kilobytes |
| SOLARIS | SVC Time | SVCTIME | The average time it takes for a service call to complete. | Milliseconds |
| SOLARIS | Wait QLen | WAIT\_Q\_LEN | The average queue length of the requests that were issued to the device. | Count |
| SOLARIS | Device Busy | DEVICE\_BUSY | Percentage of CPU time during which I/O requests were issued to the device | Percentage |
| SOLARIS | Total Size Host (MB) | TOTAL\_SIZE\_MB | The total size of the hosts disk in megabytes. | Megabytes |
| SOLARIS | Available Size Host (MB) | AVAIL\_SIZE\_MB | Refers to the amount of available memory in megabytes on the host system. | Megabytes |
| SOLARIS | Used Size Host (MB) | USED\_SIZE\_MB | The amount of used disk space on the host in megabytes. | Megabytes |
| SOLARIS | Process CPU Util | PROC\_CPU\_UTIL | Percentage of cpu utilizied by the process | Percentage |
| SOLARIS | Process Memory Util | PROC\_MEM\_UTIL | Percentage of mem utilizied by the process | Percentage |
| SOLARIS | Process Thread Count | PROC\_THREAD\_COUNT | Number of threads used by the process | Count |
| SOLARIS | Process File Handles | PROC\_FILE\_HANDLES | Number of file handles opened by the process | Count |
| SOLARIS | Process Physical Memory | PROC\_PHYSICAL\_MEM | Physical memory used by the process | Megabytes |
| SOLARIS | Cap Value | CAP\_VALUE | The maximum capacity limit for a particular resource in the system. | Percentage |
| SOLARIS | Total Defunct Processes | TOTAL\_DEFUNCT\_PROCESSES | Total number of zombie processes at current time | Count |
| SOLARIS | Total Process Count | TOTAL\_PROCESS\_COUNT | Total number of running processes at current time | Count |
| SOLARIS | Established | ESTABLISHED | Number of established connections for a given port | Count |
| SOLARIS | Close Wait | CLOSE\_WAIT | Number of close\_wait connections for a given port | Count |
| SOLARIS | Sync Sent | SYN\_SENT | Number of sync sent connections for a given port | Count |
| SOLARIS | Time Wait | TIME\_WAIT | Number of time\_wait connections for a given port | Count |
| SOLARIS | Fin Wait | FIN\_WAIT | Number of fin\_wait connections for a given port | Count |
| SOLARIS | Uptime Days | UPTIME\_DAYS | Number of days since the machine is running | Count |
| SOLARIS | System Properties | SYSTEM\_KEY\_VALUE | Properties of the system. | Text |
| SOLARIS | Mount Point | MOUNT\_POINT | KPI shows mount point and its partitions | Text |
| SOLARIS | Mount Permission | MOUNT\_PERMISSIONS | KPI shows all the mount point permissions | Text |
| SOLARIS | Key Value | KEY\_VALUE | Modification status of the Key Value pairs in the configured file | Text |
| SOLARIS | File Watch | FILE\_WATCH | Monitors file changes in a directory or a specific file. | Text |
| SOLARIS | Communication Status | COMM\_STATUS | The status of communication between nodes in a cluster. | Count |
| SOLARIS | Modified Status | MODIFIED\_STATUS | File modified status in last interval | Count |
| SOLARIS | Exists | EXISTS | indicates whether a particular object exists or not. | Count |
| SOLARIS | Pattern Found | PATTERN\_FOUND | Pattern availability in the given file | Count |
| SOLARIS | Process Running | PROCESS\_RUNNING | The number of processes currently running in the system. | Count |
| SOLARIS | Ping Status | PING\_STATUS | IP availability based on ping | Count |
| SOLARIS | Cluster Status | CLUSTER\_STATUS | the current state of the cluster (e.g. up down syncing). | Count |
| SOLARIS | Established Status | ESTABLISHED\_STATUS | It indicates the current status of established connections. | Count |
| SOLARIS | Listen Status | LISTEN\_STATUS | Listen status of a port | Count |
| SOLARIS | Zpool Status | ZPOOL\_STATUS | the status of the ZFS storage pool. | Count |
| SOLARIS | Zpool Health | ZPOOL\_HEALTH | the health status of the ZFS storage pool. | Count |
| SOLARIS | Sync Receive | SYN\_RCVD | Number of synchronously received messages. | Count |
| SOLARIS | Used Size Percentage | USED\_SIZE\_PER | The percentage of used disk space on the system. | Percentage |
| SOLARIS | Write Latency | WriteLatency | The time taken for a write operation to be completed on a disk | Milliseconds |
| SOLARIS | Read Latency | ReadLatency | The time taken for a read operation to be completed on a disk | Milliseconds |
| SOLARIS | Inbound Established | INBOUND\_ESTABLISHED | the number of established incoming network connections. | Count |
| SOLARIS | Inbound Close Wait | INBOUND\_CLOSE\_WAIT | the number of incoming connections in the CLOSE\_WAIT state waiting for the application to close them. | Count |
| SOLARIS | Inbound Syn Sent | INBOUND\_SYN\_SENT | the number of incoming network connections in the SYN\_SENT state. | Count |
| SOLARIS | Inbound Syn Received | INBOUND\_SYN\_RCVD | the number of incoming network connections in the SYN\_RECEIVED state. | Count |
| SOLARIS | Inbound Time Wait | INBOUND\_TIME\_WAIT | the number of incoming connections in the TIME\_WAIT state waiting to terminate. | Count |
| SOLARIS | Inbound Fin Wait | INBOUND\_FIN\_WAIT | the number of incoming connections in the FIN\_WAIT state waiting for the other end to close the connection. | Count |
| SOLARIS | Outbound Established | OUTBOUND\_ESTABLISHED | The number of outbound network connections that are in the ESTABLISHED" state" | Count |
| SOLARIS | Outbound Close Wait | OUTBOUND\_CLOSE\_WAIT | The number of outbound network connections that are in the CLOSE\_WAIT" state" | Count |
| SOLARIS | Outbound Syn Sent | OUTBOUND\_SYN\_SENT | The number of outbound network connections that are in the SYN\_WAIT" state" | Count |
| SOLARIS | Outbound Syn Received | OUTBOUND\_SYN\_RCVD | The number of outbound network connections that are in the SYN\_RCVD" state" | Count |
| SOLARIS | Outbound Time Wait | OUTBOUND\_TIME\_WAIT | The number of outbound network connections that are in the TIME\_WAIT" state" | Count |
| SOLARIS | Outbound Fin Wait | OUTBOUND\_FIN\_WAIT | The number of outbound network connections that are in the FIN\_WAIT" state" | Count |
| SOLARIS | Packet Loss | PacketLoss | Packet loss count on ping | Percentage |
| SOLARIS | Round Trip Time | RTT\_AVG | The total time it takes for a client to send a request and receive a response from a server. | Milliseconds |
| SOLARIS | Memory Pressure | MEM\_PRESSURE | the current memory pressure on the software. | Count |
| SOLARIS | Packets Errors | PACKETS\_ERROR | Number of data packets Errors | Count |
| SOLARIS | Packets Received | PACKETS\_RCVD | The number of network packets received. | Count |
| SOLARIS | Packets Sent | PACKETS\_SENT | The number of network packets sent. | Count |
| SOLARIS | Packets Dropped | PACKETS\_DROPPED | The number of network packets dropped. | Count |
| SOLARIS | Packets Receive Errors | PACKETS\_RCVD\_ERROR | Number of data packets received errors | Count |
| SOLARIS | Packets Sent Errors | PACKET\_SENT\_ERROR | Number of data packets sent errors | Count |
| SOLARIS | Packets Maximum Transmission | PACKET\_MAX\_TRANS | Maximum transmission unit | Count |
| SOLARIS | Host Availability | HEAL\_HOST\_AVAILABILITY | Percentage of time a heal host was available in the specified time frame. | Count |
| SOLARIS | Uptime | UPTIME\_SECONDS | the total uptime of a system | Seconds |
| SOLARIS | Disk Inode Util | DISK\_INODE\_UTIL | The percentage of Disk inode utilization for the file system. | Count |
| SOLARIS | Recv-Q Local | NETWORK\_RECEIVE\_QUEUE\_LOCAL | Network Reveive Queue for local address | Bytes |
| SOLARIS | Send-Q Local | NETWORK\_SEND\_QUEUE\_LOCAL | Network Send Queue for local address | Bytes |
| SOLARIS | Recv-Q Remote | NETWORK\_RECEIVE\_QUEUE\_REMOTE | Network Reveive Queue for remote address | Bytes |
| SOLARIS | Send-Q Remote | NETWORK\_SEND\_QUEUE\_REMOTE | Network Send Queue for remote address | Bytes |
| SOLARIS | Processes Clear | PROCESSES\_CLEAR\_COUNT | To get the Clear Defunct procceses count | Count |
| SOLARIS | Printer | PRINTER\_AVAILABILITY | To find the status of printer | Count |
| SOLARIS | File Update Status | FILE\_UPDATE\_STATUS | It indicates whether the configured file has been modified within the last 5 minutes | Count |
| SOLARIS | Folder Based File Update Status | FOLDER\_BASED\_FILE\_UPDATE\_STATUS | It indicates whether the configured file has been modified within the last 5 minutes | Count |
| SOLARIS | Last Ack | LAST\_ACK | Total number of TCP connections in the LAST\_ACK state | Count |
| SOLARIS | Certificate Expiry Days | CERTIFICATE\_EXPIRY\_DAYS | Indicates the number of days remaining until the server certificate expires. | Count |
| SOLARIS | Cpu User | cpu\_usr | CPU used by user processes (%) | Percentage |
| SOLARIS | Cpu Sys | cpu\_sys | CPU used by system/kernel (%) | Percentage |
| SOLARIS | Cpu Wait IO | cpu\_wait\_io | CPU waiting for I/O (%) | Percentage |
| SOLARIS | Cpu Ideal | cpu\_ideal | CPU idle time (%) | Percentage |
| SOLARIS | Cpu Util | ZONE\_CPU\_UTIL | Cpu utilization percentage for a specific Zone | Percentage |
| SOLARIS | Memory Util | ZONE\_MEM\_UTIL | Memory utilization percentage for a specific Zone | Percentage |
| SOLARIS | Load Average | ZONE\_LOAD\_AVG | Load Average for a specific Zone | Count |

## Related documentation {#related-documentation}

-   [Prerequisites and installation](operating-system-host-prerequisites.md)
-   [Supported technology](supported-technologies-solaris.md)
