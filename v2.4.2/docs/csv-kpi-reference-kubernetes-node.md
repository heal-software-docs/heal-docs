---
title: "Kubernetes Node KPI reference"
description: "KPI names, identifiers, units and descriptions for Kubernetes Node in the HEAL component inventory."
reading_time: 2
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:58.116Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "305dcf0e-a5d8-47e4-a194-4da10f6b3ff5"
---

Component key: `Kubernetes Node`. Inventory type: Host.

See also: [OpenShift &amp; Kubernetes Monitoring Overview](heal-apm-openshift-kubernetes.md).

## Capacity {#capacity}

Category identifier: `Node_Capacity`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Node Status Capacity | `k8s_kube_node_status_capacity` | Count | Resources capacity of a node in K8S cluster |

## Certificate {#certificate}

Category identifier: `Certificate_Exp`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Certificate Expiry Days | `CERTIFICATE_EXPIRY_DAYS` | Count | Indicates the number of days remaining until the server certificate expires. |

## CPU {#cpu}

Category identifier: `Node_CPU`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Node CPU Seconds Total | `Kube_Node_CPU_Seconds_Total` | Seconds | Total seconds the CPU spent |
| Node CPU Util | `Kube_Node_CPU_Util` | Percentage | Percentage of CPU utilization |
| Node CPU Seconds IOwaits | `Kube_Node_CPU_Seconds_Iowaits` | Seconds | Total CPU seconds spend in iowaits |
| Node CPU Seconds User | `Kube_Node_CPU_Seconds_User` | Seconds | Total CPU seconds spend by user processes |
| Node CPU Seconds System | `Kube_Node_CPU_Seconds_System` | Seconds | Total CPU seconds spend by system processes |
| Node Load Average | `Kube_Node_Load_Average` | Count | The number of processes which are being executed by CPU or waiting to be executed by CPU. |
| Node CPU Saturation | `Kube_Node_CPU_Saturation` | Count | CPU Saturation |
| CPU Utilization Ratio | `cpu_utilization_ratio` | Percentage | Ratio of CPU requests to CPU capacity |
| CPU Limit Utilization Ratio | `cpu_limit_utilization_ratio` | Percentage | Ratio of CPU limits to CPU capacity |
| k8s node cpu time | `k8s_node_cpu_time` | Seconds | Total CPU time consumed at the node level. |

## Disk {#disk}

Category identifier: `Kube_Disk`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Disk Total | `Kube_Node_Disk_Total` | Gigabytes | Total Disk |
| Disk Free | `Kube_Node_Disk_Free` | Gigabytes | Free Disk |
| Disk Utilization | `Kube_Node_Disk_Utilization` | Percentage | Disk Utilization |

## Disk IO {#disk-io}

Category identifier: `Node_Disk_IO`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Node Disk Reads | `Kube_Node_Disk_Reads` | Bytes | Total numbers of bytes read |
| Node Disk Writes | `Kube_Node_Disk_Writes` | Bytes | Total numbers of bytes written |
| Node Disk IO Waits | `Kube_Node_Disk_IO_Waits` | Seconds | Total time in seconds the process waited due to IO congestion |
| Node Read letency | `Kube_Node_Read_letency` | Percentage | Disk Read Letency |
| Node Write letency | `Kube_Node_Write_letency` | Percentage | Disk Writ Letency |

## File Handles {#file-handles}

Category identifier: `Node_File_Handles`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| File Handles | `Kube_Node_File_handles` | Count | Measures the number of file handles used by a process. |

## Filesystem {#filesystem}

Category identifier: `Node_Filesystem`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Node FS Available | `K8S_NODE_FILESYSTEM_AVAILABLE` | Bytes | Available filesystem space on node |
| Node FS Capacity | `K8S_NODE_FILESYSTEM_CAPACITY` | Bytes | Total filesystem capacity on node |
| Node FS Usage | `K8S_NODE_FILESYSTEM_USAGE` | Bytes | Filesystem usage on node |

## Latency {#latency}

Category identifier: `Node_Latency`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Node Runtime Operations Latency | `k8s_kubelet_runtime_operations_latency_microsecond` | Microseconds | Latency of operations in a node in K8S cluster |

## Memory {#memory}

Category identifier: `Node_Memory`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Node Memory Util | `Kube_Node_Memory_Util` | Percentage | Percentage of memory utilized |
| Swap Memory Util | `Kube_Swap_Memory_Util` | Percentage | Percentage of swap memory in use on the system. |
| Memory Pressure | `Kube_Node_Memory_Pressure` | Seconds | Total time in seconds the process waited for memory |
| Node Memory Saturation | `Kube_Node_Memory_Saturation` | Megabytes | Memory saturation Major Page Fault |
| Memory Utilization Ratio | `mem_utilization_ratio` | Percentage | Ratio of CPU requests to CPU capacity |
| Memory Limit Utilization Ratio | `mem_limit_utilization_ratio` | Percentage | Ratio of CPU limits to CPU capacity |
| Node Memory Available | `K8S_NODE_MEMORY_AVAILABLE` | Bytes | Available memory on node |
| Node Memory Working Set | `K8S_NODE_MEMORY_WORKING_SET` | Bytes | Active memory used on node |
| Node Memory RSS | `K8S_NODE_MEMORY_RSS` | Bytes | Resident memory used on node |
| k8s node memory major\_page\_faults | `k8s_node_memory_major_page_faults` | Count | Major memory faults on the node requiring disk reads. |
| k8s node memory page\_faults | `k8s_node_memory_page_faults` | Count | Total node-level memory page faults. |
| k8s node memory usage | `k8s_node_memory_usage` | Bytes | Current memory usage of the node. |

## Network {#network}

Category identifier: `Node_Network_Utilization`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Receive\_Packets\_Dropped | `Kube_Node_Receive_Packets_Dropped` | Count | Number of receive packets dropped |
| Transmit\_Packets\_Dropped | `Kube_Node_Transmit_Packets_Dropped` | Count | The number of transmitted packets that were dropped by the network interface. |
| Receive\_Packets\_Errors | `Kube_Node_Receive_Packets_Errored` | Count | Number of receive packets errored |
| Transmit\_Packets\_Errors | `Kube_Node_Transmit_Packets_Errored` | Count | The number of errors encountered while transmitting packets. |
| Packets Dropped | `Kube_Node_Packets_Dropped` | Count | Total number of packets dropped |
| Packets Errors | `Kube_Node_Packets_Errored` | Count | Total number of packet errors |
| Packets Received | `Kube_Node_Packets_Received` | Count | Total number of packets received |
| Packets Sent | `Kube_Node_Packets_Sent` | Count | Total number of packets sent |
| Node Network Receive Bytes | `k8s_node_network_receive_bytes_total` | Count | Number of bytes of data received by node network |
| Node Network Receive Errors | `k8s_node_network_receive_errs_total` | Count | Number of errors received by node network |
| Node Network Transmit Bytes | `k8s_node_network_transmit_bytes_total` | Count | Number of bytes of data transmitted by node network |
| Node Network Transmit Errors | `k8s_node_network_transmit_errs_total` | Count | Number of errors transmitted by node network |

## POD {#pod}

Category identifier: `Node_POD`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Number Of Pods | `Kube_Number_Of_Pods` | Count | The number of pods per node |
| Pod Utilization Ratio | `pod_utilization_ratio` | Percentage | Ratio of allocated pods to pods capacity |

## Status {#status}

Category identifier: `Kube_Node_Status`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| k8s node condition\_ready | `k8s_node_condition_ready` | Count | Node health and readiness status in the cluster. |

## Storage {#storage}

Category identifier: `Node_Storage`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| node PVC Util | `Kube_node_PVC_Util` | Percentage | PVC Utilization |
| node PVC Used | `Kube_node_PVC_Used` | Megabytes | PVC Used |
| node PVC Size | `Kube_node_PVC_Size` | Megabytes | PVC Size |
