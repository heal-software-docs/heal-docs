---
title: "RabbitMQ"
description: "RabbitMQ monitoring through its REST APIs with HEAL producer scripts."
reading_time: 2
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T09:58:16.092Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "f1a961ed-b803-447e-8310-df690b1d094c"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| Queue | RabbitMQ | 3.8, 4.0 |

## Monitoring Strategies for Components {#monitoring-strategies-for-components}

RabbitMQ is monitored using its standard REST APIs. Out of the box producer scripts from HEAL use these APIs to generate metrics, which are then pushed to HEAL’s Ingestion API layer.

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| RabbitMQ | Total Channels | RABBITMQ\_CHANNELS | Shows total number of channels for all virtual hosts | Count |
| RabbitMQ | Total Connections | RABBITMQ\_CONNECTIONS | Shows total number of connections for all virtual hosts | Count |
| RabbitMQ | Total Consumers | RABBITMQ\_CONSUMERS | Shows total number of consumers for all virtual hosts | Count |
| RabbitMQ | Total Exchanges | RABBITMQ\_EXCHANGES | Shows total number of exchanges for all virtual hosts | Count |
| RabbitMQ | Total Queues | RABBITMQ\_QUEUES | Shows total number of queues for all virtual hosts | Count |
| RabbitMQ | DiskReads | RABBITMQ\_MESSAGES\_DISKREADS | The number of times data is read from disk. | PerSecond |
| RabbitMQ | DiskWrites | RABBITMQ\_MESSAGES\_DISKWRITES | The number of times data is written to disk. | PerSecond |
| RabbitMQ | Total Messages Ready | RABBITMQ\_QUEUES\_MESSAGES\_READY | Number of messages that are available to be delivered now. | Count |
| RabbitMQ | Total Messages UnAcknowledged | RABBITMQ\_QUEUES\_MESSAGES\_UNACKNOWLEDGED | Number of messages for which the server is waiting for acknowledgement. | Count |
| RabbitMQ | Total Messages | RABBITMQ\_QUEUES\_MESSAGES\_TOTAL | Total of ready and unacknowledged | Count |
| RabbitMQ | Uptime | RABBITMQ\_NODE\_UPTIME | Time since the Erlang VM started in milliseconds. | MilliSeconds |
| RabbitMQ | File Descriptors Used | RABBITMQ\_NODE\_FD\_USED | Measures the number of file descriptors used by a process. | Count |
| RabbitMQ | Sockets Used | RABBITMQ\_NODE\_SOCKETS\_USED | File descriptors used as sockets. | Count |
| RabbitMQ | Diskspace Free | RABBITMQ\_NODE\_DISKSPACE\_FREE | The amount of disk space available for use. | Bytes |
| RabbitMQ | Memory Used | RABBITMQ\_NODE\_MEMORY\_USED | File descriptors used as sockets. | Bytes |
| RabbitMQ | Queue Consumers | INDIVIDUAL\_QUEUE\_CONSUMERS | Number of consumers for queue. | Count |
| RabbitMQ | Queue Messages Ready | INDIVIDUAL\_QUEUE\_MESSAGES\_READY | Number of messages that are available to be delivered for queue. | PerSecond |
| RabbitMQ | Queue Messages UnAcknowledged | INDIVIDUAL\_QUEUE\_MESSAGES\_UNACKNOWLEDGED | Number of messages for which the server is waiting for acknowledgement in queue. | PerSecond |
| RabbitMQ | Queue Messages | INDIVIDUAL\_QUEUE\_MESSAGES | Total of ready and unacknowledged for queue. | PerSecond |
| RabbitMQ | Queue Pushlish Rate | INDIVIDUAL\_QUEUE\_PUBLISH\_STATS | Rate at which messages are entering the server for queue. | PerSecond |
| RabbitMQ | Queue Ack Rate | INDIVIDUAL\_QUEUE\_ACT\_STATS | Rate at which messages are being acknowledged by consumers for queue. | PerSecond |
| RabbitMQ | Queue Get Rate | INDIVIDUAL\_QUEUE\_GET\_STATS | Rate at which messages not requiring acknowledgement are being delivered in response to basic.get for queue | PerSecond |
| RabbitMQ | Queue Delivery Rate | INDIVIDUAL\_QUEUE\_DELIVERY\_STATS | Rate at which messages are delivered to consumers that use manual acknowledgements for queue. | PerSecond |
| RabbitMQ | Messages published in | INDIVIDUAL\_EXCHANGE\_PUBLISH\_IN | Messages published to an exchange (as a count and a rate per second) | PerSecond |
| RabbitMQ | Messages published out | INDIVIDUAL\_EXCHANGE\_PUBLISH\_OUT | Messages that have left an exchange (as a count and a rate per second) | PerSecond |
| RabbitMQ | Received Rate | INDIVIDUAL\_CONNECTION\_RECEIVED\_COUNT | Rate of incoming requests. | PerSecond |
| RabbitMQ | Sent Rate | INDIVIDUAL\_CONNECTION\_SENT\_COUNT | The rate at which data is sent from the application. | PerSecond |

## Related documentation {#related-documentation}

-   [Prerequisites and installation](prereq-mq-rabbitmq.md)
-   [Supported technology](supported-technologies-rabbitmq.md)
