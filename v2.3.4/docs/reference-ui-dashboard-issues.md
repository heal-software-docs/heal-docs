---
title: "UI & Dashboard Issues"
description: "Fix login failures and other problems with the HEAL UI, Control Center, and dashboards."
reading_time: 1
updated: "Dec 7, 2026"
updated_iso: "2026-12-07T12:17:38.229Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "9e069808-db03-4535-b41e-8f23a665af5d"
---

## UI &amp; Dashboard Issues {#ui-dashboard-issues}

Troubleshooting problems with the HEAL UI, Control Center, and dashboards.

---

## Control Center Login Fails {#control-center-login-fails}

**Symptom**: Cannot log in to the HEAL Control Center.

**Fix** — Retrieve credentials from Consul on the HEAL Primary Server:

```bash
consul kv get service/keycloak/username
consul kv get service/keycloak/password | base64 -d
```

---

## HEAL UI Not Loading {#heal-ui-not-loading}

**Symptom**: Browser shows blank page, timeout, or connection refused when accessing `https://<IP>:9998/heal-ui-service/`.

**Diagnosis**:

```bash
# Check if HAProxy is running
ssh root@<HEAL_PRIMARY_IP>
netstat -tunlp | grep 9998

# Check if UI service is running
nomad status heal-ui-service
```

**Common Causes**:

| Cause | Fix |
| --- | --- |
| HAProxy not running | Restart HAProxy service |
| UI microservice down | Restart via Nomad: `nomad stop heal-ui-service && nomad run <nomad-file>` |
| Browser certificate warning | Accept the self-signed certificate or add exception |

---

## Health Summary Shows Empty / No Data {#health-summary-shows-empty-no-data}

**Symptom**: HEAL UI loads but Health Summary grid is empty.

This is usually a **data collection issue**, not a UI issue. See [Data Collection Issues — No Data in HEAL UI](reference-data-collection-issues-data-collection-issues.md#no-data-in-heal-ui-at-all).

Other causes:

| Cause | Fix |
| --- | --- |
| Wrong time range selected | Adjust the time range selector in the UI to cover recent data |
| Wrong service/account selected | Verify you selected the correct account from the dropdown |
| Service not yet created | Create the service in Control Center → Setup → Topology |

---

## Jaeger UI Shows No Services {#jaeger-ui-shows-no-services}

**Symptom**: The Service dropdown in Jaeger at `http://<IP>:16686` is empty.

**Diagnosis**:

```bash
# Check if Jaeger is running
nomad status jaeger

# Check if OTEL Collector is running
nomad status otel-collector

# Check if traces are being received
curl -s http://<JAEGER_IP>:16686/api/services | python3 -m json.tool
```

**Common Causes**:

| Cause | Fix |
| --- | --- |
| Jaeger not running | Restart: `nomad stop jaeger && nomad run /opt/Heal/nomadFile/jaeger.nomad` |
| OTEL Collector not running | Restart: `nomad stop otel-collector && nomad run <nomad-file>` |
| No application traffic | Traces only appear when requests hit the application |

---

---
