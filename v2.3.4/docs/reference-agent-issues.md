---
title: "Agent Issues"
description: "Diagnose agent problems on target servers, including Supervisor connection failures."
reading_time: 2
updated: "Aug 6, 2026"
updated_iso: "2026-08-06T04:22:20.283Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "23eef241-1f32-4fe7-a503-1202eeccaac0"
---

## Agent Issues {#agent-issues}

Troubleshooting problems with HEAL agents running on target servers.

---

## Supervisor Not Connecting {#supervisor-not-connecting}

**Symptom**: `HttpsClient.log` shows connection errors or timeouts.

**Diagnosis**:

```bash
# Check if Supervisor is running
ps -ef | grep -i supervisor | grep -v grep

# Check connection logs
tail -20 /home/heal/Agent/Supervisor/supervisor/logs/HttpsClient.log
```

**Common Causes**:

| Cause | Fix |
| --- | --- |
| Supervisor process not running | Start: `/etc/init.d/supervisor start` |
| `/etc/hosts` missing HAProxy entry | Add: `echo "<HEAL_IP> heal-lb.example.com" >> /etc/hosts` |
| Firewall blocking port 9998 | Open: `firewall-cmd --add-port=9998/tcp --permanent && firewall-cmd --reload` |
| SSL certificate issue | Check: `curl -skI https://heal-lb.example.com:9998/` |

---

## Component Agent Not Sending Data {#component-agent-not-sending-data}

**Symptom**: `component-agent.log` doesn't show "Data send success" messages.

**Diagnosis**:

```bash
# Check if CA is running
ps -ef | grep component-agent | grep -v grep

# Check logs for errors
tail -50 /home/heal/Agent/ComponentAgent/ComponentAgent-2.1.2-1/logs/component-agent.log
```

**Common Causes**:

| Cause | Fix |
| --- | --- |
| CA process not running | Supervisor auto-restarts it every 10 min via selfheal |
| Network issue to HAProxy | Verify: `curl -skI https://heal-lb.example.com:9998/raw-kpi-data` |
| JMX port 11001 not reachable | Verify Tomcat started with JMX args: `ps -ef | grep jmxremote` |

---

## Monitor-JVM Not Injecting JMX/JIM Arguments {#monitor-jvm-not-injecting-jmx-jim-arguments}

**Symptom**: `ps -ef | grep tomcat` does NOT show `-javaagent` or `-Dcom.sun.management.jmxremote` flags.

**Diagnosis**:

```bash
# Check library status
/home/heal/Agent/utils/monitor-jvm/install_libhealagent_linux.sh -status

# Check preload
cat /etc/ld.so.preload

# Check configuration flags
grep -E "enableLibAgent|enableJMXArgs|enableJIMArgs" /home/heal/Agent/utils/monitor-jvm/config/heal.conf
```

**Fix**:

```bash
# All flags must be true
sed -i 's/enableLibAgent="false"/enableLibAgent="true"/' /home/heal/Agent/utils/monitor-jvm/config/heal.conf
sed -i 's/enableJMXArgs="false"/enableJMXArgs="true"/' /home/heal/Agent/utils/monitor-jvm/config/heal.conf
sed -i 's/enableJIMArgs="false"/enableJIMArgs="true"/' /home/heal/Agent/utils/monitor-jvm/config/heal.conf

# Restart Tomcat for changes to take effect
/opt/Components/Tomcat/apache-tomcat-8.5.27/bin/shutdown.sh
sleep 5
/opt/Components/Tomcat/apache-tomcat-8.5.27/bin/startup.sh

# Verify
sleep 8 && ps -ef | grep javaagent
```

---

## JIM Agent Not Producing Traces {#jim-agent-not-producing-traces}

**Symptom**: Jaeger UI shows no traces for your service.

**Diagnosis**:

```bash
# Check JIM is injected
ps -ef | grep javaagent.*heal-jim

# Check JIM config
cat /home/heal/Agent/JIMAgent/config/Apache_Tomcat_*_agent-cache.properties | grep otel.exporter.jaeger.endpoint

# Check JIM logs
tail -20 /home/heal/Agent/JIMAgent/logs/*.log
```

**Common Causes**:

| Cause | Fix |
| --- | --- |
| JIM not injected | Check Monitor-JVM configuration (see above) |
| Wrong OTEL Collector endpoint | Must point to `http://<OTEL_IP>:14250` |
| No application traffic | Generate: `curl http://<IP>:8084/petclinicoracledb/` |
| OTEL Collector not running | Check: `nomad status otel-collector` on HEAL server |

---

## Discovery Agent Not Finding Components {#discovery-agent-not-finding-components}

**Symptom**: Components not showing up in Control Center after agent installation.

**Diagnosis**:

```bash
# Check discovery agent logs
tail -30 /home/heal/Agent/DiscoveryAgent/logs/Process.log

# Check if discovery is scheduled
ls -la /home/heal/Agent/DiscoveryAgent/
```

Discovery runs every 5 minutes. Wait for at least one cycle after installation.

---

## Agent Shows "Stopped" in Control Center {#agent-shows-stopped-in-control-center}

**Symptom**: Control Center shows agent status as "Stopped" or "Down".

**Fix**:

```bash
# Restart Supervisor on the target server
/etc/init.d/supervisor restart

# Verify it's running and connecting
sleep 10
tail -5 /home/heal/Agent/Supervisor/supervisor/logs/HttpsClient.log
# Should show HTTP 200 responses
```
