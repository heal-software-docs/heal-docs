---
title: "Managing HEAL OpenSearch Index State Management (ISM) Policies"
description: "Creating, retrieving, deleting and updating ISM policies, including removing a policy from indices and reattaching it."
reading_time: 5
updated: "Nov 3, 2026"
updated_iso: "2026-11-03T06:18:42.602Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "319b88c6-cb05-46c0-b386-4753cc0b4f66"
---

ISM policies help manage the lifecycle of OpenSearch indices, such as deleting old indices based on their age.

Currently, HEAL utilizes a single ISM policy for both raw KPI and TXN indices, which removes data older than 1 day.

To enable the viewing of the last 24 hours of transaction response time percentile data, it is necessary to implement separate ISM policies:

-   1-day retention policy for KPI indices, and
-   7-day retention policy for transaction indices.

This configuration is recommended specifically for HEAL users who are interested in analyzing the transaction response time percentile data from the most recent 24-hour period within a 1-week time frame.

To change a policy that is already applied to indexes (for example, its **min\_index\_age**), see [Updating an Existing ISM Policy](#updating-an-existing-ism-policy).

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

## Deleting Existing ISM Policies {#deleting-existing-ism-policies}

Before applying new policies, you must delete the existing "ism\_raw\_indexes" policy. Use the following command to delete the policy:

```bash
curl -XDELETE "[OPENSEARCH_URL]/_plugins/_ism/policies/ism_raw_indexes"
```

> **Note:** Replace \[OPENSEARCH\_URL\] with your specific OpenSearch instance URL. The newly implemented policies will only take effect from the moment they are applied.

## Updating an Existing ISM Policy {#updating-an-existing-ism-policy}

When an ISM policy requires an update, follow these steps.

In the commands below, replace &lt;uname&gt; and &lt;passwd&gt; with your OpenSearch username and password, OpensearchIP (or &lt;OpenSearchIP&gt;) and port with your OpenSearch IP address and port, &lt;policy\_id&gt; with the ISM policy, and &lt;index\_pattern&gt; with the indexes that the policy applies to.

**1.** Remove the ISM policy from the indexes that require an update.

```bash
curl -ku <uname>:<passwd> -XPOST "https://OpensearchIP:port/_plugins/_ism/remove/<index_pattern>"
```

**For example:**

```bash
curl -ku <uname>:<passwd> -XPOST "https://OpensearchIP:port/_plugins/_ism/remove/heal_collated_*"
```

**Expected output:**

```json
{"updated_indices":1,"failures":false,"failed_indices":[]}
```

> **Note**: **Updated\_indices** value may differ based on the index pattern you choose.

**2.** Back up and delete the old policy.

**a.** Fetch the current policy so the JSON can be saved before deletion.

```bash
curl -ku <uname>:<passwd> -XGET "https://<OpenSearchIP>:<port>/_plugins/_ism/policies/<policy_id>"
```

**b.** Delete the policy to prepare for recreating it with a new min\_index\_age.

```bash
curl -ku <uname>:<passwd> -XDELETE "https://<OpenSearchIP>:<port>/_plugins/_ism/policies/<policy_id>"
```

**For example:**

```bash
curl -ku <uname>:<passwd> -XDELETE "https://<OpenSearchIP>:<port>/_plugins/_ism/policies/ism_error_indexes"
```

**Expected output:**

```json
{"_index":".opendistro-ism-config","_type":"_doc","_id":"ism_error_indexes","_version":8,
"result":"deleted","forced_refresh":true,"_shards":{"total":2,"successful":2,"failed":0},
"_seq_no":265797,"_primary_term":3}
```

**3.** Recreate the policy with the new **min\_index\_age**:

Create the same policy ID with the updated min\_index\_age in the transitions section.

```bash
curl -ku <uname>:<passwd> -XPUT "https://OpensearchIP:port/_plugins/_ism/policies/<policy_id>" -H 'Content-Type:application/json' -d'{<body>}'
```

**For example:**

```bash
curl -ku <uname>:<passwd> -XPUT "https://OpensearchIP:port/_plugins/_ism/policies/
ism_error_indexes" -H 'Content-Type: application/json' -d'{"policy" : { "description" :
"Policy that deletes indices older than 30d.", "schema_version" : 13, "error_notification" :
null, "default_state" : "open", "states" : [ { "name" : "open", "actions" : [ { "open" :
{ } } ], "transitions" : [ { "state_name" : "delete", "conditions" : { "min_index_age" :
"30d" } } ] }, { "name" : "delete", "actions" : [ { "delete" : { } } ], "transitions" :
[ ] } ], "ism_template" : [ { "index_patterns" : [ "heal_error_kpi_*" ], "priority" : 2
} ] }}'
```

**Expected output:**

```json
{"_id":"ism_error_indexes","_version":1,"_primary_term":3,"_seq_no":265826,
"policy":{"policy":{"policy_id":"ism_error_indexes","description":"Policy
that deletes indices older than 30d.","last_updated_time":1695382477181,
"schema_version":13,"error_notification":null,"default_state":"open",
"states":[{"name":"open","actions":[{"retry":{"count":3,"backoff":"exponential",
"delay":"1m"},"open":{}}],"transitions":[{"state_name":"delete",
"conditions":{"min_index_age":"30d"}}]},{"name":"delete","actions":
[{"retry":{"count":3,"backoff":"exponential","delay":"1m"},"delete":{}}],
"transitions":[]}],"ism_template":[{"index_patterns":"heal_error_kpi_*"],
"priority":2,"last_updated_time":1695382477181}]}}}
```

**4.** **Reattach the policy to the indexes:**

Add the updated policy back to the required indexes or patterns.

```bash
curl -ku <uname>:<passwd> -XPOST "https://OpensearchIP:port/_plugins/_ism/add/<index_pattern>"
-H 'Content-Type: application/json' -d'{ "policy_id": "your_policy_id"}'
```

> **Note**: The **"your\_policy\_id"** refers to which ISM policy the index should be mapped to.

**Expected output:**

```json
{"updated_indices":1,"failures":false,"failed_indices":[]}
```

**5.** **Verify policy application:**

Check the ISM status on the affected indexes to confirm the current state and active policy.

```bash
curl -ku <uname>:<passwd> -XGET "https://<OpenSearchIP>:<port>/_plugins/_ism/explain/<index_pattern>"
```

**a.** This command displays the current status of ISM operations for the given index patterns.

> **Note:** Some ISM policies specify multiple patterns in the index\_patterns field.
> 
> **For example:** ism\_collated\_indexes covers heal\_collated\_kpi\_\*, heal\_collated\_txn\_\*, heal\_collated\_agent\_txn\_\*

**b.** Therefore, use a broader pattern such as **heal\_collated\_\*** to update all of these indexes with a single command.

**c.** If patterns differ, update each index (or pattern) individually with the relevant **index\_patterns** value.

## Related {#related}

-   Before you restore Jaeger snapshots on another cluster, ensure that the restore cluster's Jaeger ISM policy has the required retention duration. See [Jaeger Trace Snapshot and Restore through NFS Mount](os-snapshot-and-restore-through-nfs-mount.md#restore-snapshots).
-   If setting an ISM policy fails with an error, see [Error Occurred while setting ISM Policy for Data Retention in OpenSearch](error-occurred-while-setting-ism-policy-for-data-retention-in-opensearch.md).
