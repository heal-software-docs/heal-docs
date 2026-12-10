---
title: "F5 Load Balancer — Prerequisites"
description: "Prerequisites for monitoring F5 Load Balancer with HEAL."
reading_time: 1
updated: "Jul 17, 2026"
updated_iso: "2026-07-17T12:12:07.538Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "5dd2513c-23f7-4232-9f91-8f406dfcb986"
---

Prerequisites to complete before adding this component in the HEAL Control Center.

The prerequisites for F5 load balancer component include:

1.  The Rest API port must be open from the CA node.
2.  If Rest API authentication is enabled, a username and password must be provided for authentication.
3.  A list of nodes to monitor must be provided.**Note:** Nodes refer to the individual servers or instances that make up a load-balanced service, and they provide a way to identify and manage individual servers or instances.
4.  A list of virtual nodes to monitor must also be provided.**Note:** Virtual nodes provide a single, consistent hostname or IP address that clients can use to access a group of servers or services.

---

**See also:** [F5 Load Balancer (what HEAL monitors)](supported-technologies-f5-load-balancer.md) · [Setup &amp; configuration guide](supporting-f5-load-balancer.md)
