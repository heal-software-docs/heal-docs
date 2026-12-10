---
title: "Post-installation Checks for AIOps and RCA Assist"
description: "Verify AIOps services after deployment and troubleshoot common failures."
reading_time: 2
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:22.390Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "fbe22280-9aa0-4914-9600-0f1a99baa631"
---

## Troubleshooting Steps {#troubleshooting-steps}

Before following any troubleshooting steps, ensure the following services are running on Heal servers:

-   correlation-engine
-   minio
-   mlflow
-   event-graph-generator
-   heal-llm-integration-service.

### To Restart Stopped Services {#to-restart-stopped-services}

1\. AIOps Server

```bash
docker restart aiops-server
```

2\. Ragpoc-new

```bash
docker restart ragpoc-new
```

3\. Nginx-lb

```bash
docker restart nginx-lb
```

### Chatbot Functionality Validation {#chatbot-functionality-validation}

Ensure the chatbot is operating as expected by the steps below:

1\. Navigate to the Incident section in UI 2.x dashboard.

2\. Select any problem incident.

3\. Open the chatbot and ask a question related to the incident.

4\. If the chatbot returns a `"Network error"`:

a. Check if the heal-llm-integration service is running.

```bash
nomad status heal-llm-integration
```

b. If not running, start the service

```bash
nomad start heal-llm-integration-service.nomad
```

c. If running, restart only the ragpoc-new service:

```bash
nomad restart ragpoc-new
```

### Incident RCA Generation {#incident-rca-generation}

Ensure the RCAs are generated for triggered incidents by following steps:

1\. Verify that at least two services are affected in the incident.

2\. If more than two services are affected and RCA is not generated:

a. Check if the services are running.

```bash
docker ps
```

b. If the AIOps server is running, check for the log string `(Pushing request to LLM API)` in HEAL LLM integration service logs.

If present, it confirms data is being sent from Heal to GPU.

c. Check for the string `(Response successfully received from LLM service for RCA)`

i. If the data is missing, restart all the services below:

-   nginx
-   aiops-server

```bash
docker restart <container id>
```

-   heal-llm-integration-service

```bash
docker restart <service>
```

### GPU Build Status Monitoring {#gpu-build-status-monitoring}

Monitor health and availability of GPU-related buildings.

1\. Components are:

-   aiops-server
-   rag-poc
-   nginx-lb

2\. Execute the following commands to check the status:

-   aiops-server

```bash
docker ps | grep aiops-server
```

-   rag-poc-new

```bash
docker ps | grep ragpoc-new
```

-   niginx-lb

```bash
docker ps | grep nginx-lb
```

> **Note:**
> 
> Only rag-poc build runs on GPU.

### Correlation Module - CURL API Trigger {#correlation-module-curl-api-trigger}

Post-baseline, real-time correlation is not taking place, hence check the issue by following:

1\. Check if any of the following messages is present in the `relatime_rmq_logs.log`:

-   `mlflow.exceptions.RestException: RESOURCE_DOES_NOT_EXIST: Registered Model with name=EXAMPLE_DC_DR__correlation not found`
-   `2025-11-13 15:29:42 - mq_main.py - ERROR : 155 - Please check whether the baseline is done for the given usertag EXAMPLE_DC_DR.`
-   `Exception - Please set the model stage to Production for usertag {usertag}`

Usertag cannot be None or empty string. Please check the consul key

##
