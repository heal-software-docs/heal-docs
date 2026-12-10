---
title: "Kafka Server"
description: "Kafka Server support and JMX-based metric collection in HEAL."
reading_time: 6
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T09:58:14.216Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "a107f02f-049a-4ea5-a832-8fe1c3923459"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| Queue | KafkaServer | 2.2.0 |

## Monitoring Strategies for Components {#monitoring-strategies-for-components}

Metrics’ collection is done using JMX. Once JMX is enabled, HEAL’s Component Agent will source metrics from Kafka via the JMX port and push the metrics to HEAL’s Ingestion API layer.

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| KafkaServer | Under Replicated Partitions | kafka\_UnderReplicatedPartitions##@@##Value | Number of unreplicated partitions | Count |
| KafkaServer | Isr Shrinks Per Sec | kafka\_IsrShrinksPerSec##@@##OneMinuteRate | Rate at which the pool of in-sync replicas (ISRs) shrinks | Seconds |
| KafkaServer | Isr Expands Per Sec | kafka\_IsrExpandsPerSec##@@##OneMinuteRate | Rate at which the pool of in-sync replicas (ISRs) expands | Seconds |
| KafkaServer | Active Controller Count | kafka\_ActiveControllerCount##@@##Value | the number of active controllers currently running. | Count |
| KafkaServer | Offline Partitions Count | kafka\_OfflinePartitionsCount##@@##Value | Number of partitions that are offline in a database table. | Count |
| KafkaServer | Leader Election Rate And Time Ms | kafka\_LeaderElectionRateAndTimeMs##@@##OneMinuteRate | Leader election rate and latency | Seconds |
| KafkaServer | Unclean Leader Elections Per Sec | kafka\_UncleanLeaderElectionsPerSec##@@##OneMinuteRate | Number of unclean elections per second | Seconds |
| KafkaServer | Total Time Ms For Produce | kafka\_TotalTimeMsForProduce##@@##Count | Total time (in ms) to serve the specified request | Milliseconds |
| KafkaServer | Total Time Ms For Fetch Consumer | kafka\_TotalTimeMsForFetchConsumer##@@##Count | Total time (in ms) to serve the specified request | Milliseconds |
| KafkaServer | Total Time Ms For Fetch Follower | kafka\_TotalTimeMsForFetchFollower##@@##Count | Total time (in ms) to serve the specified request | Milliseconds |
| KafkaServer | Purgatory Size For Produce Delayed Operation | kafka\_PurgatorySizeForProduceDelayedOperation##@@##Value | Number of requests waiting in producer purgatory | Count |
| KafkaServer | Purgatory Size For Fetch Delayed Operation | kafka\_PurgatorySizeForFetchDelayedOperation##@@##Value | Number of requests waiting in fetch purgatory | Count |
| KafkaServer | Bytes In Per Sec | kafka\_BytesInPerSec##@@##OneMinuteRate | The average number of bytes received per second over a period of time. | Seconds |
| KafkaServer | Bytes Out Per Sec | kafka\_BytesOutPerSec##@@##OneMinuteRate | The average number of bytes sent per second over a period of time. | Seconds |
| KafkaServer | Requests Per Second For Produce | kafka\_RequestsPerSecondForProduce##@@##OneMinuteRate | Number of producer requests per second | Seconds |
| KafkaServer | Requests Per Second For Fetch Consumer | kafka\_RequestsPerSecondForFetchConsumer##@@##OneMinuteRate | Number of consumer requests per second | Seconds |
| KafkaServer | Requests Per Second For Fetch Follower | kafka\_RequestsPerSecondForFetchFollower##@@##OneMinuteRate | Number of follower requests per second | Seconds |
| KafkaServer | Total Daemon Threads | DaemonThreadCount | The total number of threads available in a process. Daemon threads include started and alive threads too. | Count |
| KafkaServer | TotalPeakThreads | PeakThreadCount | Total number of currently running threads | Count |
| KafkaServer | Total Live Threads | ThreadCount | The total number of threads that are running. A thread automatically expires once it completes its execution. | Count |
| KafkaServer | Thread Count | ThreadCount | Total number of threads currently running in the system. | Count |
| KafkaServer | Total Started Threads | TotalStartedThreadCount | Total number of threads that have been started since the application started. | Count |
| KafkaServer | Heap Memory Usage | HeapMemoryUsage-used | Total amount of heap memory being used by the application. | Bytes |
| KafkaServer | Max NonHeap Memory | NonHeapMemoryUsage-committed | the maximum amount of non-heap memory used by the HEAL Appnomic software. | Kilobytes |
| KafkaServer | Max Heap Memory | HeapMemoryUsage-committed | the maximum amount of heap memory used by the HEAL Appnomic software. | Kilobytes |
| KafkaServer | NonHeap Memory Usage | NonHeapMemoryUsage-used | Current Non-heap memory usage (in MB) of the server. | Bytes |
| KafkaServer | Process CPU Load | ProcessCpuLoad | The percentage of CPU usage by the process running the server. | Percentage |
| KafkaServer | Collection Count | CollectionCount | Total number of collections that have occurred. | Count |
| KafkaServer | Collection Time | CollectionTime | Approximate accumulated collection elapsed time in milliseconds. | Milliseconds |
| KafkaServer | Consumer | kafka\_fetch-Consumer##@@##OneMinuteRate | the number of entities that receive data from a source. | Count |
| KafkaServer | Produce | kafka\_fetch-Produce##@@##OneMinuteRate | The total number of produced items. | Count |
| KafkaServer | CPU Seconds Total | KUBE\_KAFKA\_CPU\_SECONDS\_TOTAL | Total user and system CPU time spent in seconds | Count |
| KafkaServer | JVM Buffer Pool Used | KUBE\_KAFKA\_JVM\_BUFFER\_POOL\_USED | Used bytes of a given JVM buffer pool | Bytes |
| KafkaServer | JVM Buffer Pool Total | KUBE\_KAFKA\_JVM\_BUFFER\_POOL\_TOTAL | Bytes capacity of a given JVM buffer pool | Bytes |
| KafkaServer | JVM Buffer Used | KUBE\_KAFKA\_JVM\_BUFFER\_USED | Used buffers of a given JVM buffer pool | Count |
| KafkaServer | JVM Buffer Total | KUBE\_KAFKA\_JVM\_BUFFER\_TOTAL | Total bytes allocated in a given JVM memory pool | Bytes |
| KafkaServer | JVM Heap Memory Used | KUBE\_KAFKA\_JVM\_HEAP\_MEMORY\_USED | Used bytes of a given JVM | Bytes |
| KafkaServer | JVM NonHeap Memory Used | KUBE\_KAFKA\_JVM\_NONHEAP\_MEMORY\_USED | Used bytes of a given JVM | Bytes |
| KafkaServer | JVM Heap Memory Committed | KUBE\_KAFKA\_JVM\_HEAP\_MEMORY\_COMMITTED | Committed (bytes) of a given JVM memory | Bytes |
| KafkaServer | JVM NonHeap Memory Committed | KUBE\_KAFKA\_JVM\_NONHEAP\_MEMORY\_COMMITTED | Committed (bytes) of a given JVM memory | Bytes |
| KafkaServer | JVM Heap Memory Max | KUBE\_KAFKA\_JVM\_HEAP\_MEMORY\_MAX | Max (bytes) of a given JVM memory | Bytes |
| KafkaServer | JVM NonHeap Memory Max | KUBE\_KAFKA\_JVM\_NONHEAP\_MEMORY\_MAX | Max (bytes) of a given JVM memory | Bytes |
| KafkaServer | JVM Threads New | KUBE\_KAFKA\_JVM\_THREADS\_NEW | Current count of threads by new state | Count |
| KafkaServer | JVM Threads Terminated | KUBE\_KAFKA\_JVM\_THREADS\_TERMINATED | Current count of threads by terminate state | Count |
| KafkaServer | JVM Threads runnerable | KUBE\_KAFKA\_JVM\_THREADS\_RUNNERABLE | Current count of threads by runnerable state | Count |
| KafkaServer | JVM Threads Blocked | KUBE\_KAFKA\_JVM\_THREADS\_BLOCKED | Current count of threads by blocked state | Count |
| KafkaServer | JVM Threads Waiting | KUBE\_KAFKA\_JVM\_THREADS\_WAITING | Current count of threads by waiting state | Count |
| KafkaServer | JVM Threads Time waiting | KUBE\_KAFKA\_JVM\_THREADS\_TIME\_WAITING | Current count of threads by time waiitng state | Count |
| KafkaServer | JVM Threads Time Current | KUBE\_KAFKA\_JVM\_THREADS\_TIME\_CURRENT | Current thread count of a JVM | Count |
| KafkaServer | JVM Threads Time Daemon | KUBE\_KAFKA\_JVM\_THREADS\_TIME\_DAEMON | Daemon thread count of a JVM | Count |
| KafkaServer | JVM Threads Time Peak | KUBE\_KAFKA\_JVM\_THREADS\_TIME\_PEAK | Peak thread count of a JVM | Count |
| KafkaServer | JVM Threads Time DeadLock | KUBE\_KAFKA\_JVM\_THREADS\_TIME\_DEADLOCK | Cycles of JVM-threads that are in deadlock waiting to acquire object monitors or ownable synchronizers | Count |
| KafkaServer | Produce Latency per Broker | KUBE\_KAFKA\_PRODUCE\_LATENCY\_PER\_BROKER | Produce Latency per Broker | Count |
| KafkaServer | Produce Request Per Broker | KUBE\_KAFKA\_PRODUCE\_REQUEST\_PER\_BROKER | Produce Request Per Broker | Count |
| KafkaServer | Failed Produce Request Per Broker | KUBE\_KAFKA\_FAILED\_PRODUCE\_REQUEST\_PER\_BROKER | Failed Produce Request Per Broker | Count |
| KafkaServer | Failed Produce Request Per Topic | KUBE\_KAFKA\_FAILED\_PRODUCE\_REQUEST\_PER\_TOPIC | Failed Produce Request Per Topic | Count |
| KafkaServer | Failed Fetch Request Per Broker | KUBE\_KAFKA\_FAILED\_FETCH\_REQUEST\_PER\_BROKER | Failed Fetch Request Per Broker | Count |
| KafkaServer | Failed Fetch Request Per Topic | KUBE\_KAFKA\_FAILED\_FETCH\_REQUEST\_PER\_TOPIC | Failed Fetch Request Per Topic | Count |
| KafkaServer | Fetch Follower Request Per Broker | KUBE\_KAFKA\_FETCH\_FOLLOWER\_REQUEST\_PER\_BROKER | Fetch Follower Request Per Broker | Count |
| KafkaServer | Fetch Consumer Request Per Broker | KUBE\_KAFKA\_FETCH\_CONSUMER\_REQUEST\_PER\_BROKER | Fetch Consumer Request Per Broker | Count |
| KafkaServer | Partitions | kafka-ReplicaManager-PartitionCount##@@##Value | Total number of partitions across all topics in the cluster. | Count |
| KafkaServer | Leaders | kafka-ReplicaManager-LeaderCount##@@##Value | Total number of leaders across all topics in the cluster. | Count |
| KafkaServer | Under Min Isr Partitions | kafka-ReplicaManager-UnderMinIsrPartitionCount##@@##Value | Number of partitions below the minimum ISR. | Count |
| KafkaServer | Request Handler Avg Idle Percent | kafka-KafkaRequestHandlerPool-RequestHandlerAvgIdlePercent##@@##OneMinuteRate | Average idle percentage of the request handler threads in the Kafka broker’s thread pool. | Percentage |
| KafkaServer | Request Queue Size | kafka-RequestChannel-RequestQueueSize##@@##Value | Current size of the request queue. | Count |
| KafkaServer | Response Queue Size | kafka-RequestChannel-ResponseQueueSize##@@##Value | Current size of the response queue. | Count |
| KafkaServer | Event Queue Size | kafka-EventQueueSize##@@##Value | Size of the event queue in the controller. Events are actions that must be performed by the controller, such as creating a new topic or moving a partition to a new broker. if the value continuously increases or stays at a high value, the controller may be stuck and unable to perform the required actions. | Count |
| KafkaServer | Log Size | kafka-Log-Size##@@##Value | Size of a specific partition’s log in bytes. | Bytes |
| KafkaServer | Num Log Segments | kafka-Log-NumLogSegments##@@##Value | Number of log segments in a specific partition. | Count |
| KafkaServer | Log End Offset | kafka-Log-LogEndOffset##@@##Value | Offset of the last message in a specific partition’s log | Count |
| KafkaServer | Log Start Offset | kafka-Log-LogStartOffset##@@##Value | Offset of the first message in a specific partition’s log | Count |
| KafkaServer | Bytes In | kafka-BrokerTopicMetrics-BytesInPerSec##@@##OneMinuteRate | Rate of incoming bytes per second for a specific topic | Bytes |
| KafkaServer | Bytes Out | kafka-BrokerTopicMetrics-BytesOutPerSec##@@##OneMinuteRate | Rate of outgoing bytes per second for a specific topic. | Bytes |
| KafkaServer | Failed Fetch Requests | kafka-BrokerTopicMetrics-FailedFetchRequestsPerSec##@@##OneMinuteRate | Rate of fetch requests that failed per second for a specific topic. | Count |
| KafkaServer | Failed Produce Requests | kafka-BrokerTopicMetrics-FailedProduceRequestsPerSec##@@##OneMinuteRate | Rate of produce requests that failed per second for a specific topic. | Count |
| KafkaServer | Messages In | kafka-BrokerTopicMetrics-MessagesInPerSec##@@##OneMinuteRate | Incoming message rate per second for a specific topic. | Count |
| KafkaServer | Total Fetch Requests | kafka-BrokerTopicMetrics-TotalFetchRequestsPerSec##@@##OneMinuteRate | Total rate of fetch requests (successful and failed) per second for a specific topic. | Count |
| KafkaServer | Total Produce Requests | kafka-BrokerTopicMetrics-TotalProduceRequestsPerSec##@@##OneMinuteRate | Total rate of produce requests (successful and failed) per second for a specific topic. | Count |
| KafkaServer | Socket Server | kafka-SocketServerMetrics##@@##connection-creation-rate | Rate at which new connections are being created on a specific network processor of a specific listener in the Kafka broker. | Count |
| KafkaServer | Network Idle | kafka-Network-IdlePercent##@@##Value | Percentage of time the specified network processor is idle. The networkProcessor specifies the ID of the network processor to monitor. | MilliSeconds |
| KafkaServer | Requests Per Second | kafka-RequestMetrics-RequestsPerSec##@@##Count | Rate at which requests are being processed by the Kafka broker per second. | Milliseconds |
| KafkaServer | Request Queue Time | kafka-RequestMetrics-RequestQueueTimeMs##@@##Count | Time (in milliseconds) that a request spends waiting in the broker’s request queue before being processed. | Milliseconds |
| KafkaServer | Total Time | kafka-RequestMetrics-TotalTimeMs##@@##Count | Total time (in milliseconds) that a request takes to complete, from the time it is received by the broker to the time the response is sent back to the client. | Milliseconds |
| KafkaServer | Local Time | kafka-RequestMetrics-LocalTimeMs##@@##Count | Time (in milliseconds) that a request spends being processed by the broker on the local machine. | Milliseconds |
| KafkaServer | Remote Time | kafka-RequestMetrics-RemoteTimeMs##@@##Count | Time (in milliseconds) that a request spends being processed by other brokers in the cluster. | Milliseconds |
| KafkaServer | Throttle Time | kafka-RequestMetrics-ThrottleTimeMs##@@##Count | Time (in milliseconds) that a request spends being throttled by the broker. Throttling occurs when the broker determines that a client is sending too many requests too quickly and needs to be slowed down. | Milliseconds |
| KafkaServer | Response Queue Time | kafka-RequestMetrics-ResponseQueueTimeMs##@@##Count | Time (in milliseconds) that a response spends waiting in the broker’s response queue before being sent back to the client. | Milliseconds |
| KafkaServer | Response Send Time | kafka-RequestMetrics-ResponseSendTimeMs##@@##Count | Time (in milliseconds) that a response takes to be sent back to the client after it has been generated by the broker. | Milliseconds |
| KafkaServer | Messages in Partition | kafka-Messages-in-Partition | Messages in Partition | Count |
| KafkaServer | Writes Miss | Writes\_Miss\_Percentage | Writes Miss Percentage measures the rate of failed write attempts compared to total write requests in Kafka. | Percentage |
| KafkaServer | Partition Last Stable Offset Lag | KUBE\_KAFKA\_CLUSTER\_PARTITION\_LASTSTABLEOFFSETLAG | Lag between the last stable offset and the current log end offset. | Count |
| KafkaServer | Consumer Lag | KUBE\_KAFKA\_FETCHERLAGMETRICS\_CONSUMERLAG | Lag in messages between replica and leader | Count |
| KafkaServer | Active Connection | KUBE\_KAFKA\_LISTENERS\_ACTIVE\_CONNECTION\_COUNT | Current number of open connections | Count |
| KafkaServer | Rate of new connections | KUBE\_KAFKA\_NETWORK\_LISTENERS\_CONNECTION\_CREATION\_RATE | Rate of new connections | Count |
| KafkaServer | Rate of closed connections | KUBE\_KAFKA\_SERVER\_SOCKET\_SERVER\_METRICS\_CONNECTION\_CLOSE\_RATE | Rate at which connections are closed | Count |
| KafkaServer | Failed auth attempts per listener | KUBE\_KAFKA\_NETWORK\_LISTENERS\_FAILED\_AUTHENTICATION | Number of failed authentication attempts | Count |
| KafkaServer | Acceptor Blocked | KUBE\_KAFKA\_NETWORK\_ACCEPTOR\_ACCEPTORBLOCKEDPERCENT\_COUNT\_TOTAL | 'Total occurrences of acceptor being blocked (due to CPU, IO, etc.)' | Count |
| KafkaServer | Connection Closed | KUBE\_KAFKA\_SERVER\_SOCKET\_SERVER\_METRICS\_CONNECTION\_CLOSE | Total number of connections closed | Count |
| KafkaServer | Total Connection | KUBE\_KAFKA\_SERVER\_SOCKET\_SERVER\_METRICS\_CONNECTION\_COUNT | Current number of active connections | Count |
| KafkaServer | Connection Creation Rate | KUBE\_KAFKA\_SERVER\_SOCKET\_SERVER\_METRICS\_CONNECTION\_CREATION\_RATE | New connections per minute | Count |
| KafkaServer | Failed auth attempts per listener | KUBE\_KAFKA\_SERVER\_SOCKET\_SERVER\_METRICS\_FAILED\_AUTHENTICATION\_RATE | failures/second Failed authentications per minute | Count |
| KafkaServer | Incoming Bytes | KUBE\_KAFKA\_SERVER\_SOCKET\_SERVER\_METRICS\_INCOMING\_BYTE | Rate of bytes received | Bytes |
| KafkaServer | Outgoing Bytes | KUBE\_KAFKA\_SERVER\_SOCKET\_SERVER\_METRICS\_OUTGOING\_BYTE | Rate of bytes sent | Bytes |
| KafkaServer | IO Time | KUBE\_KAFKA\_SERVER\_SOCKET\_SERVER\_METRICS\_IO\_TIME\_NS | time spent in I/O operations | Count |
| KafkaServer | IO Wait | KUBE\_KAFKA\_SERVER\_SOCKET\_SERVER\_METRICS\_IO\_WAIT\_RATIO | Proportion of time waiting for IO (wait time / total IO time) | Count |
| KafkaServer | Partition Insync Replicas | KUBE\_KAFKA\_CLUSTER\_PARTITION\_INSYNCREPLICASCOUNT | Total number of in-sync replicas (ISRs) | Count |
| KafkaServer | Total no of Errors | KUBE\_KAFKA\_NETWORK\_REQUESTMETRICS\_ERRORS\_TOTAL | Total number of errors that have occurred while processing network requests on a Kafka broker. | Count |
| KafkaServer | Incoming Bytes | KUBE\_KAFKA\_SERVER\_BROKERTOPICMETRICS\_BYTESIN\_TOTAL | Total number of bytes received by a Kafka broker from producers | Bytes |
| KafkaServer | Outgoing Bytes | KUBE\_KAFKA\_SERVER\_BROKERTOPICMETRICS\_BYTESOUT\_TOTAL | Total number of bytes sent by a Kafka broker to consumers | Bytes |
| KafkaServer | Total Message Received | KUBE\_KAFKA\_SERVER\_BROKERTOPICMETRICS\_MESSAGESIN\_TOTAL | Total number of messages successfully received by a broker from producer | Count |
| KafkaServer | Total no of Request | KUBE\_KAFKA\_SERVER\_SOCKET\_SERVER\_METRICS\_REQUEST | Total number of request broker from producer | Count |

## Related documentation {#related-documentation}

-   [Prerequisites and installation](prereq-mq-kafka.md)
-   [Control Center configuration](supporting-kafka-component.md)
-   [Supported technology](supported-technologies-kafka-server.md)
