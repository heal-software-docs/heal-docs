---
title: "Pager Duty — Data Template Usage"
description: "Payload fields in the PagerDuty ticket template JSON used by the UTP plugin."
reading_time: 1
updated: "Sep 9, 2026"
updated_iso: "2026-09-09T16:35:39.344Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "23d2230a-dc60-4d55-915d-3d3b134ff6e7"
---

meta-template folder contains pager\_duty\_ticket\_template.json file.

```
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
