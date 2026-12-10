---
title: "HEAL OpenSearch Guide — Consul Keys"
description: "The Consul keys used by the OpenSearch module for configuration and operation."
reading_time: 1
updated: "Jul 12, 2026"
updated_iso: "2026-07-11T18:56:35.564Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "278eeb47-1887-4367-9b21-5d4b8d8ca009"
---

The OpenSearch module utilizes a set of consul keys designed to facilitate its configuration and operation. These keys are essential for the module to function correctly and efficiently. The consul keys are as follows:

```text
service/opensearch/protocol/kpi https
service/opensearch/perrouteconnection/txn 20
service/opensearch/connection/timeout/txn 2000
service/opensearch/perrouteconnection/kpi 50
service/opensearch/maxconnections/kpi 20
service/opensearch/username/jim admin
service/opensearch/maxconnections/txn
service/opensearch/username/kpi admin
service/opensearch/password/encrypted/jim <base64-encoded-password>
service/opensearch/socket/timeout/kpi 2000
service/opensearch/connection/timeout/jim 2000
service/opensearch/password/encrypted/kpi <base64-encoded-password>
service/opensearch/socket/timeout/txn 2000
service/opensearch/connection/timeout/kpi 2000
service/opensearch/maxconnections/jim 20
service/opensearch/protocol/jim https
service/opensearch/perrouteconnection/jim 50
service/opensearch/username/txn admin
service/opensearch/password/encrypted/txn <base64-encoded-password>
service/opensearch/protocol/txn https
service/opensearch/socket/timeout/jim 5000
service/opensearch/nodes/kpi <Cordinator node1 IP: Port>, <Cordinator node2 IP: Port>,
<Cordinator node3 IP: Port>
service/opensearch/nodes/txn <Cordinator node1 IP: Port>, <Cordinator node2 IP: Port>,
<Cordinator node3 IP: Port>
service/opensearch/nodes/jim <Cordinator node1 IP: Port>, <Cordinator node2 IP: Port>,
<Cordinator node3 IP: Port>
service/opensearch/perrouteconnection/kpi
service/opensearch/maxconnections/kpi
service/opensearch/connection/timeout/kpi
service/opensearch/socket/timeout/kpi
service/opensearch/perrouteconnection/txn
service/opensearch/maxconnections/txn
service/opensearch/connection/timeout/txn
service/opensearch/socket/timeout/txn
service/opensearch/perrouteconnection/jim
service/opensearch/maxconnections/jim
service/opensearch/connection/timeout/jim
service/opensearch/socket/timeout/jim
```

```text
service/host/availability/redis/key/expiry/minute
service/opensearch/agent/health/index/kpi
service/opensearch/nodes/eum
service/opensearch/nodes/jim
service/opensearch/nodes/kpi
service/opensearch/nodes/misc
service/opensearch/nodes/txn
service/opensearch/password/encrypted/eum
service/opensearch/password/encrypted/jim
service/opensearch/password/encrypted/kpi
service/opensearch/password/encrypted/misc
service/opensearch/password/encrypted/txn
service/opensearch/protocol/eum
service/opensearch/protocol/jim
service/opensearch/protocol/kpi
service/opensearch/protocol/misc
service/opensearch/protocol/txn
service/opensearch/username/eum
service/opensearch/username/jim
service/opensearch/username/kpi
service/opensearch/username/misc
service/opensearch/username/txn
service/opensearch/instance/health/index/kpi
```
