---
title: "OpenSearch Behavior"
description: "OpenSearch zoning and its Standalone and High Availability modes."
reading_time: 2
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:21.234Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "e7a2f195-e03d-4ab0-8270-93846158a210"
---

OpenSearch is mainly a storage unit for all the data exchanged and presents HEAL products. And OpenSearch is divided into two modes, as below:

-   Standalone mode
-   High Availability (HA) mode

In OpenSearch zoning, there are the following types of zoning:

-   **KPI zone:** The KPI data are stored in the KPI zone.
-   **JIM zone:** The JIM data is stored in the JIM zone.
-   **Transaction (Txn) zone:** The transaction data are stored in the Txn zone.
-   **Miscellaneous (Misc) zone:** During the heavy load on HEAL, this node is created and saves the KPI data.
-   **Master zone:** Stores all the node’s configuration data.
-   **Co-ordinator zone:** Organizes the respective data for the particular node.

## Standalone mode {#standalone-mode}

OpenSearch standalone mode refers to the instances running on a single node/module. It has 6 nodes on one server.

![OpenSearch Standalone mode (Server 1)](https://docs.healsoftware.ai/v2.3.4/assets/media/id_os_standalone.png)

## High Availability (HA) Mode {#high-availability-ha-mode}

OpenSearch HA mode has multiple nodes, which enables high availability and fault tolerance. OpenSearch has primary data stored on one server, and the replica of the primary data is stored on the other two servers.

HA mode also has the following 6 nodes on each server:

-   KPI
-   JIM
-   Txn
-   Misc.
-   Master
-   Co-ordinator

But major nodes are KPI, JIM, and Txn as below:

![OpenSearch HA mode (Server 1, Server 2, Server 3)](https://docs.healsoftware.ai/v2.3.4/assets/media/id_os_ha.png)

The behavior of the 3 servers is as follows:

-   The HEAL node (N1) data from server 1 is stored in the HEAL node (N4) of server 2.
-   The HEAL node (N4) data from server 2 is stored in the HEAL node (N7) of server 3.
-   The HEAL node (N7) data from server 3 is stored in the HEAL node (N1) of server 1.

Similarly, for the other nodes.

The above distribution of data is designed to prevent data loss in the event of a server failure.

> **Note:**
> 
> -   During the failure of server 1 in OpenSearch, the data can be accessed on the other two servers.
> -   A minimum of any 2 nodes must be operational for HA.
