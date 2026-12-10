---
title: "SMAX — Data Template Usage"
description: "Set SMAX incident properties in smax_data_template.json."
reading_time: 1
updated: "Dec 4, 2026"
updated_iso: "2026-12-04T07:07:07.225Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "7a43b3db-fe1a-463c-a082-6b63a7c364ed"
---

The `meta-template` folder contains the `smax_data_template.json` file. The template has the following JSON structure:

```json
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
        "UserOptions": "{\"complexTypeProperties\":[{\"properties\":{}}]}",
        "DetectedEntities": "{\"complexTypeProperties\":[]}"
      }
    }
  ],
  "operation": "CREATE"
}
```

Attribute descriptions:

-   `Urgency`: The urgency of the ticket that UTP raises in the ITSM tool. For example: `SevereDisruption`.
-   `RegisteredForActualService`: The category of the issue. This is the numeric value of the group. For example: hardware, software, and so on.
-   `ServiceDeskGroup`: The assignee for the ticket.
-   `DisplayLabel`: UTP picks up this value automatically from the HEAL Signal. If you modify the value of this attribute, the change applies to all HEAL Signals. We do not recommend that you update the value of this attribute.
-   `Description`: UTP picks up this value automatically from the HEAL Signal. If you modify the value of this attribute, the change applies to all HEAL Signals. We do not recommend that you update the value of this attribute.
