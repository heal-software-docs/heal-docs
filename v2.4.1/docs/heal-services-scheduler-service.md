---
title: "Scheduler Service"
description: "Configuration reference for the service that schedules recurring platform tasks such as agent command status checks, user dormancy checks and report clean-up."
reading_time: 1
updated: "Oct 15, 2026"
updated_iso: "2026-10-14T18:42:56.379Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "811ee1ac-b664-4501-bcbe-54fbac618fcd"
---

## Scheduler Service {#scheduler-service}

### Introduction {#introduction}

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

For how the roll-up jobs are scheduled and run, see the [Roll-Up Data Guide: Overview](roll-up-data-guide-overview.md).

### Consul Keys {#consul-keys}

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

For the Scheduler Service and Job Executor keys that the roll-up requires, see [Roll-Up Consul Keys and Verification](roll-up-data-guide-consul-keys.md).
