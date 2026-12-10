---
title: "Data Emitter"
description: "Configuration reference for the service that collates KPI and transaction data into OpenSearch."
reading_time: 1
updated: "Oct 15, 2026"
updated_iso: "2026-10-14T18:42:56.357Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "8e07bea5-605a-49e0-bc05-48cb644bcd0e"
---

## Data Emitter {#data-emitter}

### Introduction {#introduction}

Data Emitter collates the KPI and Transaction data based on various parameters and stores the processed information in OpenSearch (OS).

Collated data (processed KPI and Transaction data) is stored in OpenSearch and RabbitMQ.

If any violated event occurs,

-   The collated transaction data is pushed into the violated queue.
-   The collated KPI data is pushed into the static aggregated KPI queue.

To troubleshoot the Data Emitter, see [Data Emitter Issues](data-emitter-issues.md).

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

### OpenSearch {#opensearch}

For an introduction to OpenSearch in HEAL, see the [HEAL OpenSearch Guide](heal-opensearch-guide/index.md).

For the full set of OpenSearch Consul keys and their recommended values, see the [OpenSearch Consul Keys](os-guide-consul-keys.md) guide.

The OpenSearch password keys for kpi, txn and jim are as follows:

```plaintext
service/opensearch/password/encrypted/jim <encrypted_password>
service/opensearch/password/encrypted/kpi <encrypted_password>
service/opensearch/password/encrypted/txn <encrypted_password>
```

> **Note:** The value `<encrypted_password>` on the `service/opensearch/password/encrypted/*` keys is a placeholder for the encrypted OpenSearch `admin` password. Replace it with the encrypted password generated for your environment.
