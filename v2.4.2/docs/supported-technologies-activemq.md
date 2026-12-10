---
title: "Apache ActiveMQ"
description: "Monitor Apache ActiveMQ 5.14.4 through its JMX interface."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T09:58:15.728Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "c95d7b65-5af3-4c57-9a65-95e13a33c08c"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| Queue | Apache ActiveMQ | 5.14.4 |

## Monitoring Strategies for Components {#monitoring-strategies-for-components}

Apache ActiveMQ is monitored using its JMX interface. HEAL’s Component Agent connects to ActiveMQ’s JMX server to collect various performance metrics and operational statistics. These metrics are then pushed to HEAL’s Ingestion API layer for further analysis and monitoring.

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| Apache ActiveMQ | Memory Percent Usage | apacheactivemqbroker##@@##MemoryPercentUsage | Percent of memory limit used. | Percentage |
| Apache ActiveMQ | Uptime Millis | apacheactivemqbroker##@@##UptimeMillis | Uptime of the broker in milliseconds. | Milliseconds |
| Apache ActiveMQ | Current Connections Count | apacheactivemqbroker##@@##CurrentConnectionsCount | Attribute exposed for management | Count |
| Apache ActiveMQ | Total Connections Count | apacheactivemqbroker##@@##TotalConnectionsCount | Attribute exposed for management | Count |
| Apache ActiveMQ | Total Enqueue Count | apacheactivemqbroker##@@##TotalEnqueueCount | Number of messages that have been sent to the broker. | Count |
| Apache ActiveMQ | Total Dequeue Count | apacheactivemqbroker##@@##TotalDequeueCount | Number of messages that have been acknowledged on the broker. | Count |
| Apache ActiveMQ | Total Consumer Count | apacheactivemqbroker##@@##TotalConsumerCount | Number of message consumers subscribed to destinations on the broker. | Count |
| Apache ActiveMQ | Total Producer Count | apacheactivemqbroker##@@##TotalProducerCount | Number of message producers active on destinations on the broker. | Count |
| Apache ActiveMQ | Total Message Count | apacheactivemqbroker##@@##TotalMessageCount | Number of unacknowledged messages on the broker. | Count |
| Apache ActiveMQ | Store Percent Usage | apacheactivemqbroker##@@##StorePercentUsage | Percent of store limit used. | Percentage |
| Apache ActiveMQ | Queue Size | apacheactivemqqueue##@@##QueueSize | Number of messages in the destination which are yet to be consumed. Potentially dispatched but unacknowledged. | Count |
| Apache ActiveMQ | Producer Count | apacheactivemqqueue##@@##ProducerCount | Number of producers publishing to this destination | Count |
| Apache ActiveMQ | Consumer Count | apacheactivemqqueue##@@##ConsumerCount | Number of consumers subscribed to this destination. | Count |
| Apache ActiveMQ | Enqueue Count | apacheactivemqqueue##@@##EnqueueCount | Number of messages that have been sent to the destination. | Count |
| Apache ActiveMQ | Dequeue Count | apacheactivemqqueue##@@##DequeueCount | Number of messages that have been acknowledged (and removed from) from the destination. | Count |
| Apache ActiveMQ | Memory Percent Usage | apacheactivemqqueue##@@##MemoryPercentUsage | The percentage of the memory limit used | Percentage |
| Apache ActiveMQ | Dispatch Count | apacheactivemqqueue##@@##DispatchCount | Number of messages that have been delivered (but potentially not acknowledged) to consumers. | Count |
| Apache ActiveMQ | Expired Count | apacheactivemqqueue##@@##ExpiredCount | Number of messages that have been expired. | Count |
| Apache ActiveMQ | Average Enqueue Time | apacheactivemqqueue##@@##AverageEnqueueTime | Average time a message has been held this destination. | Count |
| Apache ActiveMQ | Max Enqueue Time | apacheactivemqqueue##@@##MaxEnqueueTime | The longest time a message has been held this destination. | Count |
| Apache ActiveMQ | Min Enqueue Time | apacheactivemqqueue##@@##MinEnqueueTime | The shortest time a message has been held this destination. | Count |
| Apache ActiveMQ | Average Blocked Time | apacheactivemqqueue##@@##AverageBlockedTime | get the average time (ms) a message is blocked for Flow Control | Count |

## Related documentation {#related-documentation}

-   [Prerequisites and installation](prereq-mq-activemq.md)
-   [Control Center configuration](supporting-apache-activemq.md)
-   [Supported technology](supported-technologies-activemq.md)
