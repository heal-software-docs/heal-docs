---
title: "Viewing Cloudant DB KPIs"
description: "The Cloudant DB KPIs shown in Service Details."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:28.429Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "884a373b-c80c-4a0b-8b55-f5df57a4b95f"
---

Requires mapped instances and enabled KPI collection. View readings in [Classic HEAL UI → Service Details](viewing-service-details-what-you-can-do-here.md).

Map Cloudant DB instances to the Cloudant DB component in the Control Center to see Cloudant DB KPIs. The component KPIs are grouped into **Auth Cache**, **Database RW**, **DB Copy**, **Design Doc Cache**, **Document RW**, **Httpd**, **Others**, and **Replicator**, and sit beside the VM and host KPIs collected for the same instance.

**Database RW** reports how much work the databases are doing, through **Database READS** and **Database Writes**, and **Document RW** breaks the same activity down to document level with **Document INSERTS**, **Document Writes**, and **Local Document Writes**. Use **Replicator** to judge replication health: **CHECKPOINTS SUCCESS** and **CHECKPOINTS FAILURE** show whether replication is saving its progress, **FAILED STARTS** counts replications that never began, **REPLICATOR RequestS** and **RESPONSE FAILURE** cover the requests made to the database and the responses that came back bad, and the **CHANGES READ FAILURES**, **CHANGES READER DEATHS**, **CHANGES MANAGER DEATHS**, and **CHANGES Queue DEATHS** counters rise when the changes feed behind replication breaks. **DB Copy** covers dbcopy work with **AQUIRE LOCK**, **NOOP**, **Update DOC**, and **Update ERROR**.

![Cloudant DB service details heat map with host and component KPI categories](https://docs.healsoftware.ai/v2.4.1/assets/media/id_73aa6e3aa2_861a85b1729d.jpg)

![Database RW KPIs for a Cloudant instance showing database reads and writes](https://docs.healsoftware.ai/v2.4.1/assets/media/id_3200e72b86_32a14480695b.png)

![Document RW KPIs for a Cloudant instance showing document inserts and writes](https://docs.healsoftware.ai/v2.4.1/assets/media/id_c57a6b03e9_dcef85fd38ea.png)

![DB Copy KPIs for a Cloudant instance showing lock, no-op, and update counters](https://docs.healsoftware.ai/v2.4.1/assets/media/id_cabe63e355_7f9bf1748be2.png)

![Replicator KPIs for a Cloudant instance showing checkpoint, changes, and response counters](https://docs.healsoftware.ai/v2.4.1/assets/media/id_012a2f0827_2102cdac7ed2.png)

**Related.** For the full list of Cloudant DB KPIs and their descriptions, see [IBM Cloudant KPIs](supported-technologies-cloudant.md). To set up Cloudant DB monitoring, see [Supporting Cloudant DB Component](supporting-cloudant-db-component.md) and [IBM Cloudant (supported technology)](supported-technologies-cloudant.md).
