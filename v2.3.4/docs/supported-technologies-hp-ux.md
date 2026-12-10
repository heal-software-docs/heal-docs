---
title: "HP-UX"
description: "HP-UX 11.31 and 11i host support, with setup and KPI references."
reading_time: 8
updated: "Sep 3, 2026"
updated_iso: "2026-09-03T07:44:29.236Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "d5d4b9c3-ac1e-5b8b-8941-607262b543d2"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| Host | HP-UX | 11.31, 11i |

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| HP-UX | CPU Util | CPU\_UTIL | Percentage of cpu utilizied by the process | Percentage |
| HP-UX | Memory Util | MEM\_UTIL | The percentage of memory utilization on the system. | Percentage |
| HP-UX | Disk Transfer | DISK\_TRANSFER | Average data transfer rate per second on system input/output (I/O) devices (physical and logical) that are loaded. | Kilobytes |
| HP-UX | Load Average | LOAD\_AVERAGE | The load average represents the average system load over a period of time. | Count |
| HP-UX | Total Size Host (MB) | TOTAL\_SIZE\_MB | The total size of the hosts disk in megabytes. | Megabytes |
| HP-UX | Available Size Host (MB) | AVAIL\_SIZE\_MB | Refers to the amount of available memory in megabytes on the host system. | Megabytes |
| HP-UX | Used Size Host (MB) | USED\_SIZE\_MB | The amount of used disk space on the host in megabytes. | Megabytes |
| HP-UX | Process CPU Util | PROC\_CPU\_UTIL | Percentage of cpu utilizied by the process | Percentage |
| HP-UX | Process Memory Util | PROC\_MEM\_UTIL | Percentage of mem utilizied by the process | Percentage |
| HP-UX | Process Thread Count | PROC\_THREAD\_COUNT | Number of threads used by the process | Count |
| HP-UX | Process File Handles | PROC\_FILE\_HANDLES | Number of file handles opened by the process | Count |
| HP-UX | Process Physical Memory | PROC\_PHYSICAL\_MEM | Physical memory used by the process | Megabytes |
| HP-UX | Total Defunct Processes | TOTAL\_DEFUNCT\_PROCESSES | Total number of zombie processes at current time | Count |
| HP-UX | Total Process Count | TOTAL\_PROCESS\_COUNT | Total number of running processes at current time | Count |
| HP-UX | Established | ESTABLISHED | Number of established connections for a given port | Count |
| HP-UX | Close Wait | CLOSE\_WAIT | Number of close\_wait connections for a given port | Count |
| HP-UX | Sync Sent | SYN\_SENT | Number of sync sent connections for a given port | Count |
| HP-UX | Time Wait | TIME\_WAIT | Number of time\_wait connections for a given port | Count |
| HP-UX | Fin Wait | FIN\_WAIT | Number of fin\_wait connections for a given port | Count |
| HP-UX | Uptime Days | UPTIME\_DAYS | Number of days since the machine is running | Count |
| HP-UX | Key Value | KEY\_VALUE | Modification status of the Key Value pairs in the configured file | Text |
| HP-UX | File Watch | FILE\_WATCH | Monitors file changes in a directory or a specific file. | Text |
| HP-UX | Communication Status | COMM\_STATUS | The status of communication between nodes in a cluster. | Count |
| HP-UX | Modified Status | MODIFIED\_STATUS | File modified status in last interval | Count |
| HP-UX | Exists | EXISTS | indicates whether a particular object exists or not. | Count |
| HP-UX | Pattern Found | PATTERN\_FOUND | Pattern availability in the given file | Count |
| HP-UX | Process Running | PROCESS\_RUNNING | The number of processes currently running in the system. | Count |
| HP-UX | Ping Status | PING\_STATUS | IP availability based on ping | Count |
| HP-UX | Cluster Status | CLUSTER\_STATUS | the current state of the cluster (e.g. up down syncing). | Count |
| HP-UX | Established Status | ESTABLISHED\_STATUS | It indicates the current status of established connections. | Count |
| HP-UX | Listen Status | LISTEN\_STATUS | Listen status of a port | Count |
| HP-UX | Sync Receive | SYN\_RCVD | Number of synchronously received messages. | Count |
| HP-UX | System Properties | SYSTEM\_KEY\_VALUE | Properties of the system. | Text |
| HP-UX | Swap Space Used | SWAP\_SPACE\_USED | The amount of swap space that is currently being used. | Percentage |
| HP-UX | Swap Memory Util | SWAP\_MEM\_UTIL | Percentage of swap memory in use on the system. | Percentage |
| HP-UX | Used Size Percentage | USED\_SIZE\_PER | The percentage of used disk space on the system. | Percentage |
| HP-UX | Write Latency | WriteLatency | The time taken for a write operation to be completed on a disk | Milliseconds |
| HP-UX | Read Latency | ReadLatency | The time taken for a read operation to be completed on a disk | Milliseconds |
| HP-UX | Inbound Established | INBOUND\_ESTABLISHED | the number of established incoming network connections. | Count |
| HP-UX | Inbound Close Wait | INBOUND\_CLOSE\_WAIT | the number of incoming connections in the CLOSE\_WAIT state waiting for the application to close them. | Count |
| HP-UX | Inbound Syn Sent | INBOUND\_SYN\_SENT | the number of incoming network connections in the SYN\_SENT state. | Count |
| HP-UX | Inbound Syn Received | INBOUND\_SYN\_RCVD | the number of incoming network connections in the SYN\_RECEIVED state. | Count |
| HP-UX | Inbound Time Wait | INBOUND\_TIME\_WAIT | the number of incoming connections in the TIME\_WAIT state waiting to terminate. | Count |
| HP-UX | Inbound Fin Wait | INBOUND\_FIN\_WAIT | the number of incoming connections in the FIN\_WAIT state waiting for the other end to close the connection. | Count |
| HP-UX | Outbound Established | OUTBOUND\_ESTABLISHED | The number of outbound network connections that are in the ESTABLISHED" state" | Count |
| HP-UX | Outbound Close Wait | OUTBOUND\_CLOSE\_WAIT | The number of outbound network connections that are in the CLOSE\_WAIT" state" | Count |
| HP-UX | Outbound Syn Sent | OUTBOUND\_SYN\_SENT | The number of outbound network connections that are in the SYN\_WAIT" state" | Count |
| HP-UX | Outbound Syn Received | OUTBOUND\_SYN\_RCVD | The number of outbound network connections that are in the SYN\_RCVD" state" | Count |
| HP-UX | Outbound Time Wait | OUTBOUND\_TIME\_WAIT | The number of outbound network connections that are in the TIME\_WAIT" state" | Count |
| HP-UX | Outbound Fin Wait | OUTBOUND\_FIN\_WAIT | The number of outbound network connections that are in the FIN\_WAIT" state" | Count |
| HP-UX | Packet Loss | PacketLoss | Packet loss count on ping | Percentage |
| HP-UX | Round Trip Time | RTT\_AVG | The total time it takes for a client to send a request and receive a response from a server. | Milliseconds |
| HP-UX | Memory Pressure | MEM\_PRESSURE | the current memory pressure on the software. | Count |
| HP-UX | Host Availability | HEAL\_HOST\_AVAILABILITY | Percentage of time a heal host was available in the specified time frame. | Count |
| HP-UX | Uptime | UPTIME\_SECONDS | the total uptime of a system | Seconds |
| HP-UX | Total Sessions | tcp\_server\_totalSessionCount | The total number of sessions that are detected by the agent since agent startup | Count |
| HP-UX | Min Session Establishment Time | tcp\_server\_minSessionEstTime | Minimum time taken for completing the TCP connection establishment (SYN, SYN+ACK, ACK) | Microseconds |
| HP-UX | Max Session Establishment Time | tcp\_server\_maxSessionEstTime | Maximum time taken for completing the TCP connection establishment (SYN, SYN+ACK, ACK) | Microseconds |
| HP-UX | Avg Session Establishment Time | tcp\_server\_avgSessionEstTime | Average time taken for completing the TCP connection establishment (SYN, SYN+ACK, ACK) | Microseconds |
| HP-UX | Refused Sessions | tcp\_server\_refusedSessionCount | The total number of sessions that have been refused by server or client. | Count |
| HP-UX | Sessions Refused By Server | tcp\_server\_refusedByServerSessionCount | The total number of sessions that have been refused by server. | Count |
| HP-UX | Sessions Refused By Client | tcp\_server\_refusedByClientSessionCount | The total number of sessions that have been refused by client. | Count |
| HP-UX | Reset Sessions | tcp\_server\_resetSessionCount | The total number of sessions that have been reset by the server or client. | Count |
| HP-UX | Sessions Reset By Server | tcp\_server\_resetByServerSessionCount | The total number of sessions that have been reset by the server. | Count |
| HP-UX | Sessions Reset By Client | tcp\_server\_resetByClientSessionCount | The total number of sessions that have been reset by the client. | Count |
| HP-UX | Closed Sessions | tcp\_server\_closedSessionCount | The total number of sessions that have been closed or terminated normally by either the client or the server. | Count |
| HP-UX | Sessions Closed By Server | tcp\_server\_closedByServerSessionCount | The number of sessions that have been closed or terminated by the server. | Count |
| HP-UX | Sessions Closed By Client | tcp\_server\_closedByClientSessionCount | The number of sessions that have been closed or terminated by the client. | Count |
| HP-UX | Incomplete Sessions | tcp\_server\_incompleteSessionCount | The number of sessions that have started but were not completed successfully. | Count |
| HP-UX | Min Session Life Time | tcp\_server\_minSessionLifeTime | Minimum life time of TCP connections | Microseconds |
| HP-UX | Max Session Life Time | tcp\_server\_maxSessionLifeTime | Maximum life time of TCP connections | Microseconds |
| HP-UX | Avg Session Life Time | tcp\_server\_avgSessionLifeTime | Average life time of TCP connections | Microseconds |
| HP-UX | Tx Bytes | tcp\_server\_txBytes | The total amount of data transmitted from the server over a specific period. | Bytes |
| HP-UX | Rx Bytes | tcp\_server\_rxBytes | The total amount of data received by the server over a specific period. | Bytes |
| HP-UX | Current Sessions | tcp\_server\_currentSessionCount | The total number of active sessions that are currently being handled by the server. | Count |
| HP-UX | Disk Inode Util | DISK\_INODE\_UTIL | The percentage of Disk inode utilization for the file system. | Count |
| HP-UX | Process Count | PROCESS\_COUNT | Report the number of instanaces of a process running. | Count |
| HP-UX | File Cache | FILECACHE\_MAX | Control the size of the dynamic buffer cache for the system | Count |
| HP-UX | Data Segement | MAXDSIZ | Sets a limit on the memory used by each process data segement | Count |
| HP-UX | Data Segement 64bit | MAXDSIZ\_64BIT | Sets a limit on the memory used by each process data segement \[ 64 bit \] | Count |
| HP-UX | Max Files Lim | MAXFILES\_LIM | The maximum number of files opened by a process | Count |
| HP-UX | Max Segment | MAXSSIZ | The size of the largest stack segment owned by any process on the system | Count |
| HP-UX | Max Segment 64bit | MAXSSIZ\_64BIT | The size of the largest stack segment owned by any process on the system \[ 64 bit \] | Count |
| HP-UX | Max Text | MAXTSIZ | The size of the text segment of the processes on the system | Count |
| HP-UX | Max Text 64bit | MAXTSIZ\_64BIT | The size of the text segment of the processes on the system \[ 64 bit \] | Count |
| HP-UX | Max User Process | MAXUPRC | The maximum number of processes owned by a single user on the system | Count |
| HP-UX | Max Thread Process | MAX\_THREAD\_PROC | Maximum number of kernel threads in use by any process on the system | Count |
| HP-UX | Message Mni | MSGMNI | The number of message queues in use system wide | Count |
| HP-UX | Message Tql | MSGTQL | The number of messages in queues system wide | Count |
| HP-UX | File Locks | NFLOCKS | Total number of file locks that can be created on the system as any given moment | Count |
| HP-UX | Number Of Inode | NINODE | The number of inode records (HFS + VxFS) in the inode cache | Count |
| HP-UX | Kernel Thread | NKTHREAD | The number of kernel threads in use system wide | Count |
| HP-UX | Number Of Process | NPROC | The number of processes in use system wide | Count |
| HP-UX | Pseudo Terminals | NPTY | The number of pseudo terminals in use system wide | Count |
| HP-UX | Stream Pseudo Terminals | NSTRPTY | The number of stream pseudo terminals in use system wide | Count |
| HP-UX | Stream Telnet | NSTRTEL | The number of stream telnet(1) sessions in use system wide | Count |
| HP-UX | Swap Device | NSWAPDEV | The usage data for nswapdev in the number of devices that have been enabled on the system for swap | Count |
| HP-UX | Swap File systems | NSWAPFS | The usage data for nswapfs is the number of filesystems that have been enabled on the system for swap | Count |
| HP-UX | Semaphore Identifier | SEMMNI | The number of semaphore identifiers in use system wide | Count |
| HP-UX | Semaphore System | SEMMNS | The number of semaphores in use system wide | Count |
| HP-UX | Max Shared Memory | SHMMAX | The size of the largest shared memory segment on the system. | Count |
| HP-UX | InUse Shared Memory | SHMMNI | The number of shared memory segments in use | Count |
| HP-UX | Usage Shared Memory Segments | SHMSEG | The usage data for shmseg is the number of System V shared memory segments in use system wide | Count |
| HP-UX | Recv-Q Local | NETWORK\_RECEIVE\_QUEUE\_LOCAL | Network Reveive Queue for local address | Bytes |
| HP-UX | Send-Q Local | NETWORK\_SEND\_QUEUE\_LOCAL | Network Send Queue for local address | Bytes |
| HP-UX | Recv-Q Remote | NETWORK\_RECEIVE\_QUEUE\_REMOTE | Network Reveive Queue for remote address | Bytes |
| HP-UX | Send-Q Remote | NETWORK\_SEND\_QUEUE\_REMOTE | Network Send Queue for remote address | Bytes |
| HP-UX | Process Restart | PROCESS\_RESTART | If the configured process has restarted in last 1 hour | Count |
| HP-UX | Password Expiry Days | PASSWORD\_EXPIRY\_DAYS | Number of days till password expire for given user | Count |
| HP-UX | Current Message Count | IPCQ\_CURRENT\_COUNT | The current number of messages in the queue | Count |
| HP-UX | Current Bytes | IPCQ\_CURRENT\_BYTES | The current size utilized in bytes | Bytes |
| HP-UX | Used | IPCQ\_CURRENT\_USAGE | The percentage of used memory of queue | Percentage |
| HP-UX | Free | IPCQ\_CURRENT\_FREE | The percentage of free memory of queue | Percentage |
| HP-UX | Time Since Last Send | IPCQ\_SECS\_SINCE\_STIME | Seconds since last message was sent to the queue | Seconds |
| HP-UX | Time Since Last Receive | IPCQ\_SECS\_SINCE\_RTIME | Seconds since last message was received from the queue | Seconds |
| HP-UX | Queue key Value | IPCSQ\_KEY\_VALUE | IPC Queue properties | Count |
| HP-UX | Availability | IPCSQ\_AVAIL | Ipc Queue Group Availability | Count |
| HP-UX | Send Queue Stuck | IPCQ\_LAST\_SEND\_TIMESTAMP | Number of seconds since last message was sent to the queue. Zero (0) value indicates that the queue is stuck | Seconds |
| HP-UX | Receive Queue Stuck | IPCQ\_LAST\_RECV\_TIMESTAMP | Number of seconds since last message was read from the queue. Zero (0) value indicates that the queue is stuck | Seconds |
| HP-UX | Avg Message Size | IPCQ\_AVG\_MSG\_SIZE | Average size of message in the queue | Bytes |
| HP-UX | Min Session Response Time | tcp\_server\_minSessionResTime | The minimum time taken to respond to a request. This may be inaccurate if TCP server handles requests/responses asynchronously. | Microseconds |
| HP-UX | Max Session Response Time | tcp\_server\_maxSessionResTime | The maximum time taken to respond to a request. This may be inaccurate if TCP server handles requests/responses asynchronously. | Microseconds |
| HP-UX | Avg Session Response Time | tcp\_server\_avgSessionResTime | The average time taken to respond to a request. This may be inaccurate if TCP server handles requests/responses asynchronously. | Microseconds |
| HP-UX | File Update Status | FILE\_UPDATE\_STATUS | It indicates whether the configured file has been modified within the last 5 minutes | Count |
| HP-UX | Folder Based File Update Status | FOLDER\_BASED\_FILE\_UPDATE\_STATUS | It indicates whether the configured file has been modified within the last 5 minutes | Count |
| HP-UX | Last Ack | LAST\_ACK | Total number of TCP connections in the LAST\_ACK state | Count |
| HP-UX | Certificate Expiry Days | CERTIFICATE\_EXPIRY\_DAYS | Indicates the number of days remaining until the server certificate expires. | Count |
| HP-UX | Receive Queue Size | NETWORK\_RECEIVE\_QUEUE\_SIZE | Size of network connections receive queue size for all the connections from a client IP per TCP server port. | Bytes |
| HP-UX | Send Queue Size | NETWORK\_SEND\_QUEUE\_SIZE | Size of network connections send queue size for all the connections from a client IP per TCP server port. | Bytes |
| HP-UX | Number of TCP Connection | NETWORK\_ESTABLISHED\_CONN\_COUNT | Number of TCP connections from a client IP per TCP server port. | Count |
| HP-UX | UnProcessed Trickle Files | UNPROCESSED\_TRICKLE\_FILES | This KPI tracks the number of trickle files that are received but not yet processed by the system within a defined time window. | Count |
| HP-UX | Pattern Count | HP\_UX\_PATTERN\_COUNT | This KPI Identify the count of pattern in configured log file. | Count |
| HP-UX | Directory Watch | DIR\_FILE\_WATCH | Monitors file changes in a directory. | Text |
| HP-UX | IPCQ Status | QUEUE\_STATUS | 0—Queue file is Healthy 1—Queue File Not Updated/Hung &amp; process not running 2—Queue file Not updated but process running 3—Queue file is Updated but Repetition detected (longrunning) | Count |
| HP-UX | Job Running Status | JOB\_RUNNING\_STATUS | Monitors the running status of configured host services and batch jobs. The collection script assigns a status code per service; each code maps to a state such as running, not running, not updating, or error. | Count |

## Related documentation {#related-documentation}

-   [Prerequisites and installation](operating-system-host-prerequisites.md)
-   [Supported technology](supported-technologies-hp-ux.md)
