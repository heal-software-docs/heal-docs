---
title: "Agent Installation Issues"
description: "Fix common platform and agent installation failures."
reading_time: 2
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T09:58:12.969Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "18658339-75dc-42c1-b5aa-c9bac9552490"
---

## Installation Issues {#installation-issues}

Common issues encountered during HEAL platform and agent installation.

---

## Agent Package Creation Fails {#agent-package-creation-fails}

**Symptom**: The agent installer package creation script fails or produces an incomplete package (missing files, zero-byte tarball, or the script exits with an error before finishing).

**Common Causes**:

| Cause | Fix |
| --- | --- |
| Missing build dependencies | Ensure required tools are present before running the script: `rpm -q tar gzip java`. Install any missing package (for example `yum install -y tar gzip`) and confirm Java 8+ with `java -version`. |
| Wrong build / working path | Run the package script from the agent build directory it expects, not from an arbitrary location. Verify the target output path exists and is writable: `ls -ld <build_dir>`. Correct any hard-coded path in `agent-details.json` before re-running. |
| Permission issues on the build directory | The script must run as a user that can read the source and write the output. Fix ownership: `chown -R heal:heal <build_dir>` and re-run as the `heal` user, not as `root`. |
| Incorrect `agent-details.json` configuration | Validate the JSON (`python -m json.tool agent-details.json`) and confirm the component name, version, and host details match the intended agent. A malformed or mismatched entry aborts package creation. |
| Incomplete tarball produced | Verify the package contents after build: `tar -tzf <package>.tar.gz | head`. A truncated archive usually means the script ran out of disk space (`df -h`) or was interrupted — free space and rebuild from a clean directory. |

**See also**: [Platform/server install failures (RPM, Percona, Consul)](heal-installation-issues/index.md).

---

## Agent Installation Fails on Target Server {#agent-installation-fails-on-target-server}

**Symptom**: The agent installer script fails during execution on the target server.

**Common Causes**:

| Cause | Fix |
| --- | --- |
| `heal` user doesn't exist | Create: `useradd -m heal && passwd heal` |
| `/home/heal` permissions wrong | Fix: `chown -R heal:heal /home/heal` |
| `heal` user in root group | Remove: `gpasswd -d heal root` |
| SELinux blocking | Check: `getenforce` — set to Permissive if needed |
| Port 9998 not reachable | Verify: `curl -skI https://heal-lb.example.com:9998/` |

---

## Java / Tomcat Setup Issues {#java-tomcat-setup-issues}

**Symptom**: Tomcat doesn't start or doesn't listen on the expected port.

**Common Causes**:

| Cause | Fix |
| --- | --- |
| Java not installed or wrong version | Verify: `java -version` — HEAL requires Java 8+ |
| Port 8084 already in use | Check: `netstat -tunlp | grep 8084` — kill conflicting process |
| JMX port 11001 conflict | Old Java process holding port — kill all Java processes and restart |
| JAVA\_HOME not set | Set in `~/.bashrc` or Tomcat's `setenv.sh` |

---

## /etc/hosts Missing HAProxy Entry {#etc-hosts-missing-haproxy-entry}

**Symptom**: Agents can't connect to the HEAL platform.

**Fix**:

```bash
# Add the HAProxy entry
echo "<HEAL_PRIMARY_IP> heal-lb.example.com" >> /etc/hosts

# Verify
ping -c 1 heal-lb.example.com
```

Next

-   [HEAL Installation Issues](heal-installation-issues/index.md) — platform and server install failures (RPM, Percona, Consul).
-   [Agent Issues](reference-agent-issues.md) — troubleshoot agents that install but won't connect or report.
-   [Troubleshooting Overview](reference-troubleshooting-overview.md) — the full HEAL troubleshooting map.
