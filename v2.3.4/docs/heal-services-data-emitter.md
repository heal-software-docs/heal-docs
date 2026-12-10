---
title: "Data Emitter"
description: "Configuration reference for the service that collates KPI and transaction data into OpenSearch."
reading_time: 4
updated: "Aug 6, 2026"
updated_iso: "2026-08-06T11:00:04.356Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "0c261d3f-8573-48e7-9c59-4b22a9324561"
---

## Data Emitter {#data-emitter}

### Introduction {#introduction}

Data Emitter collates the KPI and Transaction data based on various parameters and stores the processed information in OpenSearch (OS).

Collated data (processed KPI and Transaction data) is stored in OS and Rabbit MQ.

If any violated event occurs,

-   The collated transaction data is pushed into the violated queue.
-   The collated KPI data is pushed into the static aggregated KPI queue.

### Consul Keys {#consul-keys}

The Data Emitter module utilizes a set of consul keys designed to facilitate its configuration and operation. These keys are essential for the module to function correctly and efficiently.

The consul keys are as follows:

```plaintext
service/dataemitter/threadpool/core/size 5
service/dataemitter/view/types/configurationcache/max/size 100
service/dataemitter/agent/services/configurationcache/max/size 100
service/dataemitter/agent/instances/configurationcache/max/size 100
service/host/availability/kpi/identifier HEAL_HOST_AVAILABILITY
service/dataemitter/transaction/violation/config/configurationcache/max/size 100
service/dataemitter/account/applications/configurationcache/expire/interval/minutes 5
service/dataemitter/service/rules/configurationcache/max/size 100
service/dataemitter/transaction/violation/config/configurationcache/expire/interval/minutes 5
service/dataemitter/accounts/configurationcache/expire/interval/minutes 5
service/dataemitter/local/cache/timeout/minute/add/transactions 1
service/dataemitter/transactions/configurationcache/max/size 100
service/dataemitter/threadpool/max/size 20
service/dataemitter/instance/services/configurationcache/expire/interval/minutes 5
service/dataemitter/service/kpi/configurationcache/max/size 100
service/dataemitter/transactions/configurationcache/expire/interval/minutes 5
service/dataemitter/redis/cache/mode 0
service/dataemitter/agent/services/configurationcache/expire/interval/minutes 5
service/dataemitter/agent/instances/configurationcache/expire/interval/minutes 5
service/dataemitter/service/applications/configurationcache/max/size 100
service/dataemitter/service/rules/configurationcache/expire/interval/minutes 5
service/dataemitter/agent/configurationcache/expire/interval/minutes 5
service/dataemitter/application/configurationcache/expire/interval/minutes 5
service/dataemitter/threadpool/queue/size 50
service/dataemitter/account/instance/configurationcache/max/size 100
service/dataemitter/account/instances/configurationcache/max/size 100
service/dataemitter/component/kpis/configurationcache/expire/interval/minutes 5
service/dataemitter/agent/configurationcache/max/size 50
service/dataemitter/application/configurationcache/max/size 100
service/dataemitter/instance/kpi/configurationcache/max/size 100
service/dataemitter/instance/kpis/configurationcache/max/size 100
service/dataemitter/instance/services/configurationcache/max/size 100
service/dataemitter/service/kpis/configurationcache/expire/interval/minutes 5
service/dataemitter/view/types/configurationcache/expire/interval/minutes 5
service/dataemitter/service/kpi/configurationcache/expire/interval/minutes 5
service/dataemitter/accounts/configurationcache/max/size 100
service/dataemitter/instance/kpi/configurationcache/expire/interval/minutes 5
service/dataemitter/account/applications/configurationcache/max/size 100
service/dataemitter/local/cache/maximum/size 5000
service/dataemitter/component/kpis/configurationcache/max/size 100
service/dataemitter/account/instances/configurationcache/expire/interval/minutes 5
service/dataemitter/account/instance/configurationcache/expire/interval/minutes 5
service/dataemitter/service/applications/configurationcache/expire/interval/minutes 5
```

## OpenSearch {#opensearch}

### Introduction {#introduction-2}

OpenSearch is an analytics engine, where its main role is to store all the monitored data of HEAL with the time stamp and a provides a backend for data visualization.

The monitored data is stored in both types of time stamp, i.e., minute and hour based. It provides great performance and can ramp up or ramp down depending on the requirements of the application.

OpenSearch is one of the best time series databases (TSDB), due to its properties like efficient storage and retrieval, scalability, and advanced analytics and visualization.

For the full set of OpenSearch Consul keys and their recommended values, see the [OpenSearch Consul Keys](os-guide-consul-keys.md) guide.

### Consul Keys {#consul-keys-2}

The OpenSearch module utilizes a set of consul keys designed to facilitate its configuration and operation. These keys are essential for the module to function correctly and efficiently.

The consul keys are as follows:

```plaintext
service/opensearch/protocol/kpi https
service/opensearch/perrouteconnection/txn 20
service/opensearch/connection/timeout/txn 2000
service/opensearch/perrouteconnection/kpi 50
service/opensearch/maxconnections/kpi 20
service/opensearch/username/jim admin
service/opensearch/maxconnections/txn
service/opensearch/username/kpi admin
service/opensearch/password/encrypted/jim <encrypted_password>
service/opensearch/socket/timeout/kpi 2000
service/opensearch/connection/timeout/jim 2000
service/opensearch/password/encrypted/kpi <encrypted_password>
service/opensearch/socket/timeout/txn 2000
service/opensearch/connection/timeout/kpi 2000
service/opensearch/maxconnections/jim 20
service/opensearch/protocol/jim https
service/opensearch/perrouteconnection/jim 50
service/opensearch/username/txn admin
service/opensearch/password/encrypted/txn <encrypted_password>
service/opensearch/protocol/txn https
service/opensearch/socket/timeout/jim 5000
service/opensearch/nodes/kpi <Coordinator node1 IP: Port>, <Coordinator node2 IP: Port>, <Coordinator node3 IP: Port>
service/opensearch/nodes/txn <Coordinator node1 IP: Port>, <Coordinator node2 IP: Port>, <Coordinator node3 IP: Port>
service/opensearch/nodes/jim <Coordinator node1 IP: Port>, <Coordinator node2 IP: Port>, <Coordinator node3 IP: Port>
```

> **Note:** The value `<encrypted_password>` on the `service/opensearch/password/encrypted/*` keys is a placeholder for the encrypted OpenSearch `admin` password. Replace it with the encrypted password generated for your environment.

## Job-Executor {#job-executor}

### Introduction {#introduction-3}

Job Executor executes predefined tasks or jobs. It allocates resources, manages job queues, and ensures tasks are executed according to specific priorities and dependencies, optimizing the workflow.

Every day, transformation jobs are carried out to aggregate data, rolling up both the raw data and minutely aggregated transaction and KPI information into indexes.

This tasks is carried out through the use of scripts and crontab scheduling.

### Consul Keys {#consul-keys-3}

The Job-Executor module utilizes a set of consul keys designed to facilitate its configuration and operation. These keys are essential for the module to function correctly and efficiently.

The consul keys are as follows:

```plaintext
service/jobexecutor/host/availability/health/exp/time 3
service/jobexecutor/host/availability/kpi/lag/time 1
service/jobexecutor/host/availability/kpi/lead/time 1
```

## MLWB {#mlwb}

### Introduction {#introduction-4}

The MLWB is a Cognitive Operations Platform consisting of:

**Analytic Modules:** These modules are designed to analyze a variety of data types (like transaction, behavior, log, forensic, and config change data).

It identifies anomalies, incidents, and problems, and provides RCA Suggestions (COGNITIVE).

**Action API Integration:** This initiates corrcective measures when problems are detected, facilitating operational responses.

**Data Ingestion APIs:** These APIs collects data from various sources (not limited to AppsOne), and publish results from the models in the form of events, problems, batch job anomalies, capacity plans, etc. for others to consume with in the platform.

### Consul Keys {#consul-keys-4}

The MLWB module utilizes a set of consul keys designed to facilitate its configuration and operation. These keys are essential for the module to function correctly and efficiently.

The consul keys are as follows:

```plaintext
service/mle/analyticsws/nor_close_flag FALSE
service/mle/analyticsws/data_delay_in_mins@#@4@#@A
service/mle/analyticsws/loadmatrics@#@["TOTAL_VOLUME", "FAIL_VOLUME", "RESPONSE_TIME"]@#@U
service/mle/analyticsws/cors_domains@#@127.0.0.1:8443@#@A
service/mle/analyticsws/static_txn_ad@#@0@#@A
service/mle/analyticsws/nuniquevals@#@5@#@A
service/mle/analyticsws/batchindays@#@10@#@D
service/mle/analyticsws/load_data_batch_in_mb@#@64@#@A
service/mle/analyticsws/flag@#@1@#@A
service/mle/analyticsws/wsd_flag@#@0@#@A
service/mle/analyticsws/discovery_flag@#@0@#@A
service/mle/analyticsws/nor_flag@#@1@#@A
service/mle/analyticsws/discovery_frequency@#@1@#@A
service/mle/analyticsws/cf_flag@#@0@#@A
service/mle/analyticsws/cf_discovery_schedule/hour@#@23@#@A
service/mle/analyticsws/cf_discovery_schedule/minute@#@59@#@A
service/mle/analyticsws/cf_discovery_schedule/day_of_week@#@6@#@U
service/mle/analyticsws/connection_retry_count@#@10@#@U
service/mle/analyticsws/ml_web_log_handler@#@web_handler@#@A
service/mle/analyticsws/ml_celery_log_handler@#@multilogServerHandler@#@A
service/mle/analyticsws/behaviour_data_batch_in_days@#@5@#@A
service/mle/analyticsws/min_doc_count@#@1440@#@A
service/mle/analyticsws/retry_timeout_in_minutes@#@30@#@U
service/mle/analyticsws/hm_last_n_days@#@30@#@A
service/mle/analyticsws/hm_batch_in_days@#@5@#@A
service/mle/analyticsws/bjm_last_n_days@#@30@#@A
service/mle/analyticsws/bjm_batch_in_days@#@5@#@A
service/mle/analyticsws/severity_threshold@#@0.5@#@A
service/mle/analyticsws/ad_baseline_autoscale_max@#@2@#@A
service/mle/analyticsws/ad_realtime_autoscale_max@#@2@#@A
service/mle/analyticsws/cf_baseline_autoscale_max@#@2@#@A
service/mle/analyticsws/ad_baseline_max_tasks_per_child@#@3@#@A
service/mle/analyticsws/ad_realtime_max_tasks_per_child@#@20@#@A
service/mle/analyticsws/cf_baseline_max_tasks_per_child@#@3@#@A
```
