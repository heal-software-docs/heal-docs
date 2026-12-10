---
title: "Steps for Integration with Port Mirroring"
description: "Steps to integrate NetAgent with ComponentAgent when port mirroring is available."
reading_time: 1
updated: "Sep 9, 2026"
updated_iso: "2026-09-09T16:35:39.487Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Mahalya R","initials":"MR"}]
heal_id: "45e712b1-41db-4a20-8f19-14cabd4cb4a9"
---

## Steps for Integration with Port Mirroring {#steps-for-integration-with-port-mirroring}

Follow the steps below if port mirroring is available:

**1\. Create ComponentAgent Identifier:** Create a single ComponentAgent Identifier and map it to all the Hosts and TCP server category/Component Instances.

**2\. Deploy NetAgent:** Deploy the NetAgent on the server where the target ports have been mirrored.

**3\. Configure Ports in NetAgent:** Update the `conf.properties` file of NetAgent under the \[DataCapture\] section to specify the respective mirrored ports.

**4\. Start NetAgent.**

**5\. Deploy and Configure ComponentAgent:** Deploy and configure the ComponentAgent on the same server where NetAgent is running.

**6\. Start the ComponentAgent.**
