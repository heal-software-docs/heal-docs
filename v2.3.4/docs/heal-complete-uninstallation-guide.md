---
title: "HEAL Complete Uninstallation Guide"
description: "HEAL Complete Uninstallation Guide in Uninstallation Guide."
reading_time: 4
updated: "Aug 5, 2026"
updated_iso: "2026-08-05T09:42:27.679Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "339197a4-d32d-401a-8e3a-373e2ab1ee42"
---

## HEAL Complete Uninstallation Guide {#heal-complete-uninstallation-guide}

This guide provides the complete step-by-step procedure to uninstall the HEAL platform, all associated agents, and any prerequisites or integrations (JIM, EUM/DEM) from your server environment.

<div class="admonition warning"><p class="admonition-title"><strong>Before You Begin</strong></p><ul><li>Take <strong>backups</strong> of any configuration files before proceeding.</li><li>Ensure all stakeholders are informed before uninstalling from production environments.</li><li>Run uninstallation scripts as the <strong>root</strong> user.</li><li>Coordinate with the application team to schedule a maintenance window if applications need to be restarted.</li></ul></div>

**Conventions used in this document:**

| Placeholder | Description | Example |
| --- | --- | --- |
| `<HEAL_PRIMARY_IP>` | IP of the HEAL primary/HAProxy server | `192.0.2.69` |
| `<HEAL_REMOTE_IPs>` | IPs of additional HEAL nodes (space-separated) | `192.0.2.95 192.0.2.70` |
| `<TARGET_IP>` | IP of the target server where agents are installed | `192.0.2.102` |
| `<OPENSEARCH_IP>` | IP of the server running OpenSearch | `192.0.2.70` |
| `<HEAL_INSTALL_DIR>` | HEAL platform installation directory | `/root/HEAL_2.3.3/` |
| `<HEAL_HOME>` | HEAL runtime directory | `/opt/Heal` |
| `<AGENT_HOME>` | Agent installation home directory on the target | `/home/heal/Agent/` |
| `<APP_HOME>` | Application installation directory on the target | `/opt/app/tomcat/` |

---

## HEAL Platform Uninstallation {#heal-platform-uninstallation}

This procedure removes the HEAL platform (Nomad jobs, Docker containers, Consul data) from the server nodes. For the full install/uninstall reference, see the [Platform Installation &amp; Uninstallation](heal-complete-uninstallation-guide.md) guide.

### Prerequisites {#prerequisites}

-   Root user access on all HEAL server nodes.
-   HEAL installation directory path and installer build path.
-   For multi-node setups: SSH connectivity from the primary node to all remote nodes.

### Uninstallation Steps {#uninstallation-steps}

**Step 1 — Locate the uninstaller script** in the HEAL installation directory:

```bash
cd <HEAL_INSTALL_DIR>
ls -l appsoneUninstaller.sh
```

**Step 2 — Execute the uninstaller script:**

**Syntax:**

```bash
./appsoneUninstaller.sh <Installation_Dir> <Remote_IPs> <Installer_Build_Path> <Nomad_Port(optional)>
```

#### Multi-Node Setup {#multi-node-setup}

```bash
# Basic (default Nomad port)
./appsoneUninstaller.sh '<HEAL_HOME>' '<HEAL_REMOTE_IPs>' '<Installer_Build_Path>'

# With custom Nomad port
./appsoneUninstaller.sh '<HEAL_HOME>' '<HEAL_REMOTE_IPs>' '<Installer_Build_Path>' 4641
```

**Example:**

```bash
./appsoneUninstaller.sh '/opt/Heal' '192.0.2.95 192.0.2.70' '/root/HEAL_2.3.3'
```

#### Single-Node Setup {#single-node-setup}

A single-node setup has no remote nodes, so the `<Remote_IPs>` argument is passed as an empty string while keeping the documented positional order (`<Installation_Dir> <Remote_IPs> <Installer_Build_Path>`):

```bash
# Basic (default Nomad port)
./appsoneUninstaller.sh '<HEAL_HOME>' '' '<Installer_Build_Path>'

# With custom Nomad port
./appsoneUninstaller.sh '<HEAL_HOME>' '' '<Installer_Build_Path>' 4641
```

**Example:**

```bash
./appsoneUninstaller.sh '/opt/Heal' '' '/root/HEAL_2.3.3'
```

**Step 3 — Verify uninstallation** by checking that all HEAL containers and Nomad jobs are stopped:

```bash
# Set Nomad TLS environment (if applicable)
export NOMAD_ADDR=https://localhost:4646
export NOMAD_CACERT=/etc/nomad.d/nomad-ca.pem
export NOMAD_CLIENT_CERT=/etc/nomad.d/server.pem
export NOMAD_CLIENT_KEY=/etc/nomad.d/server-key.pem

# Check for running Nomad jobs
nomad job status

# Check for running Docker containers
docker ps

# Check for HEAL-related processes
ps -ef | grep -i heal
ps -ef | grep -i nomad
ps -ef | grep -i consul
```

**Step 4 — Remove the HEAL directories** (after confirming uninstallation is complete):

```bash
rm -rf <HEAL_HOME>              # e.g., /opt/Heal
rm -rf <HEAL_INSTALL_DIR>       # e.g., /root/HEAL_2.3.3/
```

**Step 5 — Clean up Nomad and Consul data** (if no longer needed):

```bash
rm -rf /opt/nomad/
rm -rf /opt/consul/
```

<div class="admonition note"><p class="admonition-title"><strong>Note</strong></p><p>Repeat verification on <strong>all nodes</strong> in a multi-node setup.</p></div>

---

## Agent Uninstallation — Linux {#agent-uninstallation-linux}

Perform these steps on **each target server** where HEAL agents are installed.

The default agent home directory is typically `<AGENT_HOME>` (e.g., `/home/heal/Agent/`). Replace `<AGENT_HOME>` with the actual path used in your environment.

### Component Agent {#component-agent}

For a detailed, Component-Agent-specific walkthrough, see [Uninstalling the Component Agent](ca-guide-uninstalling-component-agent.md).

```bash
# Navigate to the Component Agent selfheal directory
cd <AGENT_HOME>/ComponentAgent/*/selfheal

# Stop the agent
./stop.sh

# Verify the agent has stopped
ps -ef | grep -i component

# If still running, kill the process
kill -9 <PID>

# Remove the Component Agent directory
cd <AGENT_HOME>
rm -rf ComponentAgent*
```

### Log Forwarder Agent (LFA) {#log-forwarder-agent-lfa}

```bash
# Navigate to the Log Forwarder selfheal directory
cd <AGENT_HOME>/LogForwarder*/selfheal

# Stop the agent
./stop.sh

# Verify the agent has stopped
ps -ef | grep -i LogForwarder

# If still running, kill the process
kill -9 <PID>

# Remove the Log Forwarder directory
cd <AGENT_HOME>
rm -rf LogForwarder*
```

### Forensic Agent {#forensic-agent}

The Forensic Agent is controlled by the Supervisor Agent. Stop the Supervisor first (see Supervisor Agent below), then remove:

```bash
cd <AGENT_HOME>
rm -rf ForensicAgent*
```

### JIM Agent {#jim-agent}

```bash
cd <AGENT_HOME>
rm -rf JIMAgent*
```

<div class="admonition warning"><p class="admonition-title"><strong>Important</strong></p><p>JIM argument removal from the JVM is covered separately in <strong>Section 4 — JIM Prerequisites &amp; Arguments Removal</strong>.</p></div>

### Supervisor Agent {#supervisor-agent}

```bash
# Navigate to the Supervisor directory
cd <AGENT_HOME>/Supervisor*/

# Stop the Supervisor
./supervisor.sh stop

# Verify the Supervisor has stopped
ps -ef | grep -i [Ss]upervisor

# If still running, kill the process
kill -9 <PID>

# Remove the Supervisor directory
cd <AGENT_HOME>
rm -rf Supervisor*
```

### Discovery Agent {#discovery-agent}

```bash
cd <AGENT_HOME>/DiscoveryAgent*/selfheal

# Stop the agent
./stop.sh

# Verify
ps -ef | grep -i [Dd]iscovery

# If still running
kill -9 <PID>

# Remove
cd <AGENT_HOME>
rm -rf DiscoveryAgent*
```

### PS Agent {#ps-agent}

```bash
cd <AGENT_HOME>/PSAgent*/selfheal

# Stop the agent
./stop.sh

# Verify
ps -ef | grep -i [Pp]sagent

# If still running
kill -9 <PID>

# Remove
cd <AGENT_HOME>
rm -rf PSAgent*
```

### Remove Agent Home Directory {#remove-agent-home-directory}

After all agents have been stopped and removed:

```bash
# Remove the entire agent home directory
rm -rf <AGENT_HOME>

# Remove the agent installer directory (if present)
rm -rf <Agent_Installer_Path>    # e.g., /opt/AgentsInstaller/
```

### Remove the HEAL User {#remove-the-heal-user}

```bash
# Verify no HEAL processes are running under the heal user
ps -u heal

# Remove the heal user and their home directory
userdel -r heal

# Remove the heal group (if it still exists)
groupdel heal
```

<div class="admonition warning"><p class="admonition-title"><strong>Warning</strong></p><p>Only remove the <code>heal</code> user if no other services depend on it. Confirm with the application team before proceeding.</p></div>

---
