---
title: "SMAX — Data Template Usage"
description: "Configure smax_data_template.json to set incident properties for UTP tickets."
reading_time: 1
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:23.234Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "144b5eab-fb4c-4147-bef2-293e2501d260"
---

meta-template folder contains smax\_data\_template.json file.

```
{
"entities": [
{
"entity_type": "Incident",
"properties": {
"Urgency": "${Urgency}",
"RegisteredForActualService": "${RegisteredForActualService}",
"ServiceDeskGroup": "${ServiceDeskGroup}",
"DisplayLabel": "${DisplayLabel}",
"Description": "${Description}",
"DataDomains": [
"Public"
],
"UserOptions": "{"complexTypeProperties":[{"properties":{}}]}",
"DetectedEntities": "{"complexTypeProperties":[]}"
}
}
],
"operation": "CREATE"
}
```

1.  Urgency – This is the urgency of the ticket UTP raises in ITSM.
    
    For Example: SevereDisruption
    
2.  RegisteredForActualService – This is the category of the issue. This is the numeric value of the group.
    
    For Example: hardware, software etc.
    
3.  ServiceDeskGroup – This is the assignee for the ticket.
4.  DisplayLabel – UTP automatically picks this up from the HEAL Signal. If you modify the value for this attribute, then it is applicable for all the HEAL Signals.
    
    We do not recommend you to update the value of this attribute.
    
5.  Description – UTP automatically picks this up from the HEAL Signal. If you modify the value for this attribute, then it is applicable for all the HEAL Signals.
    
    We do not recommend you to update the value of this attribute.
