---
title: "MLWB"
description: "Configuration reference for MLWB, the cognitive operations platform of analytic modules, action APIs and data ingestion APIs."
reading_time: 1
updated: "Oct 15, 2026"
updated_iso: "2026-10-14T18:42:56.367Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "495690c4-4009-4c95-a3bc-6d2d29de826b"
---

## MLWB {#mlwb}

### Introduction {#introduction}

The MLWB is a Cognitive Operations Platform consisting of:

**Analytic Modules:** These modules are designed to analyze a variety of data types (like transaction, behavior, log, forensic, and config change data).

It identifies anomalies, incidents, and problems, and provides RCA Suggestions (COGNITIVE).

**Action API Integration:** This initiates corrective measures when problems are detected, facilitating operational responses.

**Data Ingestion APIs:** These APIs collects data from various sources (not limited to AppsOne), and publish results from the models in the form of events, problems, batch job anomalies, capacity plans, etc. for others to consume with in the platform.

### Consul Keys {#consul-keys}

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

To set up the MLE, see MLE Setup (sign-in required), in Install &amp; Upgrade &gt; HEAL Platform Installation &amp; Configuration.
