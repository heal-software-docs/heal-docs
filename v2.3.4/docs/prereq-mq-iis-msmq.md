---
title: "Microsoft IIS & MSMQ — Prerequisites"
description: "Prerequisites for monitoring Microsoft IIS & MSMQ with HEAL."
reading_time: 1
updated: "Jul 11, 2026"
updated_iso: "2026-07-11T18:16:05.436Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "54f686a5-1b9c-4575-badf-6a0139a607ad"
---

Prerequisites to complete before adding this component in the HEAL Control Center.

Ensure that the WMI Agent has been enabled. If the default WMI ports are used by other services, configure the WMI Agent to use other ports. Windows user which collects IIS counter should have access to required (`root/CIMV2`) WMI classes.

---

**See also:** [Microsoft IIS &amp; MSMQ (what HEAL monitors)](supported-technologies-msmq.md)
