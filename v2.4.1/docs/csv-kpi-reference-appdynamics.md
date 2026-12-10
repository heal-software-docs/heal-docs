---
title: "AppDynamics KPI reference"
description: "KPI names, identifiers, units and descriptions for AppDynamics in the HEAL component inventory."
reading_time: 5
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:58.159Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "fcaf0a39-7c6d-47f9-aab7-584f1705c65a"
---

Component key: `AppDynamics`. Inventory type: Host.

See also: [AppDynamics Connector](data-source-connector-appdynamics.md).

## AppD Availability {#appd-availability}

Category identifier: `AppD_Availability`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Agent App Availability | `APPD_AGENT_APP_AVAILABILITY` | Count | The percentage of time the Machine Agent was reporting to the Controller In the Server Monitoring UI this provides a percentage with 6 digits of precision (i.e. 100.0000) in other words measuring up to 6 9s of availability. The Standalone Machine Agent sends a heartbeat to the AppDynamics Controller once per minute to indicate the agent is reporting. |
| Agent Machine Availability | `APPD_AGENT_MACHINE_AVAILABILITY` | Count | The percentage of time the Machine Agent was reporting to the Controller. In the Server Monitoring UI this provides a percentage with 6 digits of precision (i.e. 100.0000) in other words measuring up to 6 9s of availability. The Standalone Machine Agent sends a heartbeat to the AppDynamics Controller once per minute to indicate the agent is reporting. |

## Certificate {#certificate}

Category identifier: `Certificate_Exp`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Certificate Expiry Days | `CERTIFICATE_EXPIRY_DAYS` | Count | Indicates the number of days remaining until the server certificate expires. |

## CPU {#cpu}

Category identifier: `AppD_CPU`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| CPU PercentageBusy | `APPD_CPU_PERCENT_BUSY` | Percentage | The percentage of time the CPU was busy processing system or user requests plus CPU Stolen. |
| CPU PercentageStolen | `APPD_CPU_PERCENT_STOLEN` | Percentage | Usually stolen time is the percentage of time a virtual CPU waits for a real CPU while the hypervisor is servicing another virtual processor. Note: CPU % Stolen is not available for Windows Servers. |
| CPU PercentageIdle | `APPD_CPU_PERCENT_IDLE` | Percentage | The percentage of time the CPU was idle the CPU had completed its tasks and has nothing to do. |
| CPU IOWait | `APPD_CPU_IO_WAIT` | Count | The percentage of time the CPU spent waiting for an I/O request. |
| CPU System | `APPD_CPU_SYSTEM` | Count | The percentage of time the CPU was busy processing kernel code. |
| CPU User | `APPD_CPU_USER` | Count | The percentage of time the CPU was busy processing non-kernel code. |

## Disks {#disks}

Category identifier: `AppD_Disks`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Disks KB read/sec | `APPD_DISKS_KB_READ_PER_SEC` | Count | The average rate of data read per second (all disks and partitions). |
| Disks KB written/sec | `APPD_DISKS_KB_WRITE_PER_SEC` | Count | The average rate of data written per second (all disks and partitions). |
| Disks Reads/sec | `APPD_DISK_READS_PER_SEC` | Count | Number of read operations per second (all disks and partitions). |
| Disks Writes/sec | `APPD_DISK_WRITES_PER_SEC` | Count | Number of write operations per second (all disks and partitions). |

## Memory {#memory}

Category identifier: `AppD_Memory`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Memory Buffer (MB) | `APPD_MEMORY_BUFFER` | Bytes | The amount of physical memory in megabytes used by the operating system as a buffer for data access. |
| Memory Cache (MB) | `APPD_MEMORY_CACHE` | Bytes | The amount of physical memory in megabytes used by the operating system as a cache for file system data. |
| Memory Client Percentage | `APPD_MEMORY_CLIENT_PERCENT` | Percentage | The percentage of total memory used by the client processes in the system. |
| Memory Comp Percentage | `APPD_MEMORY_COMP_PERCENT` | Percentage | The percentage of total memory used by the compression processes in the system. |
| Memory Free Percentage | `APPD_MEMORY_FREE_PERCENT` | Percentage | Percentage of free or unused memory available for processes. |
| Memory Free (MB) | `APPD_MEMORY_FREE_MB` | Bytes | The total amount of free or unused memory available for processes. |
| Memory Non-Comp Percentage | `APPD_MEMORY_NON_COMP_PERCENT` | Percentage | The percentage of total memory used by the non-compression processes in the system. |
| Memory PGA (MB) | `APPD_MEMORY_PGA_MB` | Bytes | The amount of memory in megabytes used by the Oracle server process for sorting and joining operations. |
| Memory SGA (MB) | `APPD_MEMORY_SGA_MB` | Bytes | The amount of memory in megabytes used by the Oracle system global area. |
| Memory Total (MB) | `APPD_MEMORY_TOTAL_MB` | Bytes | The total amount of physical memory in megabytes in the system. |
| Memory Used Percentage | `APPD_MEMORY_USED_PERCENT` | Percentage | The percentage of total memory used in the system. |
| Memory Used (MB) | `APPD_MEMORY_USED_MB` | Bytes | The amount of physical memory in megabytes currently in use in the system. |

## Network {#network}

Category identifier: `AppD_Network`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Network Incoming Errors | `APPD_NETWORK_INCOMING_ERRORS` | Count | The number of incoming packets with errors. |
| Network Incoming Errors/min | `APPD_NETWORK_INCOMING_ERRORS_PM` | Count | the rate of incoming packet errors the network incurs every minute. Not available for Linux Servers. |
| Network Incoming KB | `APPD_NETWORK_INCOMING_KB` | Bytes | The volume of data received by all monitored network devices. |
| Network Incoming KB/sec | `APPD_NETWORK_INCOMING_KB_SEC` | Bytes | The amount of data per second received by all monitored network devices. |
| Network Incoming packets | `APPD_NETWORK_INCOMING_PACKETS` | Count | The number of data packets per second received by all monitored network devices. |
| Network Incoming packets/sec | `APPD_NETWORK_INCOMING_PACKETS_SEC` | Count | The number of data packets per second received by all monitored network devices. |
| Network Outgoing Errors | `APPD_NETWORK_OUTGOING_ERRORS` | Count | The number of outgoing packets with errors. |
| Network Outgoing Errors/min | `APPD_NETWORK_OUTGOING_ERRORS_PER_MIN` | Count | the rate of outgoing packet errors the network incurs every minute. Not available for Linux Servers. |
| Network Outgoing KB | `APPD_NETWORK_OUTGOING_KB` | Bytes | The volume of data sent by all monitored network devices. |
| Network Outgoing KB/sec | `APPD_NETWORK_OUTGOING_KB_SEC` | Bytes | The volume of data sent per second by all monitored network devices. |
| Network Outgoing packets | `APPD_NETWORK_OUTGOING_PACKETS` | Count | The number of packets sent by all monitored network devices. |
| Network Outgoing packets/sec | `APPD_NETWORK_OUTGOING_PACKETS_SEC` | Count | The number of data packets sent per second by all monitored network devices. |

## Transaction Discovery {#transaction-discovery}

Category identifier: `AppD_Transaction_Discovery`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Agent Business Transactions Registration Failed | `APPD_AGENT_BUSINESS_TXN_REG_FAILED` | Count | For the selected time range indicates the number of unsuccessful registrations for the business transaction. New business transactions are posted to the Controller for registration every 10 seconds. Registration failure may be because the registration limit for the Controller was reached. In this case you may want to review the business transactions that you are currently monitoring and refine business transaction discovery for your agents. |
| Agent Business Transactions Registration Successful | `APPD_AGENT_BUSINESS_TXN_REG_SUCCESS` | Count | For the selected time range indicates the number of successful registrations of new business transactions. New business transactions are posted to the Controller for registration every 10 seconds. |
| Agent Business Transactions Unmonitored Calls per Minute | `APPD_AGENT_BUSINESS_TXN_UM_CPM` | Count | Number of business transactions which were not monitored by agent. Number of business transactions detected in excess of the business transaction limit. Instead of tracking all business transactions by default AppDynamics tracks a max of 50 business transactions per node. When that limit is reached AppDynamics tracks additional business transactions with this counter and reports them in the All Other Traffic category in the Application &gt; Business Transactions list and in the Metric Browser as Unmonitored calls per minute. |
| Agent Discovered Backends Registration Failed | `APPD_AGENT_DISCOVERED_BACKENDS_REG_FAILED` | Count | For the selected time range indicates the number of unsuccessful registrations for the business transaction. New business transactions are posted to the Controller for registration every 10 seconds. Registration failure may be because the registration limit for the Controller was reached. In this case you may want to review the business transactions that you are currently monitoring and refine business transaction discovery for your agents. |
| Agent Discovered Backends Registration Successful | `APPD_AGENT_DISCOVERED_BACKENDS_REG_SUCCESS` | Count | For the selected time range indicates the number of successful registrations of new business transactions. New business transactions are posted to the Controller for registration every 10 seconds. |
| Agent Discovered Backends Unmonitored Calls per Minute | `APPD_AGENT_DISCOVERED_BACKENDS_UM_CPM` | Count | Number of business transactions which were not monitored by agent. Number of business transactions detected in excess of the business transaction limit. Instead of tracking all business transactions by default AppDynamics tracks a max of 50 business transactions per node. When that limit is reached AppDynamics tracks additional business transactions with this counter and reports them in the All Other Traffic category in the Application &gt; Business Transactions list and in the Metric Browser as Unmonitored calls per minute. |
