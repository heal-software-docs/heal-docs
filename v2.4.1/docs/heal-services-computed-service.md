---
title: "Computed Service"
description: "Configuration reference for the service that computes KPI data in real time."
reading_time: 1
updated: "Oct 15, 2026"
updated_iso: "2026-10-14T18:42:56.385Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "3ce825e0-053f-435d-af52-b02cafb06711"
---

## Computed Service {#computed-service}

### Introduction {#introduction}

The Computed Service is designed for real-time data processing and analysis. To achieve predictive analytics and operational decision-making, by computing the KPI data and providing actionable outputs.

### Consul Keys {#consul-keys}

The Computed Service module utilizes a set of consul keys designed to facilitate its configuration and operation. These keys are essential for the module to function correctly and efficiently.

The consul keys are as follows:

```plaintext
service/redis/computed-service/maxidleconnections@#@@#@D
service/redis/computed-service/minidleconnections@#@@#@D
service/redis/computed-service/maxtotalconnections@#@@#@D
service/redis/computed-service/connections/maxwaittimeinsec@#@@#@D
service/computed-service/threadpoolcoresize@#@@#@D
service/computed-service/threadpoolmaxsize@#@@#@D
service/computed-service/opensearch/perrouteconnections@#@@#@D
service/computed-service/opensearch/collated/kpi/index/prefix@#@@#@D
service/computed-service/opensearch/index/queue/max/size@#@@#@D
service/computed-service/delay_queue/initial_delay@#@@#@D
service/computed-service/delay_queue/scheduler_time@#@@#@D
service/computed-service/delay_queue/threshold@#@@#@D
service/computed-service/kpi_error_code@#@@#@D
service/computed-service/health/metrics/updateinterval/milliseconds@#@@#@D
service/computed-service/management/endpoints/web/exposure/include@#@@#@D
service/computed-service/management/endpoints/jmx/exposure/include@#@@#@D
service/computed-service/management/endpoints/health/enabled@#@@#@D
service/computed-service/management/server/port@#@@#@D
service/computed-service/server/port@#@@#@D
service/computed-service/jmx/enabled@#@@#@D
service/computed-service/auditlogs/maxfilesize@#@@#@D
service/computed-service/auditlogs/maxhistory@#@@#@D
service/computed-service/auditlogs/totalsizecap@#@@#@D
service/computed-service/loglevel@#@@#@D
service/computed-service/logs/maxfilesize@#@@#@D
service/computed-service/logs/maxhistory@#@@#@D
service/computed-service/logs/totalsizecap@#@@#@D
service/computed-service/rootloglevel@#@@#@D
service/computedservice/rabbitmq/listener/concurrency@#@10-500@#@A
service/computedservice/redis/maxidleconnections@#@500@#@A
service/computedservice/redis/minidleconnections@#@500@#@A
service/computedservice/redis/maxtotalconnections@#@1000@#@A
service/computedservice/redis/connections/maxwaittimeinsec@#@20@#@A
service/computedservice/threadpoolcoresize@#@10@#@A
service/computedservice/threadpoolmaxsize@#@20@#@A
service/computedservice/opensearch/perrouteconnections@#@50@#@A
service/computedservice/opensearch/max/connections@#@20@#@A
service/computedservice/opensearch/connection/timeout@#@20000@#@A
service/computedservice/opensearch/socket/timeout@#@20000@#@A
service/computedservice/opensearch/index/queue/max/size@#@10000@#@A
service/computedservice/opensearch/data/sink/interval/milliseconds@#@5000@#@A
service/computedservice/skip/error/kpi/injection/inserts@#@0@#@A
service/computedservice/generate/document/id/kpi@#@0@#@A
service/computedservice/delayqueue/initialdelay@#@40000@#@A
service/computedservice/delayqueue/schedulertime@#@20000@#@A
service/computedservice/delayqueue/threshold@#@20000@#@A
service/computedservice/kpierrorcode@#@E5678@#@A
service/computedservice/health/metrics/updateinterval/milliseconds@#@60000@#@A
service/computedservice/management/endpoints/web/exposure/include@#@*@#@A
service/computedservice/management/endpoints/jmx/exposure/include@#@*@#@A
service/computedservice/management/endpoints/health/enabled@#@true@#@A
service/computedservice/management/server/port@#@8989@#@S
service/computedservice/server/port@#@8989@#@S
service/computedservice/jmx/enabled@#@true@#@A
service/computedservice/logs/maxfilesize@#@15MB@#@A
service/computedservice/logs/totalsizecap@#@100MB@#@A
service/computedservice/logs/maxhistory@#@5@#@A
service/computedservice/auditlogs/maxfilesize@#@15MB@#@A
service/computedservice/auditlogs/totalsizecap@#@100MB@#@A
service/computedservice/auditlogs/maxhistory@#@5@#@A
service/computedservice/loglevel@#@INFO@#@A
service/computedservice/rootloglevel@#@INFO@#@A
service/computedservice/statsloglevel@#@INFO@#@A
service/computedservice/jvmparameters@#@-XX:+UseContainerSupport@#@A
```
