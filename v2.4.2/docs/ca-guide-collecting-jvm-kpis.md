---
title: "Collecting JVM KPIs"
description: "Set JMX credentials in the database to enable JVM KPI collection."
reading_time: 1
updated: "Sep 9, 2026"
updated_iso: "2026-09-09T16:35:38.910Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "b338d2af-122c-4f72-b21c-ed6b1d1dec4f"
---

You can provide authentication for JMX collection only for newly created component instances.

Execute the following queries on Percona DB for the same:

```
UPDATE `appsone`.`comp_instance_attribute_values` SET `attribute_value`='<JMXUsername>' WHERE attribute_name="JMXUsername" and comp_instance_id=<comp_instance_id>;
UPDATE `appsone`.`comp_instance_attribute_values` SET `attribute_value`='<EncryptedJMXPassword>' WHERE attribute_name="JMXPassword" and comp_instance_id=<comp_instance_id>;
```

After executing these queries, **JMXUsername** and **JMXPassword** get added to the **agent-details.json** file.

Execute these queries separately for each of the component instances.

If these queries are not executed, JVM KPIs are collected without authentication if authentication is not necessary. If authentication is required and these queries are not executed, then these JVM KPIs do not get collected.
