---
title: "Analytics and Integration Architecture"
description: "High-level data flow across connectors, gateways, the ML engine, and the HEAL UI."
reading_time: 1
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:23.021Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "184bfd5f-c557-4224-a2ad-dd8551283412"
---

## Architecture {#architecture}

The HEAL architecture presents a comprehensive overview of the various components, their interdependencies, and interactions, offering a clear understanding of the design and functionality.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/capforecast-p005-01.png" alt="HEAL architecture diagram: HEAL Dept. 1 and HEAL Dept. 2 connect via Connector Framework, and Non HEAL Dept. (Dynatrace, Riverbed) connect via the Connectors Framework (Azure, AWS, SAP, AppD, DT, Riverbed, IIB, K8s, Prometheus) and Logstash, through the Ingress Gateway (HAProxy or SAAS purpose built Gateway) to the Data Receiver (REST APIs, GRPC, MAAS API), then to OpenSearch, Data Emitter, RabbitMQ, Redis Cluster, Redis Micro-service, Percona, MLE Engine, and the HEAL UI, HEAL UI Service, HEAL Control Centre, Keycloak, and Advance Analytic DS UI components" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"><figcaption style="font-size:.9em;margin-top:6px">HEAL architecture diagram showing component interdependencies and interactions across HEAL and non-HEAL departments, data pipeline, and UI layers.</figcaption></figure>
