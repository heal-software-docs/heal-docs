---
title: "Managing HEAL OpenSearch Index State Management (ISM) Policies"
description: "Creating, updating, retrieving, and deleting ISM policies for Raw_KPI and Raw_txn indices."
reading_time: 2
updated: "Jul 12, 2026"
updated_iso: "2026-07-11T18:56:34.241Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "c1efc29b-0cf2-41c7-b9c8-dc6601b57988"
---

ISM policies help manage the lifecycle of OpenSearch indices, such as deleting old indices based on their age.

Currently, HEAL utilizes a single ISM policy for both raw KPI and TXN indices, which removes data older than 1 day.

To enable the viewing of the last 24 hours of transaction response time percentile data, it is necessary to implement separate ISM policies:

-   1-day retention policy for KPI indices, and
-   7-day retention policy for transaction indices.

This configuration is recommended specifically for HEAL users who are interested in analyzing the transaction response time percentile data from the most recent 24-hour period within a 1-week time frame.

## Creating or Updating ISM Policies {#creating-or-updating-ism-policies}

To efficiently manage the lifecycle of OpenSearch indices in the HEAL software, create or update ISM policies by following the process outlined below.

### Raw\_KPI Indices {#raw-kpi-indices}

To create or update the ISM policy for indices with the "heal\_raw\_kpi\_\*" pattern, use the following command. This policy will delete indices older than 1 day.

```bash
curl -ku [USERNAME]:[PASSWORD] -XPUT
"[OPENSEARCH_URL]/_plugins/_ism/policies/ism_raw_kpi_indexes" -H 'Content-Type:
application/json' -d'{"policy": {"description": "Policy that deletes indices older than
1day","schema_version": 1,"error_notification": null,"default_state": "open","states": [{"name":
"open","actions": [{"open": {}}],"transitions": [{"state_name": "delete","conditions":
{"min_index_age": "1d"}}]},{"name": "delete","actions": [{"delete": {}}],"transitions":
[]}],"ism_template": {"index_patterns": [ "heal_raw_kpi_*"],"priority": 2}}}'
```

> **Note:** Replace \[OPENSEARCH\_URL\], \[USERNAME\], and \[PASSWORD\] with your specific OpenSearch instance URL, username, and password.

### Raw\_txn Indices {#raw-txn-indices}

To create or update the ISM policy for indices with the "heal\_raw\_txn\_\*" pattern, use the following command. This policy will delete indices older than 7 days.

```bash
curl -ku [USERNAME]:[PASSWORD] -XPUT
"[OPENSEARCH_URL]/_plugins/_ism/policies/ism_raw_txn_indexes" -H 'Content-Type:
application/json' -d'{"policy": {"description": "Policy that deletes indices older than
7days","schema_version": 1,"error_notification": null,"default_state": "open","states": [{"name":
"open","actions": [{"open": {}}],"transitions": [{"state_name": "delete","conditions":
{"min_index_age": "7d"}}]},{"name": "delete","actions": [{"delete": {}}],"transitions":
[]}],"ism_template": {"index_patterns": [ "heal_raw_txn_*"],"priority": 2}}}'
```

> **Note:** Replace \[OPENSEARCH\_URL\], \[USERNAME\], and \[PASSWORD\] with your specific OpenSearch instance URL, username, and password.

## Retrieving ISM Policies {#retrieving-ism-policies}

To obtain the current ISM policies for the HEAL OpenSearch indices, follow the steps below to retrieve the Raw\_KPI and Raw\_txn policies using the appropriate commands.

### Raw\_KPI Indices {#raw-kpi-indices-2}

To fetch the ISM policy for the Raw\_KPI indices, use the following command:

```bash
curl -XGET "[OPENSEARCH_URL]/_plugins/_ism/policies/ism_raw_kpi_indexes"
```

> **Note:** Replace \[OPENSEARCH\_URL\] with your specific OpenSearch instance URL.

### Raw\_txn Indices {#raw-txn-indices-2}

To fetch the ISM policy for the Raw\_txn indices, use the following command:

```bash
curl -XGET "[OPENSEARCH_URL]/_plugins/_ism/policies/ism_raw_txn_indexes"
```

> **Note:** Replace \[OPENSEARCH\_URL\] with your specific OpenSearch instance URL.

### Deleting Existing ISM Policies {#deleting-existing-ism-policies}

Before applying new policies, you must delete the existing "ism\_raw\_indexes" policy. Use the following command to delete the policy:

```bash
curl -XDELETE "[OPENSEARCH_URL]/_plugins/_ism/policies/ism_raw_indexes"
```

> **Note:** Replace \[OPENSEARCH\_URL\] with your specific OpenSearch instance URL. The newly implemented policies will only take effect from the moment they are applied.
