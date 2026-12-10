---
title: "Cloudera YARN KPI reference"
description: "KPI names, identifiers, units and descriptions for Cloudera YARN in the HEAL component inventory."
reading_time: 2
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.834Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "e3d96fc4-2b13-461b-8bd0-c741b09fc2fa"
---

Component key: `Cloudera YARN`. Inventory type: Services.

## Node Manager {#node-manager}

Category identifier: `CC_Node_Manager`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Allocated Memory (NodeManager) | `YARN_NM_ALLOCATED_MEMORY_GB` | Gigabytes | Memory allocated to containers on this NodeManager |
| Available Memory (NodeManager) | `YARN_NM_AVAILABLE_MEMORY_GB` | Gigabytes | Memory available for containers on this NodeManager |
| Allocated Containers | `YARN_NM_ALLOCATED_CONTAINERS` | Count | Number of containers currently allocated on this NodeManager |
| Containers Running | `YARN_NM_CONTAINERS_RUNNING` | Count | Number of containers currently running on this NodeManager |
| Containers Failed Rate | `YARN_NM_CONTAINERS_FAILED_RATE` | Per Sec | Rate of containers failing on this NodeManager |
| Containers Launched Rate | `YARN_NM_CONTAINERS_LAUNCHED_RATE` | Per Sec | Rate of containers being launched on this NodeManager |
| Containers Completed Rate | `YARN_NM_CONTAINERS_COMPLETED_RATE` | Per Sec | Rate of containers completing successfully on this NodeManager |
| JVM Heap Used | `YARN_NM_JVM_HEAP_USED_MB` | Megabytes | JVM heap memory currently in use |
| Allocated Containers | `YARN_NODEMANAGER_ALLOCATED_CONTAINERS` | Count | Number of YARN containers currently allocated on this NodeManager. (KPI group: Container Resources recommendation: Recommended) |
| Available Memory | `YARN_NODEMANAGER_AVAILABLE_MEMORY_GB` | Gigabytes | Memory available for new YARN container allocation on this NodeManager. (KPI group: Memory Resources recommendation: Recommended) |
| Allocated Memory | `YARN_NODEMANAGER_ALLOCATED_MEMORY_GB` | Gigabytes | Memory currently allocated to running YARN containers on this NodeManager. (KPI group: Memory Resources recommendation: Recommended) |
| Running Containers | `YARN_NODEMANAGER_CONTAINERS_RUNNING` | Count | Number of YARN containers currently running on this NodeManager. (KPI group: Workload recommendation: Recommended) |
| Failed Containers Rate | `YARN_NODEMANAGER_CONTAINERS_FAILED_RATE` | Per Sec | Rate of YARN containers failing on this NodeManager. (KPI group: Container Health recommendation: Recommended) |
| Killed Containers Rate | `YARN_NODEMANAGER_CONTAINERS_KILLED_RATE` | Per Sec | Rate of YARN containers being killed on this NodeManager. (KPI group: Container Health recommendation: Recommended) |
| CPU User Rate | `YARN_NODEMANAGER_CPU_USER_RATE` | Per Sec | Rate of CPU time spent in user space by this roles process. (KPI group: Node Resource recommendation: Recommended) |
| Memory RSS | `YARN_NODEMANAGER_MEM_RSS` | Bytes | Resident set size (physical memory in use) of this roles process. (KPI group: Node Resource recommendation: Recommended) |

## Resource Manager {#resource-manager}

Category identifier: `CC_Resource_Manager`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Allocated Memory | `YARN_RM_ALLOCATED_MEMORY_MB` | Megabytes | Memory allocated to running YARN containers/applications |
| Available Memory | `YARN_RM_AVAILABLE_MEMORY_MB` | Megabytes | Memory available for new YARN container allocation |
| Allocated vCores | `YARN_RM_ALLOCATED_VCORES` | Count | Virtual CPU cores allocated to running YARN containers |
| Available vCores | `YARN_RM_AVAILABLE_VCORES` | Count | Virtual CPU cores available for new YARN container allocation |
| Get Applications Rate | `YARN_RM_GET_APPLICATIONS_RATE` | Per Sec | Rate of getApplications RPC calls on the ResourceManager |
| Submit Application Rate | `YARN_RM_SUBMIT_APPLICATION_RATE` | Per Sec | Rate of application submissions to the ResourceManager |
| Finish AppMaster Rate | `YARN_RM_FINISH_APPLICATION_MASTER_RATE` | Per Sec | Rate of ApplicationMaster finish calls on the ResourceManager |
| RPC Avg Processing Time | `YARN_RM_RPC_PROCESSING_TIME_AVG_TIME` | Milliseconds | Average time taken to process RPC requests |
| RPC Open Connections | `YARN_RM_RPC_NUM_OPEN_CONNECTIONS` | Count | Number of currently open RPC connections |
| JVM Heap Used | `YARN_RM_JVM_HEAP_USED_MB` | Megabytes | JVM heap memory currently in use |
| Application Submission Rate | `YARN_RESOURCEMANAGER_SUBMIT_APPLICATION_RATE` | Per Sec | Rate of application submissions received by the ResourceManager. (KPI group: Application Workload recommendation: Recommended) |
| Application Allocate Rate | `YARN_RESOURCEMANAGER_ALLOCATE_RATE` | Per Sec | Rate of resource-allocation RPC calls handled by the ResourceManager. (KPI group: Application Workload recommendation: Recommended) |
| Application Report Rate | `YARN_RESOURCEMANAGER_GET_APPLICATION_REPORT_RATE` | Per Sec | Rate of getApplicationReport RPC calls handled by the ResourceManager. (KPI group: Application Workload recommendation: Optional) |
| NodeManager Heartbeat Rate | `YARN_RESOURCEMANAGER_NODE_HEARTBEAT_RATE` | Per Sec | Rate of NodeManager heartbeats received by the ResourceManager. (KPI group: NodeManager Connectivity recommendation: Recommended) |
| NodeManager Registration Rate | `YARN_RESOURCEMANAGER_REGISTER_NODE_MANAGER_RATE` | Per Sec | Rate of NodeManager registration requests received by the ResourceManager. (KPI group: NodeManager Connectivity recommendation: Recommended) |
| ResourceManager Health Bad Rate | `YARN_RESOURCEMANAGER_HEALTH_BAD_RATE` | Per Sec | Rate of bad health events reported for this role. (KPI group: Service Health recommendation: Critical) |
