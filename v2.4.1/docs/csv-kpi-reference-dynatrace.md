---
title: "Dynatrace KPI reference"
description: "KPI names, identifiers, units and descriptions for Dynatrace in the HEAL component inventory."
reading_time: 3
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.700Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "32024a66-f0a7-4b18-9b3b-c1215b73b54e"
---

Component key: `Dynatrace`. Inventory type: Host.

See also: [Dynatrace Connector](data-source-connector-dynatrace.md).

## Certificate {#certificate}

Category identifier: `Certificate_Exp`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Certificate Expiry Days | `CERTIFICATE_EXPIRY_DAYS` | Count | Indicates the number of days remaining until the server certificate expires. |

## CPU {#cpu}

Category identifier: `DT_CPU`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| CPU I/O Wait | `DT_CPU_IO_WAIT` | Percentage | The percentage of CPU time spent waiting for input/output operations. |
| CPU Steal | `DT_CPU_STEAL` | Percentage | The percentage of CPU time stolen from a virtual machine by the hypervisor. |
| CPU Other | `DT_CPU_OTHER` | Percentage | The percentage of CPU time spent on activities other than user or system processes. |
| CPU Idle | `DT_CPU_IDLE` | Percentage | The percentage of CPU time spent in the idle state. |
| CPU System Time | `DT_CPU_SYSTEM_TIME` | Percentage | The amount of CPU time used by system-level processes. |
| CPU Usage % | `DT_CPU_USAGE_Percentage` | Percentage | The percentage of CPU usage. |
| System Load | `DT_SYSTEM_LOAD` | Count | Number of processes which are being executed by CPU or waiting to be executed by CPU over the last minute |
| CPU User Time | `DT_CPU_USER_TIME` | Percentage | The amount of CPU time used by user-level processes. |

## Disk IO {#disk-io}

Category identifier: `DT_Disk_IO`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Disk Available % | `DT_DISK_AVAILABLE_Percentage` | Percentage | The percentage of disk space that is available for use. |
| Disk Available Bytes | `DT_DISK_AVAILABLE_BYTES` | Bytes | The amount of disk space available for use. |
| Disk Average Queue Length | `DT_DISK_AVG_QUEUE_LENGTH` | Count | The average length of the disk queue. |
| Disk Read Bytes Per Second | `DT_DISK_READ_BYTES_PER_SECOND` | Bytes | The rate at which data is being read from disk. |
| Disk Read Operations Per Second | `DT_DISK_READ_OPS_PER_SECOND` | Count | The rate at which data is being read from disk. |
| Disk Throughput Read | `DT_DISK_THROUGHPUT_READ` | BitPerSecond | The amount of data being read from disk. |
| Disk Throughput Write | `DT_DISK_THROUGHPUT_WRITE` | BitPerSecond | The amount of data being written to disk. |
| Disk Used % | `DT_DISK_USED_Percentage` | Percentage | The percentage of disk space that is currently being used. |
| Disk Used Bytes | `DT_DISK_USED_BYTES` | Bytes | The amount of disk space currently being used. |
| Disk Utilization Time | `DT_DISK_UTILIZATION_TIME` | Percentage | The percentage of time that the disk is being used. |
| Disk Write Bytes Per Second | `DT_DISK_WRITE_BYTES_PER_SECOND` | Percentage | The rate at which data is being written to disk. |
| Disk Write Operations Per Second | `DT_DISK_WRITE_OPS_PER_SECOND` | Count | The rate at which data is being written to disk. |
| Disk Write Time | `DT_DISK_WRITE_TIME` | MilliSeconds | The percentage of time that the disk is being used for write operations. |
| UpTime | `DT_UPTIME` | Count | Uptime details |

## Disk Space {#disk-space}

Category identifier: `DT_Disk_Space`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Slow Disk | `OSI_SLOW_DISK` | Count | slow disk |
| Low Disk Space | `OSI_LOW_DISK_SPACE` | Count | low disk space. |

## File Handles {#file-handles}

Category identifier: `DT_File_Handles`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| File Descriptors Used | `DT_FILE_DESCRIPTORS_USED` | Count | Measures the number of file descriptors used by a process. |
| File Descriptors Total | `DT_FILE_DESCRIPTORS_MAX` | Count | Maximum amount of file descriptors for use |

## Memory {#memory}

Category identifier: `DT_Memory`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Memory Available | `DT_MEMORY_AVAILABE_BYTES` | Bytes | Amount of available memory |
| Memory Available % | `DT_MEMORY_AVAILABE_Percentage` | Percentage | Percentage of memory currently available |
| Memory Reclaimable | `DT_MEMORY_RECLAIMABLE` | Bytes | Amount of reclaimable memory |
| Memory Total | `DT_MEMORY_TOTAL` | Bytes | Amount of total memory |
| Memory Used | `DT_MEMORY_USED_BYTES` | Bytes | Amount of memory used |
| Memory Used % | `DT_MEMORY_USED_Percentage` | Percentage | Percentage of memory currently used |
| Swap Memory Total | `DT_SWAP_MEMORY_TOTAL` | Bytes | Total amount of swap memory available. |
| Swap Memory Used | `DT_SWAP_MEMORY_USED` | Bytes | Amount of swap memory used. |

## Network {#network}

Category identifier: `DT_Network`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Bytes Received | `DT_BYTES_RECEIVED` | BytesPerSecond | The total number of bytes received by the system since the monitoring started. |
| Bytes Sent | `DT_BYTES_SENT` | BytesPerSecond | The total number of bytes sent by the system since the monitoring started. |
| Packet Errors | `DT_PACKETS_ERRORS` | Count | Network interface packet errors on the host |
| Received Packets Errors | `DT_RECEIVED_PACKETS_ERRORS` | Count | Network interface received packet errors on a host |
| Sent Packets Errors | `DT_SENT_PACKETS_ERRORS` | Count | Network interface sent packet errors on the host |
| Packets Dropped | `DT_PACKETS_DROPPED` | Count | Network interface packets dropped on the host |
| Received Packets Dropped | `DT_RECEIVED_PACKETS_DROPPED` | Count | Network interface received packets dropped on the host |
| Sent Packets Dropped | `DT_SENT_PACKETS_DROPPED` | Count | Network interface sent packets dropped on the host |
| Packets Received | `DT_PACKETS_RECEIVED` | Count | Network interface packets received on the host |
| Packets Sent | `DT_PACKETS_SENT` | Count | Network interface packets sent on the host |
| Receive Link Utilization | `DT_RECEIVED_LINK_UTILIZATION` | Percentage | Network interface receive link utilization on the host |
| Sent Link Utilization | `DT_SENT_LINK_UTILIZATION` | Percentage | Network interface transmit link utilization on the host |
| Network | `DT_NET_TRAFFIC` | Count | Network Traffic |

## Process {#process}

Category identifier: `DT_PROCESS`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| PGI Crashed Info | `DT_PGI_CRASHED_INFO` | Count | Tracks information about processes that have crashed in the monitored environment. |
| Process Restart | `DT_PROCESS_RESTART` | Count | Detects restarts of processes, which might indicate instability or misconfiguration. |
| Service Slowdown | `DT_SERVICE_SLOWDOWN` | Count | Measures the reduction in performance or throughput of a service compared to its baseline. |
| Service Error Rate Increased | `DT_SERVICE_ERROR_RATE_INCREASED` | Count | Indicates an increase in the rate of service errors which could suggest an issue with a specific service. |
| Deployment Changed Change | `DT_DEPLOYMENT_CHANGED_CHANGE` | Count | Captures changes in deployment such as new releases, configuration updates, or rollback events. |
| Database Connection Failure | `DT_DATABASE_CONNECTION_FAILURE` | Count | Tracks the number of failed database connection attempts indicating potential downtime or misconfiguration. |
| Pgi Unavailable | `DT_PGI_UNAVAILABLE` | Count | Monitors instances where a Process Group Instance (PGI) is unavailable which may indicate application or infrastructure issues. |
| Custom Alert | `DT_CUSTOM_ALERT` | Count | Custom-defined alert generated based on user-defined thresholds or conditions. |
| Availability Event | `DT_AVAILABILITY_EVENT` | Count | Measures system availability events tracking occurrences of outages or availability status changes. |
| Osi High Cpu | `DT_OSI_HIGH_CPU` | Count | Tracks occurrences where an Operating System Instance (OSI) experiences high CPU usage beyond a defined threshold. |
| Osi High Memory | `DT_OSI_HIGH_MEMORY` | Count | Tracks occurrences where an OSI experiences high memory usage beyond a defined threshold. |
| Osi Unexpectedly Unavailable | `DT_OSI_UNEXPECTEDLY_UNAVAILABLE` | Count | Indicates that an OSI has become unexpectedly unavailable potentially due to system crashes or failures. |
| Osi Gracefully Shutdown | `DT_OSI_GRACEFULLY_SHUTDOWN` | Count | Tracks instances where an OSI has been gracefully shut down as part of a planned event. |
| Service Unexpected High Load | `DT_SERVICE_UNEXPECTED_HIGH_LOAD` | Count | Detects situations where a service experiences an unexpectedly high load beyond predefined thresholds. |
| Service Unexpected Low Load | `DT_SERVICE_UNEXPECTED_LOW_LOAD` | Count | Detects situations where a service experiences an unexpectedly low load beyond predefined thresholds. |
