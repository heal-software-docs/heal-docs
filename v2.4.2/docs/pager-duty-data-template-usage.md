---
title: "PagerDuty — Data Template Usage"
description: "Payload fields of the PagerDuty ticket template for UTP."
reading_time: 1
updated: "Dec 4, 2026"
updated_iso: "2026-12-04T07:07:07.140Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "dd54f225-477d-444b-a7bc-362603100319"
---

The `meta-template` folder contains the `pager_duty_ticket_template.json` file. The template has the following JSON structure:

```json
{
  "payload": {
    "summary": "${summary}",
    "source": "${source}",
    "severity": "${severity}",
    "component": "${component}",
    "group": "${group}",
    "class": "${class}"
  },
  "routing_key": "${routing_key}",
  "dedup_key": "${dedup_key}",
  "event_action": "${event_action}"
}
```
