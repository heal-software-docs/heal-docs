---
title: "IBM MQ — Prerequisites"
description: "Prerequisites for monitoring IBM MQ with HEAL."
reading_time: 1
updated: "Sep 9, 2026"
updated_iso: "2026-09-09T16:35:39.146Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "be9d47b9-cb45-41ca-9b0c-3c2d0dd72635"
---

Prerequisites to complete before adding this component in the HEAL Control Center.

The user running the CA must have access to execute `dspmq` and `runmqsc` IBM MQ commands.

It is recommended for a user running the CA to be part of the `mqm` group.

If a user is part of the `mqm` group, the user must be able to access the queueManager and get its status.

---

**See also:** [IBM MQ (what HEAL monitors)](supported-technologies-ibm-mq.md) · [Setup &amp; configuration guide](supporting-ibm-mq-component.md)
