---
title: "Infrastructure and Maintenance Issues"
description: "Infrastructure and Maintenance Issues in System and Infrastructure Issues."
reading_time: 3
updated: "Jul 17, 2026"
updated_iso: "2026-07-17T12:12:03.617Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "90658424-8f32-414c-a1eb-de8fbf449d45"
---

## Infrastructure and Maintenance Issues {#infrastructure-and-maintenance-issues}

### ABAP Dump KPI Issue for SAP Category {#abap-dump-kpi-issue-for-sap-category}

Continuously receiving ABAP dumps related to memory for ECC Production Server. Error: "Statistics not active."

**Solution:**

1\. Access Transaction **SMGW** in SAP GUI.

2\. Navigate to **Goto &gt; Expert Functions &gt; Statistics** and select **Activate**.

3\. Monitor the system to confirm the error no longer appears.

### Maintenance Window Extension Request {#maintenance-window-extension-request}

The system restricts ad-hoc maintenance window to a maximum of 48 hours. Need to enable 30+ days.

**Solution:**

```
select * from a1_installation_attributes where name like "AdhocMaintenanceMaxHours";
```

Update the value (for 180 days):

```
Update a1_installation_attributes set value='4320' where name='AdhocMaintenanceMaxHours';
```

### Transaction Workloads Signals Are Not Getting Generated {#transaction-workloads-signals-are-not-getting-generated}

Signals for Transaction KPIs are not being generated despite setting threshold details.

**Error in data-emitter logs:**

```
type=illegal_argument_exception, reason=Limit of total fields [1000] has been exceeded
```

**Solution:**

1\. Update the field limit for the affected index to 2000:

```
curl -XPOST -k -H 'Content-Type: application/json' -u 'admin:admin' 'https://<opensearch IP>:9200/_reindex' -d '{
  "source": { "index": "heal-dem-raw-2023.01.09" },
  "dest": { "index": "heal-dem-raw-2023.01.09_reindex_2" }
}'
```

2\. Update consul key:

```
service/data emitter/collation/txn/enabled: true
```

### MongoDB Data Collection {#mongodb-data-collection}

Data collection on MongoDB not working. The `mongo` command returns "command not found" but `mongosh` works.

**Solution:**

1\. Identify scripts that use the `mongo` command.

2\. Replace `mongo` with `mongosh` in the producer script.

3\. Ensure only command references are updated, not variable names.

4\. Verify data collection resumes.

### Failing to Start Services Due to I/O Timeout Error {#failing-to-start-services-due-to-i-o-timeout-error}

**Error in stderr logs:**

```
Get https://haproxy-node1.example:8501/v1/kv/service/redis/username?stale=&wait=60000ms: dial tcp 192.0.2.129:8501: i/o timeout (exceeded maximum retries)
```

**RCA:** Port 8501 was not accessible from the database server.

Verify:

```
consul kv get "service/consul/https/url"
telnet haproxy-node1.example 8501
```

**Solution:** Open port 8501 between the HEAL servers.

If not immediately possible, redirect to accessible server:

```
consul kv put "service/consul/https/url" redis-node2.example:8501
```

### RPM Issue {#rpm-issue}

Internal service (`ds_agent.service`) failed to start due to corrupted RPM database.

**Error:**

```
error: rpmdb: BDB0113 Thread/process failed: BDB1507 Thread died in Berkeley DB library
error: cannot open Packages database in /var/lib/rpm
```

**Solution:**

1\. Backup the RPM directory:

```
tar -zcvf rpmbuild.tar.gz /var/lib/rpm/*
```

2\. Remove corrupted files:

```
rm -f /var/lib/rpm/__db.*
```

3\. Clean the DNF cache:

```
dnf clean all
```

### Ad-hoc Maintenance Window Configuration {#ad-hoc-maintenance-window-configuration}

Extend the ad-hoc maintenance window from 48 hours to 30+ days.

```
SELECT * FROM a1_installation_attributes WHERE name LIKE "AdhocMaintenanceMaxHours";
```

For 180 days:

```
update a1_installation_attributes set value='4320' where name='AdhocMaintenanceMaxHours';
```

### Unable to Baseline Capacity Forecasting (CF) {#unable-to-baseline-capacity-forecasting-cf}

Post server reboot (OS patching), no data appeared in CF-UI and CF baseline could not be triggered.

**Solution:**

1\. OS patching was performed again by the VM team.

2\. Execute the CF baseline for the last month's data.

### Event Correlation Baseline Issue {#event-correlation-baseline-issue}

After a server reboot, the Scheduler service (Correlation Engine) failed to start.

**Solution:**

1\. The Scheduler service port 12345 was causing the failure.

2\. Updated the port to 12348 in:

```
<a1home>/Heal/Appsone_Service/correlation-engine/ml-platform/mle_platform/scheduler_server.py
```

3\. Verify changes in the Correlation Engine container:

```
pip install ml-platform
```

4\. Restart the Correlation service.

> **Note:** These changes are specific to the 2.3.0 build. Do not apply to the 2.3.2 build without prior approval.
