---
title: "Windows"
description: "Supported Windows host versions with links to related documentation."
reading_time: 4
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T09:58:14.502Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "8d789463-4db0-4556-a067-6d76b5417f0e"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| Host | WINDOWS | 2003 R2, 2008 R1/R2 (SP1, SP2), 2012, 2012 R2, 2016, 2019, 2022 |

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| WINDOWS | CPU Util | CPU\_UTIL | Percentage of cpu utilizied by the process | Percentage |
| WINDOWS | Memory Util | MEM\_UTIL | The percentage of memory utilization on the system. | Percentage |
| WINDOWS | Disk IO Read | DISK\_IOREAD | System input/output (I/O) devices (physical and logical) that are loaded. It also generates reports that can be used to change system configuration to better balance the I/O load between file systems physical volumes and adapters. | Kilobytes |
| WINDOWS | Disk IO Write | DISK\_IOWRITE | System input/output (I/O) devices (physical and logical) that are loaded. It also generates reports that can be used to change system configuration to better balance the I/O load between file systems physical volumes and adapters. | Kilobytes |
| WINDOWS | RPS | RPS | The number of read requests that were issued to the device per second | Count |
| WINDOWS | WPS | WPS | The number of write requests that were issued to the device per second | Count |
| WINDOWS | Disk Kbrps | DISK\_KBRPS | Indicate the amount of data read from the device expressed in kilobytes per second | Kilobytes |
| WINDOWS | Disk Kbwps | DISK\_KBWPS | Indicate the amount of data written to the device expressed in kilobytes per second. | Kilobytes |
| WINDOWS | Wait QLen | WAIT\_Q\_LEN | The average queue length of the requests that were issued to the device. | Count |
| WINDOWS | Device Busy | DEVICE\_BUSY | Percentage of CPU time during which I/O requests were issued to the device | Percentage |
| WINDOWS | Total Size Host (MB) | TOTAL\_SIZE\_MB | The total size of the hosts disk in megabytes. | Megabytes |
| WINDOWS | Available Size Host (MB) | AVAIL\_SIZE\_MB | Refers to the amount of available memory in megabytes on the host system. | Megabytes |
| WINDOWS | Used Size Host (MB) | USED\_SIZE\_MB | The amount of used disk space on the host in megabytes. | Megabytes |
| WINDOWS | Uptime Days | UPTIME\_DAYS | Number of days since the machine is running | Count |
| WINDOWS | Process CPU Util | PROC\_CPU\_UTIL | Percentage of cpu utilizied by the process | Percentage |
| WINDOWS | Process Memory Util | PROC\_MEM\_UTIL | Percentage of mem utilizied by the process | Percentage |
| WINDOWS | Process Thread Count | PROC\_THREAD\_COUNT | Number of threads used by the process | Count |
| WINDOWS | Process File Handles | PROC\_FILE\_HANDLES | Number of file handles opened by the process | Count |
| WINDOWS | Process Physical Memory | PROC\_PHYSICAL\_MEM | Physical memory used by the process | Megabytes |
| WINDOWS | System Properties | SYSTEM\_KEY\_VALUE | Properties of the system. | Text |
| WINDOWS | Mount Point | MOUNT\_POINT | KPI shows mount point and its partitions | Text |
| WINDOWS | Used Size Percentage | USED\_SIZE\_PER | The percentage of used disk space on the system. | Percentage |
| WINDOWS | Memory Pressure | MEM\_PRESSURE | the current memory pressure on the software. | Count |
| WINDOWS | Swap Memory Used | SWAP\_MEM\_USED | Amount of swap memory used. | Percentage |
| WINDOWS | Process Count | PROC\_COUNT | The total number of processes running on the system. | Count |
| WINDOWS | KB Out | KB\_OUT | The amount of outgoing network traffic in kilobytes. | Kilobytes |
| WINDOWS | KB In | KB\_IN | The amount of incoming network traffic in kilobytes. | Kilobytes |
| WINDOWS | Fin Wait 1 | FIN\_WAIT\_1 | The number of TCP connections currently in the FIN\_WAIT\_1 state. | Count |
| WINDOWS | Close Wait | CLOSE\_WAIT | Number of close\_wait connections for a given port | Count |
| WINDOWS | Time Wait | TIME\_WAIT | Number of time\_wait connections for a given port | Count |
| WINDOWS | Established | ESTABLISHED | Number of established connections for a given port | Count |
| WINDOWS | Sync Sent | SYN\_SENT | Number of sync sent connections for a given port | Count |
| WINDOWS | Sync Receive | SYN\_RCVD | Number of synchronously received messages. | Count |
| WINDOWS | NIC Kbps | NIC\_KBPS | The total throughput in kilobytes per second over the monitoring interval. This field is the sum of kilobytes received and kilobytes sent per second. | Kilobytes |
| WINDOWS | IN Packets | IN\_PCKTS | The number of incoming network packets. | Count |
| WINDOWS | OUT Packets | OUT\_PCKTS | The number of outgoing network packets. | Count |
| WINDOWS | Process Running | PROCESS\_RUNNING | The number of processes currently running in the system. | Count |
| WINDOWS | Packets Errors | PACKETS\_ERROR | Number of data packets Errors | Count |
| WINDOWS | Packets Received | PACKETS\_RCVD | The number of network packets received. | Count |
| WINDOWS | Packets Sent | PACKETS\_SENT | The number of network packets sent. | Count |
| WINDOWS | Packets Dropped | PACKETS\_DROPPED | The number of network packets dropped. | Count |
| WINDOWS | Established Status | ESTABLISHED\_STATUS | It indicates the current status of established connections. | Count |
| WINDOWS | Listen Status | LISTEN\_STATUS | Listen status of a port | Count |
| WINDOWS | Packets Receive Errors | PACKETS\_RCVD\_ERROR | Number of data packets received errors | Count |
| WINDOWS | Packets Sent Errors | PACKET\_SENT\_ERROR | Number of data packets sent errors | Count |
| WINDOWS | Packets Maximum Transmission | PACKET\_MAX\_TRANS | Maximum transmission unit | Count |
| WINDOWS | File Count | FILE\_COUNT | to determine the file count which are modified in given time. | Count |
| WINDOWS | File Exists | FILE\_EXISTS | Checks if a file exists in a directory. | Count |
| WINDOWS | Folder Exists | FOLDER\_EXISTS | to determine folder exists or not. | Count |
| WINDOWS | Host Availability | HEAL\_HOST\_AVAILABILITY | Percentage of time a heal host was available in the specified time frame. | Count |
| WINDOWS | URL Status | URL\_STATUS | The HTTP status code for a specific URL indicating if its reachable or not. | Count |
| WINDOWS | Telnet Status | TELNET\_STATUS | The status of the telnet service. | Count |
| WINDOWS | Round Trip Time | WIN\_RTT\_AVG | the time taken for a request to be sent and a response to be received in a network communication. | Milliseconds |
| WINDOWS | Packet Loss | WIN\_PacketLoss | Packet loss count on ping | Percentage |
| WINDOWS | Uptime | UPTIME\_SECONDS | the total uptime of a system | Seconds |
| WINDOWS | Established | ESTABLISHED\_COUNT | The number of network connections that are in the ESTABLISHED" state for given IP port" | Count |
| WINDOWS | Syn Sent | SYN\_SENT\_COUNT | The number of network connections that are in the SYN\_SENT" state for given IP port" | Count |
| WINDOWS | Syn Received | SYN\_RCVD\_COUNT | The number of network connections that are in the SYN\_RCVD" state for given IP port" | Count |
| WINDOWS | Time Wait | TIME\_WAIT\_COUNT | The number of network connections that are in the TIME\_WAIT" state for given IP port" | Count |
| WINDOWS | Fin Wait | FIN\_WAIT\_COUNT | The number of network connections that are in the FIN\_WAIT" state for given IP port" | Count |
| WINDOWS | Service Running Status | SERVICE\_RUNNING\_STATUS | The running status of the windows service | Count |
| WINDOWS | File Update Status | FILE\_UPDATE\_STATUS | It indicates whether the configured file has been modified within the last 5 minutes | Count |
| WINDOWS | Folder Based File Update Status | FOLDER\_BASED\_FILE\_UPDATE\_STATUS | It indicates whether the configured file has been modified within the last 5 minutes | Count |
| WINDOWS | Write Latency | WriteLatency | The time taken for a write operation to be completed on a disk | Milliseconds |
| WINDOWS | Read Latency | ReadLatency | The time taken for a read operation to be completed on a disk | Milliseconds |
| WINDOWS | Certificate Expiry Days | CERTIFICATE\_EXPIRY\_DAYS | Indicates the number of days remaining until the server certificate expires. | Count |
| WINDOWS | File Availability | File\_Availability | Checks if a specific file exists and is accessible on the server. | Count |
| WINDOWS | File Size | File\_Size | Exact file size in Megabytes. | Megabytes |
| WINDOWS | Printer Job | windows\_printer\_job\_count | Window Printer Job. | Count |
| WINDOWS | Printer Status | windows\_printer\_status | window Printer Status. | Count |

## Related documentation {#related-documentation}

-   [Prerequisites and installation](operating-system-host-prerequisites.md)
-   [Supported technology](supported-technologies-windows.md)
