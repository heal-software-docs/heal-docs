---
title: "Pager Duty — Data Template Usage"
description: "Payload fields in the PagerDuty ticket template JSON used by the UTP plugin."
reading_time: 1
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:23.567Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "0b0c65a3-2b62-40e3-ab0b-b398a523e29c"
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
