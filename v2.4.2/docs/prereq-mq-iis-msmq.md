---
title: "Microsoft IIS & MSMQ — Prerequisites"
description: "Prerequisites for monitoring Microsoft IIS & MSMQ with HEAL."
reading_time: 1
updated: "Sep 9, 2026"
updated_iso: "2026-09-09T16:35:39.017Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "4f59d0ef-9a82-4905-87a8-439251b56a88"
---

Prerequisites to complete before adding this component in the HEAL Control Center.

Ensure that the WMI Agent has been enabled. If the default WMI ports are used by other services, configure the WMI Agent to use other ports. Windows user which collects IIS counter should have access to required (`root/CIMV2`) WMI classes.

---

**See also:** [Microsoft IIS &amp; MSMQ (what HEAL monitors)](supported-technologies-msmq.md)
