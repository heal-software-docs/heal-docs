---
title: "Rules Engine"
description: "Configuration reference for the service that applies prescribed rules to IMPS transactions and raises alerts."
reading_time: 1
updated: "Oct 15, 2026"
updated_iso: "2026-10-14T18:42:56.400Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "b268de24-61a2-444f-882d-11d2915115e0"
---

## Rules Engine {#rules-engine}

### Introduction {#introduction}

A Rules Engine module is a system designed to interpret, handle, and apply a set of prescribed rules for IMPS transactions.

By utilizing a Rules Engine, you can receive alerts of IMPS transactions (inbound and outbound) based on the following parameters:

-   Fetch Total Volume Count
-   Fetch the Total Sum of Amount
-   Business Declined
-   Technical Declined

### Consul Keys {#consul-keys}

The Rules Engine module utilizes a set of consul keys designed to facilitate its configuration and operation. These keys are essential for the module to function correctly and efficiently.

Ensure that the below consul keys are added before starting the rules-engine module:

```plaintext
service/rabbitmq/channeltransaction/queue <transaction-messages> #this should be the same queue to which the connector sends data
service/rabbitmq/rulesengine/channeltransaction/queue/prefetchCount 100
service/rabbitmq/rulesengine/channeltransaction/queue/ackMode AUTO
service/rabbitmq/rulesengine/channeltransaction/queue/consumerSize 10
service/redis/rulesengine/maxidleconnections 500
service/redis/rulesengine/minidleconnections 500
service/redis/rulesengine/maxtotalconnections 500
service/redis/rulesengine/connections/maxwaittimeinsec 20
service/redis/rulesengine/share/native/connection false
service/redis/cluster/mode true
service/rulesengine/health/metrics/updateinterval/milliseconds 60000
service/rulesengine/health/metrics/loginterval/milliseconds 10000
service/rulesengine/management/endpoints/web/exposure/include *
service/rulesengine/management/endpoints/jmx/exposure/include *
service/rulesengine/management/endpoints/health/enabled true
service/rulesengine/management/server/port 8989
service/rulesengine/server/port 8989
service/rulesengine/jmx/enabled true
service/rulesengine/jvmparameters -XX:+UseContainerSupport
service/rulesengine/port/jmx 11140
service/rulesengine/port/health 11190
service/rulesengine/logs/maxfilesize 50MB
service/rulesengine/logs/totalsizecap 100MB
service/rulesengine/logs/maxhistory 3
service/rulesengine/auditlogs/maxfilesize 50MB
service/rulesengine/auditlogs/totalsizecap 100MB
service/rulesengine/auditlogs/maxhistory 3
service/rulesengine/loglevel INFO
service/rulesengine/statsloglevel INFO
service/rulesengine/rootloglevel INFO
service/rulesengine/email/source/name ChannelTransactions
service/rabbitmq/addresses
service/rabbitmq/username
service/rabbitmq/password/encrypted
service/rabbitmq/sslenable
service/rabbitmq/sslprotocol
service/rabbitmq/a1eventsqueue a1-event-messages
service/redis/nodes
service/redis/sslenabled
service/redis/username
service/redis/password/encrypted
```

> **Note:** The Queue in the below consul key, should be the same to which connector sends data, `service/rabbitmq/channeltransaction/queue <transaction-messages>`

**Next** — For module version numbers and packaging, see HEAL Modules Overview (sign-in required). For the relational datastore, see the [Percona Guide](percona-guide.md). To segregate Data Receiver traffic by account, see [Segregate Data Receiver Traffic by Account](data-receiver-segregation-config-guide.md).
