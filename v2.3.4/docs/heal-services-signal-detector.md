---
title: "Signal Detector"
description: "Consul key reference for the Signal Detector service."
reading_time: 4
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:22.109Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "5323d7c8-6edd-4c2f-9a6e-f5d35c893a2d"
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
service/reportingdataservice/opensearch/index/extension _ext
service/reportingdataservice/opensearch/enable/index/extension false
```

## Scheduler Service {#scheduler-service}

### Introduction {#introduction-2}

Scheduler Service manages the timing and execution of various tasks across the system. It ensures that jobs are run at optimal times, to enhance system efficiency and automate regular operations.

The Scheduler Service has the following functionalities:

-   Ensures the regular update of agent versions for consistent host availability.
-   Monitoring and updating the status of agent commands (start, stop, restart) when delays or failures occur.
-   Removing unnecessary users from the AppsOne schema.
-   Identifying inactive users and deactivating their accounts.
-   Fine-tuning the details of maintenance windows for scheduled tasks.
-   Logging the status of executed rollup jobs in OpenSearch (OS).
-   Monitoring and refreshing the status of initiated reports.
-   Deleting outdated reports to maintain a clean and efficient system.

### Consul Keys {#consul-keys-2}

The Scheduler Service module utilizes a set of consul keys designed to facilitate its configuration and operation. These keys are essential for the module to function correctly and efficiently.

The consul keys are as follows:

```plaintext
service/schedulerservice/perconadb/idleconnections@#@5@#@A
service/schedulerservice/perconadb/maxpoolsize@#@10@#@A
service/schedulerservice/perconadb/connectiontimeout@#@5000@#@A
service/schedulerservice/perconadb/idleconnectiontimeout@#@5000@#@A
service/schedulerservice/perconadb/maxlifetime@#@15000@#@A
service/schedulerservice/redis/maxidleconnections@#@500@#@A
service/schedulerservice/redis/minidleconnections@#@500@#@A
service/schedulerservice/redis/maxtotalconnections@#@500@#@A
service/schedulerservice/redis/connections/maxwaittimeinsec@#@15@#@A
service/schedulerservice/redis/share/live/connection@#@false@#@A
service/schedulerservice/opensearch/max/connections/perroute@#@10@#@A
service/schedulerservice/opensearch/max/connections@#@20@#@A
service/schedulerservice/opensearch/connections/timeout/secs@#@5@#@A
service/schedulerservice/opensearch/connection/socket/timeout/secs@#@5@#@A
service/schedulerservice/http2enabled@#@true@#@A
service/schedulerservice/server/port@#@9595@#@S
service/schedulerservice/sslprotocol@#@TLSv1.3@#@A
service/schedulerservice/keystore@#@/opt/heal-scheduler-service/appnomic-keystore.jks@#@A
service/schedulerservice/keystorepassword@#@<password>@#@S
service/schedulerservice/truststore@#@/opt/heal-scheduler-service/config/appnomic-truststore.jks@#@A
service/schedulerservice/truststorepassword@#@<password>@#@S
service/schedulerservice/http/client/max/connections@#@100@#@A
service/schedulerservice/http/client/max/connections/per/route@#@50@#@A
service/schedulerservice/dataReceiver/kpi/endpoint@#@http://127.0.0.1:9990/raw-kpi-data@#@A
service/schedulerservice/http/client/connections/timeout@#@500@#@A
service/schedulerservice/http/client/socket/timeout@#@500@#@A
service/schedulerservice/health/metrics/updateinterval/milliseconds@#@60000@#@A
service/schedulerservice/health/metrics/loginterval/milliseconds@#@10000@#@A
service/schedulerservice/management/endpoints/web/exposure/include@#@*@#@A
service/schedulerservice/management/endpoints/jmx/exposure/include@#@*@#@A
service/schedulerservice/management/endpoints/health/enabled@#@true@#@A
service/schedulerservice/jmx/enabled@#@true@#@A
service/schedulerservice/management/server/port@#@7171@#@S
service/schedulerservice/server/port@#@9595@#@S
service/schedulerservice/schedulerPool/core/size@#@100@#@A
service/schedulerservice/threadPool/core/size@#@100@#@A
service/schedulerservice/threadPool/max/size@#@200@#@A
service/schedulerservice/threadPool/queue/max/size@#@500@#@A
service/schedulerservice/command/timeout/status/scheduler/mins@#@1@#@A
service/schedulerservice/maintenance/window/update/scheduler/mins@#@1@#@A
service/schedulerservice/trigger/scheduler/mins@#@0 * * * * *@#@A
service/schedulerservice/user/mapping/update/scheduler/mins@#@1@#@A
service/schedulerservice/user/dormancy/check/scheduler/mins@#@1440@#@A
service/schedulerservice/job/update/scheduler/mins@#@1@#@A
service/schedulerservice/failedJobsTrigger/scheduler/mins@#@0 * * * * *@#@A
service/schedulerservice/report/status/update/scheduler/mins@#@60@#@A
service/schedulerservice/report/delete/scheduler/mins@#@1440@#@A
service/schedulerservice/report/delete/file/older/than/days@#@30@#@A
service/schedulerservice/user/dormancy/creationTimeInDays@#@30@#@A
service/schedulerservice/userDormancy/lastLongTimeInDays@#@90@#@A
service/schedulerservice/producer/name@#@Dummy_Availability_Non_Group_Producer@#@A
service/schedulerservice/agentCommand/executionType@#@Execute@#@A
service/schedulerservice/agentCommand/retryCount@#@3@#@A
service/schedulerservice/agentCommand/agentType@#@Supervisor@#@A
service/schedulerservice/agentCommand/triggerSource@#@ControlCenter@#@A
service/schedulerservice/agentCommand/triggeredUserId@#@7640123a-fbde-4fe5-9812-581cd1e3a9c1@#@A
service/schedulerservice/commandTimeout/enabled@#@false@#@A
service/schedulerservice/maintenanceWindowUpdate/enabled@#@false@#@A
service/schedulerservice/rollupTrigger/enabled@#@false@#@A
service/schedulerservice/userDormancyCheck/enabled@#@false@#@A
service/schedulerservice/userMapping/enabled@#@false@#@A
service/schedulerservice/failedJobsTrigger/enabled@#@false@#@A
service/schedulerservice/reportStatusUpdate/enabled@#@true@#@A
service/schedulerservice/reportDelete/enabled@#@true@#@A
service/schedulerservice/jobStatusUpdate/enabled@#@false@#@A
service/schedulerservice/healTypes/configuration/cache/expire/interval/minutes@#@5@#@A
service/schedulerservice/healTypes/configuration/cache/max/size@#@5000@#@A
service/schedulerservice/schedulerDetails/configuration/cache/expire/interval/minutes@#@5@#@A
service/schedulerservice/schedulerDetails/configuration/cache/max/size@#@5000@#@A
service/schedulerservice/redis/cache/mode@#@0@#@A
service/schedulerservice/logs/maxfilesize@#@10MB@#@A
service/schedulerservice/logs/totalsizecap@#@100MB@#@A
service/schedulerservice/logs/maxhistory@#@5@#@A
service/schedulerservice/auditlogs/maxfilesize@#@10MB@#@A
service/schedulerservice/auditlogs/totalsizecap@#@100MB@#@A
service/schedulerservice/auditlogs/maxhistory@#@5@#@A
service/schedulerservice/loglevel@#@INFO@#@S
service/schedulerservice/statsloglevel@#@INFO@#@S
service/schedulerservice/rootloglevel@#@WARN@#@S
```

## Computed Service {#computed-service}

### Introduction {#introduction-3}

The Computed Service is designed for real-time data processing and analysis. To achieve predictive analytics and operational decision-making, by computing the KPI data and providing actionable outputs.

### Consul Keys {#consul-keys-3}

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

## Reporting Service {#reporting-service}

### Introduction {#introduction-4}

The Reporting Service module plays a crucial role in managing and disseminating reports, offering insights into system performance and analytics. It operates by initiating report generation and dispatching these reports through email.

### Consul Keys {#consul-keys-4}

The Reporting Service module utilizes a set of consul keys designed to facilitate its configuration and operation. These keys are essential for the module to function correctly and efficiently.

The consul keys are as follows:

```plaintext
service/redis/reports/maxidleconnections@#@@#@D
service/redis/reports/minidleconnections@#@@#@D
service/redis/reports/maxtotalconnections@#@@#@D
service/redis/reports/connections/maxwaittimeinsec@#@@#@D
service/redis/reports/share/native/connection@#@@#@D
service/reportingdataservice/perconadb/idleconnections@#@500@#@A
service/reportingdataservice/perconadb/maxpoolsize@#@200@#@A
service/reportingdataservice/perconadb/maxlifetime@#@1800000@#@A
service/reportingdataservice/perconadb/connectiontimeout@#@30000@#@A
service/reportingdataservice/perconadb/idleconnectiontimeout@#@600000@#@A
service/reportingdataservice/redis/maxidleconnections@#@500@#@A
service/reportingdataservice/redis/minidleconnections@#@500@#@A
service/reportingdataservice/redis/maxtotalconnections@#@500@#@A
service/reportingdataservice/redis/connections/maxwaittimeinsec@#@20@#@A
service/reportingdataservice/redis/share/native/connection@#@false@#@A
service/reportingdataservice/server/port@#@9191@#@S
service/reportingdataservice/sslprotocol@#@TLSv1.2@#@A
service/reportingdataservice/keystore@#@/opt/heal-reporting-data-service/config/appnomic-keystore.jks@#@A
service/reportingdataservice/keystorepassword@#@<password>@#@S
service/reportingdataservice/truststore@#@/opt/heal-reporting-data-service/config/appnomic-truststore.jks@#@A
service/reportingdataservice/truststorepassword@#@<password>@#@S
service/reportingdataservice/threadpoolcoresize@#@500@#@A
service/reportingdataservice/threadpoolmaxsize@#@600@#@A
service/reportingdataservice/threadpoolqueuesize@#@100@#@A
service/reportingdataservice/health/metrics/updateinterval/milliseconds@#@60000@#@A
service/reportingdataservice/health/metrics/loginterval/milliseconds@#@60000@#@A
service/reportingdataservice/management/endpoints/web/exposure/include@#@*@#@A
service/reportingdataservice/management/endpoints/jmx/exposure/include@#@*@#@A
service/reportingdataservice/management/endpoints/health/enabled@#@true@#@A
service/reportingdataservice/management/server/port@#@8989@#@S
service/reportingdataservice/jmx/enabled@#@true@#@A
service/reportingdataservice/email/smtp_auth@#@true@#@A
service/reportingdataservice/email/smtp_tls_enabled@#@true@#@A
service/reportingdataservice/email/smtp_debug@#@true@#@A
service/reportingdataservice/email/smtp_ssl_protocol@#@TLSv1.2,TLSv1.3@#@A
service/reportingdataservice/triggered/reports/output/path/container@#@/tmp/reports@#@A
service/reportingdataservice/reports/time/zone@#@Asia/Kolkata@#@A
service/reportingdataservice/reports/time/zone/offset/in/millis@#@0@#@A
service/reportingdataservice/logs/maxfilesize@#@50MB@#@A
service/reportingdataservice/logs/totalsizecap@#@100MB@#@A
service/reportingdataservice/logs/maxhistory@#@3@#@A
service/reportingdataservice/auditlogs/maxfilesize@#@50MB@#@A
service/reportingdataservice/auditlogs/totalsizecap@#@100MB@#@A
service/reportingdataservice/auditlogs/maxhistory@#@3@#@A
service/reportingdataservice/loglevel@#@INFO@#@A
service/reportingdataservice/statsloglevel@#@INFO@#@A
service/reportingdataservice/rootloglevel@#@ERROR@#@A
service/reportingdataservice/opensearch/enable/index/extension@#@true@#@A
service/reportingdataservice/opensearch/index/extension@#@_ext@#@A
```

## Advanced Analytics DS {#advanced-analytics-ds}

### Introduction {#introduction-5}

The Advanced Analytics DS plays a crucial role in maintaining the integrity and accuracy of system configurations within an organization's IT infrastructure. It operates by retrieving configuration data from the Machine Learning Engine (MLE) and systematically updating the baseline status within the Percona database. This process ensures that all configuration information remains current and precise.

### Consul Keys {#consul-keys-5}

The Advanced Analytics DS module utilizes a set of consul keys designed to facilitate its configuration and operation. These keys are essential for the module to function correctly and efficiently.

The consul keys are as follows:

```plaintext
service/advanced-analytics-ds/hostname:advanced-analytics-ds.example
service/advanced-analytics-ds/ip:192.0.2.69
service/advanced-analytics-ds/keystore/path:appnomic-keystore.jks
service/advanced-analytics-ds/port/http:8779
service/advanced-analytics-ds/port/https:8779
service/advanced-analytics-ds/port/jmx:11117
```
