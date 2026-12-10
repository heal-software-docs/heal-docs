---
title: "Log Alerting & Analysis"
description: "Configure error-pattern log alerts and analyze collected logs."
reading_time: 1
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:21.387Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Mahalya R","initials":"MR"}]
heal_id: "ef6bccc7-fb10-5015-a20f-9ba73b4e7030"
---

## Log-Based Alerting {#log-based-alerting}

HEAL monitors logs for specific pre-configured error patterns and generates alerts when matches are found:

1.  Define error patterns (e.g., `OutOfMemoryError`, `Connection refused`, custom regex patterns)
2.  HEAL scans incoming logs against these patterns in real-time
3.  When a match is found, an alert is generated and routed through the configured [alert channels](heal-apm-alert-management.md)

---

## Supported Log Sources {#supported-log-sources}

| Source Type | Examples | Collection Method |
| --- | --- | --- |
| **Application logs** | Tomcat catalina.out, Spring Boot logs, custom app logs | Filebeat / LFA |
| **System logs** | syslog, auth.log, messages | Filebeat / Rsyslog |
| **Web server logs** | Apache access/error logs, Nginx logs | Filebeat / LFA |
| **Container logs** | Kubernetes pod stdout/stderr | Fluentd |
| **Database logs** | Oracle alert log, MySQL error log | Filebeat / LFA |

---

## Viewing Logs {#viewing-logs}

### Grafana / OpenSearch Dashboards {#grafana-opensearch-dashboards}

For log search and visualization, use Grafana or OpenSearch Dashboards to:

-   Search logs by keyword, severity, source, or time range
-   Create dashboards with log volume trends and error breakdowns
-   Set up real-time log tailing for active troubleshooting

### HEAL UI {#heal-ui}

In the HEAL UI, log-derived metrics appear alongside other KPIs:

1.  Navigate to your **Application** &gt; **Service** &gt; **Instance**
2.  Log-based metrics are available in the Workload and Behaviour tabs
3.  Log alerts appear in the Signals &amp; Events view
