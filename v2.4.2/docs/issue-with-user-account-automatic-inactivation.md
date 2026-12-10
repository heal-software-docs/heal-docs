---
title: "Issue with User Account Automatic Inactivation"
description: "Issue with User Account Automatic Inactivation in Var Partition Is Full."
reading_time: 3
updated: "Aug 26, 2026"
updated_iso: "2026-08-26T11:10:02.553Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "fe68edc8-c8e4-4e62-a46e-c042481d30a7"
---

### Issue with User Account Automatic Inactivation {#issue-with-user-account-automatic-inactivation}

User accounts are getting automatically inactivated in the system.

**Steps to resolve:**

1\. Identify the user account which needs to be reactivated.

2\. Execute the following command to remove user attributes:

```
DELETE from appsone.user_attributes where USERNAME in ('<username>');
```

3\. Delete the user from Keycloak authentication.

4\. Initiate a resynchronization of all users in Keycloak authentication.

5\. Map the user to the appropriate account in the control center.

#### Case 1: ETL Process Stopping Due to OOM Error {#case-1-etl-process-stopping-due-to-oom-error}

The ETL process is terminating unexpectedly due to a Java OOM Error, specifically "GC overhead limit exceeded."

**Solution:**

1\. **Increase Memory Allocation:** Increase the Java heap space allocation (Xmx value) in the ETL configuration file based on TPS requirements.

2\. **Restart ETL Process:** After updating, restart the ETL process.

#### Case 2: URL Status KPI Mapping at Host Level {#case-2-url-status-kpi-mapping-at-host-level}

Need to map the Availability KPI URL status at the host level in addition to component level.

**Solution:** Execute the following queries in the Percona database:

```
insert into mst_component_version_kpi_mapping values(<id>, 256, 0, 1, 3, now(), '7640123a-fbde-4fe5-9812-581cd1e3a9c1', 60, 1, 3, 1, 149, 80);

insert into mst_producer_kpi_mapping values(id, 112, 0, now(), '7640123a-fbde-4fe5-9812-581cd1e3a9c1', 1, 256, 6, 3, 1, 0, 0);

insert into mst_producer_kpi_mapping values(id, 277, 0, now(), '7640123a-fbde-4fe5-9812-581cd1e3a9c1', 1, 256, 6, 3, 1, 0, 0);

insert into comp_instance_kpi_group_details values(id, 'ALL', 1, now(), '7640123a-fbde-4fe5-9812-581cd1e3a9c1', 12, 9144, 60, 256, 0, 'URL_STATUS', 16, 112, 1, 1, 'ALL');
```

### User Not Syncing from AD {#user-not-syncing-from-ad}

A user is not syncing correctly from Active Directory (AD). `ModelDuplicateException` was encountered in `server.log`, indicating duplicate email IDs in the Keycloak database.

**Steps:**

1\. Navigate to the Keycloak admin console.

2\. Go to the User tab and search for the user.

3\. Modify the email ID to resolve the duplication issue.

4\. Search again for the user to confirm the update.

### Incorrect Script Output Format Impacting Data Collection {#incorrect-script-output-format-impacting-data-collection}

**Issue:** Custom script for MQ component output is not in the correct format. The script outputs non-group KPI format while it should be a group KPI.

```
PROC_CPU_UTIL#@#1.67#@#java#@#false#@##@#Core
```

Here, 'false' indicates non-group KPI, but it should be 'true' for group KPI.

**Solution:**

1\. Modify the custom script to output in the correct format with attribute value.

2\. Restart the data collection process and verify.

### Failing in Installation of HEAL {#failing-in-installation-of-heal}

**Error:**

```
ERROR: rpm: error while loading shared libraries: librpm.so.3: cannot open shared object file: No such file or directory.
```

**Solution:**

1\. Copy the `librpm.so.3` file from another node to the primary node.

2\. Execute the `prerequisiteValidator.sh` script.

3\. Install missing RPM files:

```
rpm -ivh rpm-libs-4.11.3-48.el7_9.x86_64.rpm
rpm -ivh rpm-python-4.11.3-48.el7_9.x86_64.rpm
```

4\. Execute the Wrapper Script again.

### IHS Data Collection not Happening {#ihs-data-collection-not-happening}

No data appearing for IHS on the Grafana dashboard.

**Solution:**

a. Identified discrepancy in `access.log` pattern within the Filebeat Agent. Pattern changed from `access_2023` to `access_2024`.

b. Adjust `access.log` pattern in the Filebeat Agent configuration to match the current year.

![Grafana OHS Dashboard after fix](https://docs.healsoftware.ai/v2.4.2/assets/media/id_si_p64_grafana_after.png)

### Tomcat Configuration Error {#tomcat-configuration-error}

Errors encountered after applying Tomcat pre-requisite arguments in the `setenv.sh` file.

**Solution:**

1\. Identify ports to exclude from TLS checks:

```
netstat -anp|grep LISTEN
```

2\. Update Percona database with excluded ports:

```
UPDATE appsone.producer_parameters SET parameter_value = '<port>' WHERE (id = '891');
UPDATE appsone.producer_parameters SET parameter_value = '<port>' WHERE (id = '896');
UPDATE appsone.producer_parameters SET parameter_value = '<port>' WHERE (id = '901');
```

3\. Stop the agent, delete `agent-details.json`, and restart the agent.

### Data Collection Issue for JBOSS Component {#data-collection-issue-for-jboss-component}

After installing agents and configuring JBOSS, data does not appear in the UI.

**Error in CA logs:**

```
E1220::Connection time out, so kpi "JVM_NON_JVM_HEAP_MEM_INIT" data collection won't happen for group "" for producer "Jboss_eap_host_server"
```

**Solution:**

1\. Add the JBoss path to the Configuration Center (CC).

2\. Add the host address in the Bind Address configuration.

3\. Correct the monitor port configuration.

After adding management user, password, bind address, and monitor port details in CC, data collection will work correctly.

### Heat map data NA for CBC applications {#heat-map-data-na-for-cbc-applications}

Post upgradation to 2.3, heat map data not available for CBC application. Error: `java.lang.IllegalStateException: Duplicate key 468`

**Solution:**

1\. Execute query to find redundant mappings:

```
select count(1),comp_instance_id,cluster_id from component_cluster_mapping group by comp_instance_id,cluster_id having count(1) >=2;
```

2\. Delete redundant entries from `component_cluster_mapping` table.

3\. Insert correct entries into `tag_mapping` table.

4\. Update `component_cluster_mapping` and clean up `view_cluster_services` as needed.

---
