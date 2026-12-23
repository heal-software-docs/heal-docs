---
title: "Riverbed KPI reference"
description: "KPI names, identifiers, units and descriptions for Riverbed in the HEAL component inventory."
reading_time: 1
updated: "Dec 22, 2026"
updated_iso: "2026-12-22T07:35:51.121Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "6bbc535d-f1bd-474d-8acd-e9a4d0f234fb"
---

Component key: `Riverbed`. Inventory type: Network.

A collection script, run by the Component Agent, reads these KPIs from the REST API of Riverbed AppResponse. For what you need to provide, see [Riverbed Integration](supported-technologies-riverbed.md).

## Network Performance {#network-performance}

Category identifier: `Riverbed_Network_Performance`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| TCP Round Trip Time | `Riverbed_TCP_Round_Trip_Time` | Milliseconds | Average TCP round-trip time between the application and its communication endpoint. |
| TCP Connection Setup Time | `Riverbed_TCP_Connection_Setup_Time` | Milliseconds | Average time required to establish a TCP connection. |
| TCP Server Response Time | `Riverbed_TCP_Server_Response_Time` | Milliseconds | Average time taken by the server to respond to TCP requests. |
| TCP Retransmission Delay | `Riverbed_TCP_Retransmission_Delay` | Milliseconds | Average delay associated with TCP packet retransmissions. |
