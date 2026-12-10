---
title: "Signal Detector"
description: "Consul key reference for the Signal Detector service."
reading_time: 1
updated: "Oct 15, 2026"
updated_iso: "2026-10-14T18:42:56.373Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "e0422bdc-15ce-4042-86e1-2e591621ebd2"
---

## Signal Detector {#signal-detector}

### Introduction {#introduction}

Specializes in identifying specific events or anomalies within the data pipeline. It uses advanced algorithms to detect signals that indicate potential issues or opportunities, triggering alerts or actions in response.

### Consul Keys {#consul-keys}

The Signal Detector module utilizes a set of consul keys designed to facilitate its configuration and operation. These keys are essential for the module to function correctly and efficiently.

The consul keys are as follows:

```plaintext
service/signaldetector/opensearch/batch/size@#@50@#@S
service/signaldetector/opensearch/batch/queue/max/size@#@10000@#@S
service/signaldetector/opensearch/data/push/schedule/internal/secs@#@5@#@S
service/signaldetector/opensearch/data/push/schedule/initial/delay/secs@#@2@#@S
service/signaldetector/opensearch/index/signals@#@heal_signals@#@S
service/signaldetector/threadpoolcoresize 0
service/signaldetector/threadpoolmaxsize@#@50@#@S
service/signaldetector/signalseverityhigh@#@Severe@#@S
service/signaldetector/signalseveritylow@#@Default@#@S
service/signaldetector/anomaly/delay/minutes 10
service/signaldetector/clean/scheduler/milliseconds@#@30000@#@S
service/signaldetector/signal/idle/minutes@#@15@#@S
service/signaldetector/info/signal/idle/minutes@#@15@#@S
service/signaldetector/batch/signal/idle/minutes@#@15@#@S
service/signaldetector/problem/signal/kpis@#@397,398,399,400,401,402,403,405,406@#@S
service/signaldetector/offest/from/gmt@#@19800000@#@S
service/signaldetector/open/signal/from/time/offset/days@#@30@#@A
service/signaldetector/health/metrics/updateinterval/milliseconds@#@60000@#@S
service/signaldetector/health/metrics/loginterval/milliseconds@#@60000@#@S
service/signaldetector/management/endpoints/web/exposure/include@#@*@#@S
service/signaldetector/management/endpoints/jmx/exposure/include@#@*@#@S
service/signaldetector/management/endpoints/health/enabled@#@true@#@S
service/signaldetector/management/server/port@#@11431@#@S
service/signaldetector/server/port@#@11431@#@S
service/signaldetector/jmx/enabled@#@true@#@S
service/signaldetector/redis/cache/mode@#@0@#@A
service/signaldetector/service/configurationcache/max/size@#@5000@#@A
service/signaldetector/service/configurationcache/expire/interval/minutes@#@5@#@A
service/signaldetector/component/kpi/configurationcache/max/size@#@5000@#@A
service/signaldetector/component/kpi/configurationcache/expire/interval/minutes@#@5@#@A
service/signaldetector/component/kpis/configurationcache/max/size@#@5000@#@A
service/signaldetector/component/kpis/configurationcache/expire/interval/minutes@#@5@#@A
service/signaldetector/application/configurationcache/max/size@#@1000@#@A
service/signaldetector/application/configurationcache/expire/interval/minutes@#@5@#@A
service/signaldetector/accounts/configurationcache/max/size@#@100@#@A
service/signaldetector/accounts/configurationcache/expire/interval/minutes@#@5@#@A
service/signaldetector/heal/types/configurationcache/max/size@#@5000@#@A
service/signaldetector/heal/types/configurationcache/expire/interval/minutes@#@5@#@A
service/signaldetector/service/neighbours/configurationcache/max/size@#@5000@#@A
service/signaldetector/service/neighbours/configurationcache/expire/interval/minutes@#@5@#@A
service/signaldetector/instance/kpis/configurationcache/max/size@#@5000@#@A
service/signaldetector/instance/kpis/configurationcache/expire/interval/minutes@#@5@#@A
service/signaldetector/instance/maintenance/configurationcache/max/size@#@5000@#@A
service/signaldetector/instance/maintenance/configurationcache/expire/interval/minutes@#@5@#@A
service/signaldetector/service/maintenance/configurationcache/max/size@#@5000@#@A
service/signaldetector/service/maintenance/configurationcache/expire/interval/minutes@#@5@#@A
service/signaldetector/logs/maxfilesize@#@15MB@#@S
service/signaldetector/logs/maxhistory@#@3@#@S
service/signaldetector/logs/totalsizecap@#@100MB@#@S
service/signaldetector/auditlogs/maxfilesize@#@15MB@#@S
service/signaldetector/auditlogs/maxhistory@#@3@#@S
service/signaldetector/auditlogs/totalsizecap@#@100MB@#@S
service/signaldetector/loglevel@#@TRACE@#@S
service/signaldetector/statsloglevel@#@DEBUG@#@S
service/signaldetector/rootloglevel@#@WARN@#@S
service/signaldetector/jvmparameters@#@-XX:+UseContainerSupport@#@A
service/signaldetector/threadpoolmaxqueuesize 5
```
