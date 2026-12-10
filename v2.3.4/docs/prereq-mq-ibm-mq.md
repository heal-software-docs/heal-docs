---
title: "IBM MQ — Prerequisites"
description: "Prerequisites for monitoring IBM MQ with HEAL."
reading_time: 1
updated: "Jul 17, 2026"
updated_iso: "2026-07-17T12:12:08.190Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "ccec735a-b07f-4781-9304-c063fddb462c"
---

Prerequisites to complete before adding this component in the HEAL Control Center.

The user running the CA must have access to execute `dspmq` and `runmqsc` IBM MQ commands.

It is recommended for a user running the CA to be part of the `mqm` group.

If a user is part of the `mqm` group, the user must be able to access the queueManager and get its status.

---

**See also:** [IBM MQ (what HEAL monitors)](supported-technologies-ibm-mq.md) · [Setup &amp; configuration guide](supporting-ibm-mq-component.md)
