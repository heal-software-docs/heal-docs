---
title: "FS1 Storage"
description: "FS1 Storage support and how HEAL monitors it through its REST APIs."
reading_time: 4
updated: "Sep 3, 2026"
updated_iso: "2026-09-03T07:44:29.216Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "64827b88-9352-5be1-9a0a-e0190e1b42e6"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| DB Server | FS1 Storage | All |

## Monitoring Strategies for Components {#monitoring-strategies-for-components}

FS1 Storage is monitored using tool specific REST APIs. Out of the box producer scripts from HEAL use these APIs to generate metrics, which are then pushed to HEAL’s Ingestion API layer.

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| FS1 Storage | Total Io Per Second | FS\_DG\_TotalIoPerSecond | The total number of Input/Output operations per second. | PerSecond |
| FS1 Storage | ReadBytes Per Second | FS\_DG\_ReadBytesPerSecond | the rate of data read from the storage device in bytes per second. | PerSecond |
| FS1 Storage | Total Latency | FS\_DG\_TotalLatency | The total time taken for a read or write operation to complete. | Count |
| FS1 Storage | Read Latency | FS\_DG\_ReadLatency | the time taken for a read operation to complete. | Count |
| FS1 Storage | Read Block Size | FS\_DG\_ReadBlockSize | the size of data blocks read from the storage device. | Count |
| FS1 Storage | Total Bytes Per Second | FS\_DG\_TotalBytesPerSecond | The total number of bytes read or written per second. | PerSecond |
| FS1 Storage | Write Block Size | FS\_DG\_WriteBlockSize | the size of data blocks written to the storage device. | Count |
| FS1 Storage | Read Io Per Second | FS\_DG\_ReadIoPerSecond | the rate of input/output (I/O) operations performed on the storage device. | PerSecond |
| FS1 Storage | Total Block Size | FS\_DG\_TotalBlockSize | The size of the blocks used for disk I/O. | Count |
| FS1 Storage | Write Queue Depth | FS\_DG\_WriteQueueDepth | the number of pending write requests in the queue. | Count |
| FS1 Storage | Write Io Per Second | FS\_DG\_WriteIoPerSecond | the rate of write I/O operations per second. | PerSecond |
| FS1 Storage | Write Bytes Per Second | FS\_DG\_WriteBytesPerSecond | the rate of data written to the storage device per second. | PerSecond |
| FS1 Storage | Read Queue Depth | FS\_DG\_ReadQueueDepth | the number of active worker threads in the thread pool. | Count |
| FS1 Storage | Write Latency | FS\_DG\_WriteLatency | the time it takes to write data to the storage device. | Count |
| FS1 Storage | Total Queue Depth | FS\_DG\_TotalQueueDepth | the size of the work queue for the thread pool. | Count |
| FS1 Storage | Total Io Per Second | FS\_SP\_TotalIoPerSecond | The total number of Input/Output operations per second. | PerSecond |
| FS1 Storage | Average Read ResponseTime In Milliseconds | FS\_SP\_AverageReadResponseTimeInMilliseconds | measures the average time taken to respond to read operations in milliseconds | Milliseconds |
| FS1 Storage | Read Bytes Per Second | FS\_SP\_ReadBytesPerSecond | the rate of data read from the storage device in bytes per second. | Bytes |
| FS1 Storage | Total Bytes Per Second | FS\_SP\_TotalBytesPerSecond | The total number of bytes read or written per second. | Bytes |
| FS1 Storage | Read Io Per Second | FS\_SP\_ReadIoPerSecond | the rate of input/output (I/O) operations performed on the storage device. | PerSecond |
| FS1 Storage | Average Write Response Time In Milliseconds | FS\_SP\_AverageWriteResponseTimeInMilliseconds | refers to the average time taken to complete a write operation in milliseconds. | Milliseconds |
| FS1 Storage | Write Io PerSecond | FS\_SP\_WriteIoPerSecond | the rate of write I/O operations per second. | PerSecond |
| FS1 Storage | Write Bytes Per Second | FS\_SP\_WriteBytesPerSecond | the rate of data written to the storage device per second. | Bytes |
| FS1 Storage | Average Write Operation Size In Bytes | FS\_SP\_AverageWriteOperationSizeInBytes | Refers to the average size in bytes of write operations performed by the system. | Bytes |
| FS1 Storage | Average Combined Response Time In Milliseconds | FS\_SP\_AverageCombinedResponseTimeInMilliseconds | The average response time for system requests including processing time and network latency. | Milliseconds |
| FS1 Storage | Average Read Operation Size In Bytes | FS\_SP\_AverageReadOperationSizeInBytes | measures the average size of read operations in bytes. | Bytes |
| FS1 Storage | Total Io Per Second | FS\_FC\_TotalIoPerSecond | The total number of Input/Output operations per second. | PerSecond |
| FS1 Storage | Average Read ResponseTime In Milliseconds | FS\_FC\_AverageReadResponseTimeInMilliseconds | the average time taken to respond to read operations in milliseconds. | Milliseconds |
| FS1 Storage | Read Bytes Per Second | FS\_FC\_ReadBytesPerSecond | the rate of data read from the storage device in bytes per second. | Bytes |
| FS1 Storage | Total Bytes Per Second | FS\_FC\_TotalBytesPerSecond | The total number of bytes read or written per second. | Bytes |
| FS1 Storage | Read Io Per Second | FS\_FC\_ReadIoPerSecond | the rate of input/output (I/O) operations performed on the storage device. | PerSecond |
| FS1 Storage | Average Write Response Time In Milliseconds | FS\_FC\_AverageWriteResponseTimeInMilliseconds | refers to the average time taken to complete a write operation in milliseconds. | Milliseconds |
| FS1 Storage | Write Io PerSecond | FS\_FC\_WriteIoPerSecond | the rate of write I/O operations per second. | PerSecond |
| FS1 Storage | Write Bytes Per Second | FS\_FC\_WriteBytesPerSecond | the rate of data written to the storage device per second. | Bytes |
| FS1 Storage | Average Write Operation Size In Bytes | FS\_FC\_AverageWriteOperationSizeInBytes | Refers to the average size in bytes of write operations performed by the system. | Bytes |
| FS1 Storage | Average Combined Response Time In Milliseconds | FS\_FC\_AverageCombinedResponseTimeInMilliseconds | The number of available replicas for each deployment in the system. | Milliseconds |
| FS1 Storage | Average Read Operation Size In Bytes | FS\_FC\_AverageReadOperationSizeInBytes | the average size of data read in bytes. | Bytes |
| FS1 Storage | Total Io Per Second | FS\_LUN\_TotalIoPerSecond | The total number of Input/Output operations per second. | PerSecond |
| FS1 Storage | ReadBytes Per Second | FS\_LUN\_ReadBytesPerSecond | the rate of data read from the storage device in bytes per second. | PerSecond |
| FS1 Storage | Total Latency | FS\_LUN\_TotalLatency | The total time taken for a read or write operation to complete. | Count |
| FS1 Storage | Read Latency | FS\_LUN\_ReadLatency | the time taken for a read operation to complete. | Count |
| FS1 Storage | Read Block Size | FS\_LUN\_ReadBlockSize | the size of data blocks read from the storage device. | Count |
| FS1 Storage | Total Bytes Per Second | FS\_LUN\_TotalBytesPerSecond | The total number of bytes read or written per second. | PerSecond |
| FS1 Storage | Write Block Size | FS\_LUN\_WriteBlockSize | the size of data blocks written to the storage device. | Count |
| FS1 Storage | Read Io Per Second | FS\_LUN\_ReadIoPerSecond | the rate of input/output (I/O) operations performed on the storage device. | PerSecond |
| FS1 Storage | Total Block Size | FS\_LUN\_TotalBlockSize | The size of the blocks used for disk I/O. | Count |
| FS1 Storage | Write Queue Depth | FS\_LUN\_WriteQueueDepth | the number of pending write requests in the queue. | Count |
| FS1 Storage | Write Io Per Second | FS\_LUN\_WriteIoPerSecond | the rate of write I/O operations per second. | PerSecond |
| FS1 Storage | Write Bytes Per Second | FS\_LUN\_WriteBytesPerSecond | the rate of data written to the storage device per second. | PerSecond |
| FS1 Storage | Read Queue Depth | FS\_LUN\_ReadQueueDepth | the number of pending read operations in the queue. | Count |
| FS1 Storage | Write Latency | FS\_LUN\_WriteLatency | the time it takes to write data to the storage device. | Count |
| FS1 Storage | Total Queue Depth | FS\_LUN\_TotalQueueDepth | The number of I/O requests waiting in the queue. | Count |
| FS1 Storage | Cache Hit Ratio | FS\_LUN\_CacheHitRatio | The percentage of times a requested data was found in the cache memory. | Count |

## Related documentation {#related-documentation}

-   [Supported technology](supported-technologies-fs1-storage.md)
