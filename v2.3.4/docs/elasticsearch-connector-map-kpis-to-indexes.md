---
title: "9. Map KPIs to Indexes:"
description: "9. Map KPIs to Indexes: in Elasticsearch Connector."
reading_time: 2
updated: "Jul 17, 2026"
updated_iso: "2026-07-17T12:12:05.163Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Mahalya R","initials":"MR"}]
heal_id: "e0254c9f-c0c2-4d89-b6cd-8df7835d491b"
---

#### 9\. Map KPIs to Indexes: {#9-map-kpis-to-indexes}

```
# Common Exceptions
INSERT INTO a1_loganalyzerkpis_service_mapper (svc_id, kpi_id)
SELECT
     s.svc_id,
     k.kpi_id
FROM
     a1_logscan_service s
CROSS JOIN
     a1_logscan_kpis k
WHERE
     NOT EXISTS (
         SELECT 1
         FROM a1_loganalyzerkpis_service_mapper m
         WHERE m.svc_id = s.svc_id AND m.kpi_id = k.kpi_id
     )
     AND s.service_name = '*'
     AND k.heal_kpi_name in ('SB_GEMFIRE_MEMBER_NO_HEARTBEAT',
   'SB_GEMFIRE_CRASHED', 'SB_GEMFIRE_LOCATOR_TERMINATED',
   'SB_GEMFIRE_OOM_NATIVE_THREAD',
         'SB_GEMFIRE_MEMBER_FORCED_OUT', 'SB_GEMFIRE_NO_BUCKET_HOST',
   'SB_GEMFIRE_PARTITION_OFFLINE_EXCEPTION',
   'SB_GEMFIRE_INSUFFICIENT_BUCKET_STORES',
         'SB_GEMFIRE_BUCKET_ALLOC_RETRIES_EXHAUSTED',
   'SB_GEMFIRE_NETWORK_PARTITION_EXIT',
   'SB_GEMFIRE_FORCED_DISCONNECT_EXCEPTION',
         'SB_GEMFIRE_DISK_ACCESS_EXCEPTION',
   'SB_KAFKA_CORRUPT_RECORD', 'SB_KAFKA_CONNECTION_FAILURE',
   'SB_KAFKA_SASL_AUTH_FAILURE',
         'SB_KAFKA_BOOTSTRAP_DISCONNECTED',
   'SB_KAFKA_METADATA_TIMEOUT', 'SB_KAFKA_CONSUMER_LAG',
   'SB_KAFKA_DISK_WRITE_ERROR',
         'SB_KAFKA_LEADER_ELECTION_FAILURE',
   'SB_SERVICEMESH_INVALID_CLUSTER_CONFIG',
   'SB_SERVICEMESH_NO_HEALTHY_UPSTREAM',
   'SB_SERVICEMESH_UPSTREAM_RESET',
         'SB_SERVICEMESH_CERT_FETCH_FAILURE',
   'SB_SERVICEMESH_TLS_HANDSHAKE_FAILURE', 'SB_SERVICEMESH_HTTP_503',
   'SB_SERVICEMESH_HTTP_502',
   'APS_LA_SysErr_JDBC_Connection_Exception');

# Gateway Exceptions
# Gateway ServiceName
INSERT INTO a1_loganalyzerkpis_service_mapper (svc_id, kpi_id)
SELECT
     s.svc_id,
     k.kpi_id
FROM
     a1_logscan_service s
CROSS JOIN
     a1_logscan_kpis k
WHERE
     NOT EXISTS (
         SELECT 1
         FROM a1_loganalyzerkpis_service_mapper m
         WHERE m.svc_id = s.svc_id AND m.kpi_id = k.kpi_id
     )
     AND s.service_name = '<gateway_service_identifier>' AND
k.kpi_pattern in
('com.example.app.session.exception.JwtTokenException: JWT token
expired', 'com.example.app.exception.ActionException: Invalid Api
Endpoint', 'com.example.app.exception.CryptographicException:
Exception occurred', 'javax.crypto.AEADBadTagException: Tag
mismatch');

# service-a Exceptions
# service-a ServiceName
INSERT INTO a1_loganalyzerkpis_service_mapper (svc_id, kpi_id)
SELECT
     s.svc_id,
     k.kpi_id
FROM
     a1_logscan_service s
CROSS JOIN
     a1_logscan_kpis k
WHERE
     NOT EXISTS (
         SELECT 1
         FROM a1_loganalyzerkpis_service_mapper m
         WHERE m.svc_id = s.svc_id AND m.kpi_id = k.kpi_id
     )
     AND s.service_name = '<service_a_identifier>' AND
k.kpi_pattern in
('pojo_loan_personal_papl_getMaxEligibleLoanAmountBUSINESS_EXCEPTION'
);

# service-b Exceptions
# service-b ServiceName
INSERT INTO a1_loganalyzerkpis_service_mapper (svc_id, kpi_id)
SELECT
     s.svc_id,
     k.kpi_id
FROM
     a1_logscan_service s
CROSS JOIN
     a1_logscan_kpis k
WHERE
     NOT EXISTS (
         SELECT 1
         FROM a1_loganalyzerkpis_service_mapper m
         WHERE m.svc_id = s.svc_id AND m.kpi_id = k.kpi_id
     )
     AND s.service_name = '<service_b_identifier>' AND
   k.kpi_pattern in ('pojo_ccs_get_cooling_periodBUSINESS_EXCEPTION');

# batch-a Exceptions
# batch-a ServiceName
INSERT INTO a1_loganalyzerkpis_service_mapper (svc_id, kpi_id)
SELECT
     s.svc_id,
     k.kpi_id
FROM
     a1_logscan_service s
CROSS JOIN
     a1_logscan_kpis k
WHERE
     NOT EXISTS (
         SELECT 1
         FROM a1_loganalyzerkpis_service_mapper m
         WHERE m.svc_id = s.svc_id AND m.kpi_id = k.kpi_id
     )
     AND s.service_name = '<reglgnbatch_service_identifier>' AND
   k.kpi_pattern in ('com.example.app.exception.ServiceException:
   Unknown exception occurred');

# service-c Exceptions
# service-c ServiceName
INSERT INTO a1_loganalyzerkpis_service_mapper (svc_id, kpi_id)
SELECT
     s.svc_id,
     k.kpi_id
FROM
     a1_logscan_service s
CROSS JOIN
     a1_logscan_kpis k
WHERE
     NOT EXISTS (
         SELECT 1
         FROM a1_loganalyzerkpis_service_mapper m
         WHERE m.svc_id = s.svc_id AND m.kpi_id = k.kpi_id
     )
     AND s.service_name = '<ccservicems_service_identifier>' AND
   k.kpi_pattern in
   ('pojo_cc_manage_linktoken_getlinkingtokenBUSINESS_EXCEPTION');
```

#### 10\. Update the a1\_logscan\_service table. {#10-update-the-a1-logscan-service-table}

For each row where you have a placeholder like **&lt;gateway\_service\_identifier&gt;**, update it with the actual identifier you retrieved.

**For example, SQL Update:**

```
UPDATE a1_logscan_service
SET service_name = '<actual_service_identifier>'
WHERE service_name = '<gateway_service_identifier>';
```

Repeat this for each service:

```
UPDATE a1_logscan_service
SET service_name = '<actual_service_identifier>'
WHERE service_name = '<service_a_identifier>';

UPDATE a1_logscan_service
SET service_name = '<actual_service_identifier>'
WHERE service_name = '<service_b_identifier>';

UPDATE a1_logscan_service
SET service_name = '<actual_service_identifier>'
WHERE service_name = '<reglgnbatch_service_identifier>';

UPDATE a1_logscan_service
SET service_name = '<actual_service_identifier>'
WHERE service_name = '<ccservicems_service_identifier>';
```

**Verify the Update:** After running the updates, verify that the ***a1\_logscan\_service*** table now contains the correct service identifiers in the ***service\_name*** column for each relevant row.
