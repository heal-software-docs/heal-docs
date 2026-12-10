---
title: "Kafka Producer"
description: "Kafka Producer metrics collected over JMX by the Component Agent."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T09:58:15.528Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "ddd9af5c-2c6c-420f-8113-919febfcbd73"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| Queue | KafkaProducer | 2.2.0 |

## Monitoring Strategies for Components {#monitoring-strategies-for-components}

Metrics’ collection is done using JMX. Once JMX is enabled, HEAL’s Component Agent will source metrics from Kafka via the JMX port and push the metrics to HEAL’s Ingestion API layer.

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| KafkaProducer | Compression Rate Avg | kafka\_compression-rate-avg##@@##compression-rate-avg | The average compression ratio for data stored in the database. | Count |
| KafkaProducer | Response Rate | kafka\_response-rate##@@##response-rate | Average number of responses received per second | Count |
| KafkaProducer | Request Rate | kafka\_request-rate##@@##request-rate | Average number of requests sent per second | Count |
| KafkaProducer | Request Latency Avg | kafka\_request-latency-avg##@@##request-latency-avg | Average time taken for a request to be processed. | Milliseconds |
| KafkaProducer | Outgoing Byte Rate | kafka\_outgoing-byte-rate##@@##outgoing-byte-rate | Average number of outgoing/incoming bytes per second | Bytes |
| KafkaProducer | Io Wait Time Ns Avg | kafka\_io-wait-time-ns-avg##@@##io-wait-time-ns-avg | Average length of time the I/O thread spent waiting for a socket | Milliseconds |
| KafkaProducer | Batch Size Avg | kafka\_batch-size-avg##@@##batch-size-avg | The average number of bytes sent per partition per request | Bytes |
| KafkaProducer | Total Daemon Threads | DaemonThreadCount | The total number of threads available in a process. Daemon threads include started and alive threads too. | Count |
| KafkaProducer | TotalPeakThreads | PeakThreadCount | Total number of currently running threads | Count |
| KafkaProducer | Total Live Threads | ThreadCount | The total number of threads that are running. A thread automatically expires once it completes its execution. | Count |
| KafkaProducer | Thread Count | ThreadCount | Total number of threads currently running in the system. | Count |
| KafkaProducer | Total Started Threads | TotalStartedThreadCount | Total number of threads that have been started since the application started. | Count |
| KafkaProducer | Heap Memory Usage | HeapMemoryUsage-used | Total amount of heap memory being used by the application. | Bytes |
| KafkaProducer | Max NonHeap Memory | NonHeapMemoryUsage-committed | the maximum amount of non-heap memory used by the HEAL Appnomic software. | Kilobytes |
| KafkaProducer | Max Heap Memory | HeapMemoryUsage-committed | the maximum amount of heap memory used by the HEAL Appnomic software. | Kilobytes |
| KafkaProducer | NonHeap Memory Usage | NonHeapMemoryUsage-used | Current Non-heap memory usage (in MB) of the server. | Bytes |
| KafkaProducer | Process CPU Load | ProcessCpuLoad | The percentage of CPU usage by the process running the server. | Percentage |
| KafkaProducer | Collection Count | CollectionCount | Total number of collections that have occurred. | Count |
| KafkaProducer | Collection Time | CollectionTime | Approximate accumulated collection elapsed time in milliseconds. | Milliseconds |

## Related documentation {#related-documentation}

-   [Control Center configuration](supporting-kafka-component.md)
-   [Supported technology](supported-technologies-kafka-producer.md)
