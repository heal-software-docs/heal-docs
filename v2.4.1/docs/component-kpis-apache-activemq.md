---
title: "Viewing Apache ActiveMQ KPIs"
description: "The Apache ActiveMQ KPIs shown in Service Details."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:27.845Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "682004e6-56ac-479e-b110-9a0917de0431"
---

Requires mapped instances and enabled KPI collection. View readings in [Classic HEAL UI → Service Details](viewing-service-details-what-you-can-do-here.md).

Map Apache ActiveMQ instances to the Apache ActiveMQ component in the Control Center to see Apache ActiveMQ KPIs. HEAL groups them into two categories, **Broker** and **Queue**, so you can separate a broker-wide problem from one that affects a single destination. The Broker KPIs describe the broker as a whole: **Current Connections Count** and **Total Connections Count** track client connections, **Total Producer Count** and **Total Consumer Count** show how many producers and consumers are attached, and **Total Enqueue Count**, **Total Dequeue Count**, and **Total Message Count** tell you how many messages the broker has accepted, how many it has acknowledged, and how many are still unacknowledged. **Memory Percent Usage** and **Store Percent Usage** report how much of the broker's memory and message store limits are in use, so you can see when the broker is close to throttling producers.

The **Queue** KPIs report the same activity for each destination on the broker. **Enqueue Count**, **Dequeue Count**, and **Dispatch Count** show messages arriving on the destination, being acknowledged, and being delivered to consumers, and **Consumer Count** shows how many consumers are subscribed to it. **Expired Count** counts messages that timed out before they were consumed, and **Max Enqueue Time** shows the longest a message was held on the destination.

![Health summary for an ActiveMQ service, with the Broker and Queue component KPI columns next to the VM and host columns for the same instance](https://docs.healsoftware.ai/v2.4.1/assets/media/id_abeb724473_9ff4ee2902db.png)

![Apache ActiveMQ Broker KPIs for a single instance](https://docs.healsoftware.ai/v2.4.1/assets/media/id_dd4de93d77_b51aa98ffe79.png)

![Apache ActiveMQ Queue KPIs broken down per destination](https://docs.healsoftware.ai/v2.4.1/assets/media/id_30dae8072d_69fc748616cf.png)

**Related.** For the full list of Apache ActiveMQ KPIs and their descriptions, see [Apache ActiveMQ KPIs](supported-technologies-activemq.md). To set up Apache ActiveMQ monitoring, see [Supporting Apache ActiveMQ](supporting-apache-activemq.md) and [Apache ActiveMQ (supported technology)](supported-technologies-activemq.md).
