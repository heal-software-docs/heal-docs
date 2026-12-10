---
title: "Incident Management Broker"
description: "Configuration reference for the service that aggregates incident data and routes incidents to resolution teams or automated processes."
reading_time: 1
updated: "Oct 15, 2026"
updated_iso: "2026-10-14T18:42:56.406Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "0d21f396-b3dc-4bd7-9d12-02d285a394ff"
---

## Incident Management Broker {#incident-management-broker}

### Introduction {#introduction}

The Incident Management Broker in HEAL systems serves as a critical interface designed to streamline and enhance the process of incident handling and resolution. This component acts as a bridge between various services within the HEAL ecosystem, efficiently coordinating to identify, report, and manage incidents as they arise.

Its primary function includes the aggregation of incident data from multiple sources, intelligent routing of incidents to appropriate resolution teams or automated processes, and providing updates on incident status and outcomes.

### Consul Keys {#consul-keys}

The Incident Management Broker module utilizes a set of consul keys designed to facilitate its configuration and operation. These keys are essential for the module to function correctly and efficiently.

The consul keys are as follows:

```plaintext
service/imb/hostname:incident-management-broker.example
service/incident-management-broker/alerts_data_duration:30
service/incident-management-broker/application_alerts_per_incident:0
service/incident-management-broker/cache_update_interval:1
service/incident-management-broker/http_content_type:dummy
service/incident-management-broker/http_server_headers:dummy
service/incident-management-broker/http_server_ip:127.0.0.1
service/incident-management-broker/http_server_port:8080
service/incident-management-broker/http_server_url_path:/axis/services/USD_R11_WebService
service/incident-management-broker/incident_enable:0
service/incident-management-broker/incident_suppression_duration:60
service/incident-management-broker/jmx_port:1112
service/incident-management-broker/jvmparameters:-XX:+UseContainerSupport
service/incident-management-broker/log/mode:WARN
service/incident-management-broker/sms_enabled:0
service/incident-management-broker/sms_gateway_headers:${binding.variables["access_key"] ?: "NA"}
service/incident-management-broker/sms_gateway_url:http://localhost:7575/message
service/incident-manamgent-broker/log/mode:ERROR
```

For SMS troubleshooting that involves these keys, see [SMS Process](sms-process.md) and [SMS alerts not working](sms-alerts-not-working.md).
