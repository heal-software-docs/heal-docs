---
title: "Reporting Service"
description: "Configuration reference for the service that generates reports and sends them by email."
reading_time: 1
updated: "Oct 15, 2026"
updated_iso: "2026-10-14T18:42:56.390Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "99781405-3c20-495e-84e0-ad822ae9616c"
---

## Reporting Service {#reporting-service}

### Introduction {#introduction}

The Reporting Service module plays a crucial role in managing and disseminating reports, offering insights into system performance and analytics. It operates by initiating report generation and dispatching these reports through email.

### Consul Keys {#consul-keys}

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

The same two OpenSearch index-extension keys are also documented in the plain `key value` format, with `service/reportingdataservice/opensearch/enable/index/extension` set to `false` rather than `true`:

```plaintext
service/reportingdataservice/opensearch/index/extension _ext
service/reportingdataservice/opensearch/enable/index/extension false
```
