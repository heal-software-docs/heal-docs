---
title: "Validation & Go-Live Checklist"
description: "Validation & Go-Live Checklist in HEAL Connectors – Standard Operating Procedure (SOP)."
reading_time: 4
updated: "Jul 14, 2026"
updated_iso: "2026-07-14T14:12:15.678Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Mahalya R","initials":"MR"}]
heal_id: "0e4dd56f-b9ca-40be-a2f8-5d38656df1cc"
---

## Validation &amp; Go-Live Checklist {#validation-go-live-checklist}

Before moving any HEAL Connector to Production (or completing a major change such as an upgrade), the following validation steps must be performed and recorded. Validation should be completed in the lower environments first (DEV/UAT) and then repeated in PROD.

### Technical Validation {#technical-validation}

The purpose of technical validation is to confirm that the connector components are deployed correctly and are technically healthy.

**Checklist – Connector Runtime &amp; Infrastructure**

a. **The connector container is running:**

-   The container / pod is in a running (or equivalent healthy) state.
-   No crash loops or repeated restarts. 

b. **Logs show no critical errors:**

Application logs contain no recurring ERROR / FATAL entries related to:  

-   Database connectivity
-   Authentication / authorization
-   Network timeouts to the target tool
-   Configuration parsing errors 

c. **Database schemas and tables are updated:**  

-   The relevant dataadapter\_&lt;connector&gt; schema exists.
-   Required tables, views, and stored procedures are created.
-   Worker, parameter, and mapping tables are populated as expected (post-SQL script execution). 

d. **Configuration applied in Control Center (CC):**  

-   Connector configuration is visible and in an Applied/Active or equivalent state.
-   Any connector-specific templates or parameters (e.g., sleep interval, regions, and namespaces) are correctly reflected in CC.

### Data Validation in HEAL UI {#data-validation-in-heal-ui}

The purpose of data validation is to ensure the connector is actually delivering usable data into HEAL.

Using the HEAL UI, including the Service Dependency Map (SDM) and component-level views:

**Checklist – Service &amp; Instance Data**

Services show KPIs and signals

For services associated with the connector, verify that:

-   Workload KPIs (e.g., throughput, response time, CPU usage) are visible.
-   Behavior KPIs (e.g., error rates, anomaly scores) are visible where applicable.
-   Active signals/events from the connector source are present on service or component timelines. 

Instance-level pages show metrics  

-   Navigate to instance / component-level views (e.g., a specific application instance, pod, or VM).
-   Confirm that metric graphs are populating and updating over time (not flat or empty). 

Log-based connectors show derived metrics (if applicable). 

For connectors that are based on logs or feed the log metric connector:  

-   Confirm that log-derived metrics appear in dashboards or component views.
-   Verify that log counts, error patterns, or custom KPIs based on logs are visible.

### Go-Live Decision {#go-live-decision}

Once all the above validation items are completed:

-   Document the results (including screenshots or log snippets where necessary).
-   Record any known limitations or deferred issues.
-   Obtain formal approval (as per the organization’s change process).
-   Mark the connector as “Production Ready” or equivalent status in the internal tracking system (e.g., change ticket, or deployment register). 

Only after this step should the connector be considered live and supported in the Production environment.  

## Operations &amp; Monitoring {#operations-monitoring}

### Daily / Routine Checks {#daily-routine-checks}

The SRE / Customer PD team should:

1\. Verify connector containers are UP and not restarting frequently.  
2\. Inspect logs for:

-   API authentication failures
-   Rate-limit or quota errors
-   DB connectivity issues

3\. Check HEAL UI for:

-   Data gaps in KPI charts
-   Abnormal drop in event volume from connector-driven services.

### Troubleshooting – Common Scenarios {#troubleshooting-common-scenarios}

> **Note:** Refer to Connector Troubleshooting section under HEAL Troubleshooting guide for details troubleshooting steps.

1\. No Data from Connector

-   Check network &amp; DNS reachability to external APIs
-   Confirm credentials / tokens are not expired (AWS keys, Azure app ID/key, Dynatrace token, SAP RFC user, K8s SA token).
-   Ensure worker chains are enabled in data adapter tables (see connector-specific SQL sections).

2\. Partial Data / Missing Specific KPIs

-   Verify that:
    -   Metrics are enabled in the source tool (CloudWatch namespace, Azure metrics, Prometheus scrape, SAP workload settings).
    -   KPIs exist and are mapped in CC.

3\. Connector Performance Issues

-   Increase sleep interval / reduce polling frequency.
-   Adjust the JVM heap (JAVA\_OPTS) to prevent OOM.
-   Distribute connectors across multiple hosts if monitoring very large landscapes.

4\. TLS / Certificate Errors

-   Re-run importCert.sh with correct certificates and aliases. 

Escalate complex issues to HEAL PD / Support (see Contact section).  

## Upgrade &amp; Rollback {#upgrade-rollback}

### Upgrade Procedure {#upgrade-procedure}

1\. Plan the upgrade in an approved maintenance window.  
2\. Backup:

-   Current adapter-conf.yaml
-   SQL/scripts &amp; DDL (for version comparison)

3\. Obtain new connector.tar.gz from HEAL.  
4\. Stop the existing connector container.  
5\. Deploy new version using the same procedure (Sections 9–10).  
6\. Run any DB migration SQL scripts shipped with the new connector (as in the updated Kubernetes connector guide).  
7\. Validate data ingestion and UI metrics.  

### Rollback Procedure {#rollback-procedure}

If issues are detected:

1\. Stop new connector container.  
2\. Restore the old ext-system-adapter\_&lt;tag&gt;.tar image and configuration.  
3\. Restart the container with the earlier tag.  
4\. Confirm data flow is restored. 

Time required is typically ~15 mins per connector, assuming no DB rollback.  

## Decommissioning {#decommissioning}

When a connector is no longer needed:

1\. Raise CR for **connector decommission**.  
2\. Stop and remove the connector container (Docker/Podman).  
3\. In CC:

-   Detach connector-specific mappings (components, services) if required.
-   Optionally mark services as retired.

4\. Optionally drop or archive the dataadapter\_&lt;connector&gt; schema (based on the retention policy).  
5\. Revoke API keys / tokens and clean up IAM roles / service accounts.
