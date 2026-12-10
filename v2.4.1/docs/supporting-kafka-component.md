---
title: "Supporting Kafka Component"
description: "Onboard Kafka as separate server, producer, and consumer component instances."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:28.208Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "7f707b70-88e9-4661-841a-35aed71a8cf9"
---

**Classic Control Center · SDM**

Kafka component is split in KafkaServer, KafkaProducer and KafkaConsumer components.

Follow below steps to support Kafka component in HEAL.

**1.** Navigation as follows.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p352-01.png" alt="HEAL Setup screen with component tiles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p352-02.png" alt="Service Dependency Map showing component instances" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** Create component instances for KafkaServer, KafkaProducer, and KafkaConsumer components to monitor all KPIs for these components. Select type of the component as shown in following screens.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p359-01.png" alt="Add Component dialog with the Component Type dropdown open listing JPPFServer, Java, KafkaConsumer, KafkaProducer, KafkaServer, MariaDB, MSSQL, MySQL, NGINX-Container" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p359-02.png" alt="Add Component dialog with Component Type KafkaConsumer and Component Version 2.2.0 selected" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p360-01.png" alt="Add Component dialog with Component Type KafkaServer selected and Component Version dropdown" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p360-02.png" alt="Add Component dialog with KafkaServer component type and Component Version 2.2.0 selected" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**3.** Configure JMX port and Monitor port for these three components for KPIs data collection.  
Example: 9999 for Kafka server, 9998 for Kafka producer, 9997 for Kafka consumer

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p361-01.png" alt="Add Component form for Kafka_Services showing KafkaServer type, version 2.2.0, application kafka_AD, Kafka_service, environment NA, with JMXPort and MonitorPort fields highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**4.** If you need to monitor Kafka associated Zookeeper KPIs, create component instance for Zookeeper.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p362-01.png" alt="Add Component dialog with Component Type Zookeeper selected" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**5.** Configure JMX port and JMX Domain Name for Zookeeper component instance for KPIs data collection.  
Example: JMX Domain Name: name0=StandaloneServer\_port2181  
JMX Port: 9996

**6.** Create component agent.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p354-02.png" alt="Agent list screen showing IIB_Comp, NoOpAgent, A1_CompAgent and A1_PSAgent" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p355-01.png" alt="Add Agent dialog with Type ComponentAgent selected, Mode set to MONITOR and Data Communication (GRPC) section" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**7.** Map component agent to Kafka component instances.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p355-02.png" alt="HEAL Setup Monitoring screen with Manage tiles showing 1 Application and 1 Service" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p364-01.png" alt="Manage Service - Kafka_Consumer_Svc Instances screen with Actions menu showing Map Agents option" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p364-02.png" alt="Map Agents For Component Instances dialog mapping ComponentAgent (ComponentAgent_AWS_RHEL_79-Private-IP) to Kafka_Consumer_Instance" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>
