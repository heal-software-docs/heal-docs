---
title: "AWS"
description: "AWS monitoring via CloudWatch metrics collected by HEAL's AWS connector."
reading_time: 3
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T09:58:15.026Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "99f61424-22c6-45f6-b068-005a4357af3c"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| Cloud Platform | AWS | All |

## Monitoring Strategies for Components {#monitoring-strategies-for-components}

Monitoring AWS environments is achieved using AWS CloudWatch metrics, collected by HEAL’s AWS connector. This data includes performance metrics, operational statistics, and resource utilization for various AWS services.

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| AWS | Bucket Size Bytes | AWS\_BUCKET\_SIZE\_BYTES | The size of each hash bucket in bytes. | Bytes |
| AWS | Number Of Objects | AWS\_NUMBER\_OF\_OBJECTS | Total number of Java objects created. | Count |
| AWS | Network Packets In | AWS\_NETWORK\_PACKETS\_IN | The number of packets received by the instance on all network interfaces. | Count |
| AWS | Network Packets Out | AWS\_NETWORK\_PACKETS\_OUT | The number of packets sent out by the instance on all network interfaces. | Count |
| AWS | CPU Utilization | AWS\_CPU\_UTILIZATION | The percentage of allocated EC2 compute units that are currently in use on the instance. | Percentage |
| AWS | Network In | AWS\_NETWORK\_IN | The number of bytes received by the instance on all network interfaces. | Count |
| AWS | Network Out | AWS\_NETWORK\_OUT | The number of bytes sent out by the instance on all network interfaces. | Count |
| AWS | Disk Read Bytes | AWS\_DISK\_READ\_BYTES | Bytes read from all instance store volumes available to the instance. | Bytes |
| AWS | Disk Write Bytes | AWS\_DISK\_WRITE\_BYTES | Bytes written to all instance store volumes available to the instance. | Bytes |
| AWS | Disk Read Ops | AWS\_DISK\_READ\_OPS | Completed read operations from all instance store volumes available to the instance in a specified period of time. | Count |
| AWS | Disk Write Ops | AWS\_DISK\_WRITE\_OPS | Completed write operations to all instance store volumes available to the instance in a specified period of time. | Count |
| AWS | Status Check Failed System | AWS\_STATUS\_CHECK\_FAILED\_SYSTEM | Reports whether the instance has passed the system status check in the last minute. | Count |
| AWS | Status Check Failed Instance | AWS\_STATUS\_CHECK\_FAILED\_INSTANCE | Reports whether the instance has passed the instance status check in the last minute. | Count |
| AWS | Status Check Failed | AWS\_STATUS\_CHECK\_FAILED | Reports whether the instance has passed both the instance status check and the system status check in the last minute. | Count |
| AWS | EBS IO Balance Percentage | AWS\_EBS\_IO\_BALANCE\_PERCENT | Provides information about the percentage of I/O credits remaining in the burst bucket | Percentage |
| AWS | EBS Byte Balance Percentage | AWS\_EBS\_BYTE\_BALANCE\_PERCENT | Provides information about the percentage of throughput credits remaining in the burst bucket. | Percentage |
| AWS | EBS Read Ops | AWS\_EBS\_READ\_OPS | Completed read operations from all Amazon EBS volumes attached to the instance in a specified period of time. | Count |
| AWS | EBS Read Bytes | AWS\_EBS\_READ\_BYTES | Bytes read from all EBS volumes attached to the instance in a specified period of time. | Bytes |
| AWS | EBS Write Ops | AWS\_EBS\_WRITE\_OPS | Completed write operations to all EBS volumes attached to the instance in a specified period of time. | Count |
| AWS | EBS Write Bytes | AWS\_EBS\_WRITE\_BYTES | Bytes written to all EBS volumes attached to the instance in a specified period of time. | Bytes |
| AWS | Volume Read Bytes | AWS\_VOLUME\_READ\_BYTES | Shows the total number of bytes read from a storage device. | Bytes |
| AWS | Volume Total Read Time | AWS\_VOLUME\_TOTAL\_READ\_TIME | Represents the total time taken to read data from a storage device. | Seconds |
| AWS | Volume Read Ops | AWS\_VOLUME\_READ\_OPS | Indicates the number of read operations performed on a storage device. | Count |
| AWS | Volume Write Ops | AWS\_VOLUME\_WRITE\_OPS | Indicates the number of write operations performed on a storage device. | Count |
| AWS | Volume Idle Time | AWS\_VOLUME\_IDLE\_TIME | Represents the total amount of time a storage device was idle. | Seconds |
| AWS | Volume Queue Length | AWS\_VOLUME\_QUEUE\_LENGTH | Refers to the number of I/O requests that are waiting to be processed. | Count |
| AWS | Volume Write Bytes | AWS\_VOLUME\_WRITE\_BYTES | Shows the total number of bytes written to a storage device. | Bytes |
| AWS | Volume Total Write Time | AWS\_VOLUME\_TOTAL\_WRITE\_TIME | Represents the total time taken to write data to a storage device. | Seconds |
| AWS | Burst Balance | AWS\_BURST\_BALANCE | Difference between the current balance and the expected balance in a burst scenario. | Count |
| AWS | Disk Used Percent | AWS\_DISK\_USED\_PERCENT | The percentage of disk space that is currently being used. | Percentage |
| AWS | Cpu Usage Idle | AWS\_CPU\_USAGE\_IDLE | The percentage of CPU time spent in the idle state. | Seconds |
| AWS | Cpu Usage Io Wait | AWS\_CPU\_USAGE\_IOWAIT | The percentage of CPU time spent waiting for input/output operations. | Seconds |
| AWS | Swap Used Percent | AWS\_SWAP\_USED\_PERCENT | Percentage of swap memory used on the system. | Percentage |
| AWS | Net Bytes Sent | AWS\_NET\_BYTES\_SENT | Total bytes sent over network | Bytes |
| AWS | Net Packets Sent | AWS\_NET\_PACKETS\_SENT | Total packets sent over network | Count |
| AWS | Net Packets Recv | AWS\_NET\_PACKETS\_RECV | Total packets received over network | Count |
| AWS | Disk IO Writes | AWS\_DISKIO\_WRITES | The number of disk write operations. | Count |
| AWS | Disk IO Read Bytes | AWS\_DISKIO\_READ\_BYTES | The number of bytes read from disk. | Bytes |
| AWS | Mem Used Percent | AWS\_MEM\_USED\_PERCENT | Percentage of memory used | Percentage |
| AWS | Certificate Expiry Days | CERTIFICATE\_EXPIRY\_DAYS | Indicates the number of days remaining until the server certificate expires. | Count |

## Related documentation {#related-documentation}

-   [Prerequisites](aws-connector-prerequisites.md)
-   [Installation and setup](setting-up-aws-connector.md)
-   [Supported technology](supported-technologies-aws.md)
