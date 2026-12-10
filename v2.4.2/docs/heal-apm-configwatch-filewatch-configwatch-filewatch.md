---
title: "Configuration Watch Concepts"
description: "How ConfigWatch and FileWatch detect configuration drift that can impact application behavior."
reading_time: 3
updated: "Aug 26, 2026"
updated_iso: "2026-08-26T11:10:04.747Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "a821062d-5cf2-4d4e-b5ef-0f8514d3d1e2"
---

ConfigWatch and FileWatch help you detect **configuration drift** — changes to system configuration, application settings, or critical files that could impact application behavior.

---

## Why Configuration Watch Matters {#why-configuration-watch-matters}

In enterprise environments, applications depend on infrastructure components — network, OS, storage, databases, and application servers. Each has configurations that affect application behavior.

Changes to these configurations can cause unexpected issues:

-   An OS patch upgrade may slow an application without any code changes
-   A database parameter change might break a query
-   A modified firewall rule might block traffic
-   A changed mount permission might expose sensitive data

Configuration Watch monitors these configurations and detects drift — so you always know **what changed**, **when it changed**, and **what the value was before and after**.

HEAL takes a snapshot of the system state at the **configured snapshot interval**, compares it with the previous snapshot, and shows you exactly what drifted.

---

## Three Types of Configuration Watch {#three-types-of-configuration-watch}

| Type | What It Monitors | What It Detects | Use When |
| --- | --- | --- | --- |
| **Property Watch** | Key-value pairs inside `.prop`, `.conf`, `.sh`, `.xml` files | Property added, deleted, or modified — shows old and new values | You want to track *what changed inside a file* |
| **File Watch** | File existence and modification timestamps (checksum) | File added, changed, or deleted | You want to track *whether a file changed* (not what changed inside) |
| **Query Watch** | Configuration values stored in a database | Database config property added, deleted, or modified | Application config is stored in a database |

---

## Status Badges {#status-badges}

Every entry in Configuration Watch displays a status badge:

| Badge | Color | Meaning |
| --- | --- | --- |
| **Added** | Green | A new property or file has been detected. Appears on first collection or when a new property appears. |
| **Modified** | Yellow | The value of a property has been updated, or a file has been changed. For properties, HEAL shows both old and new values. |
| **Deleted / Not Collected** | Red | A property or file was deleted, or the Component Agent could not collect the value. Does not always mean deletion — it could also mean the agent had trouble reading it. |

---

## What Gets Monitored Automatically (No Setup Needed) {#what-gets-monitored-automatically-no-setup-needed}

The following data is collected **automatically** once the Component Agent is installed and the instance is mapped to a service:

### Host/VM Level {#host-vm-level}

| KPI | What It Collects | Example Values | Collected Every |
| --- | --- | --- | --: |
| System Properties (259) | CPU cores, RAM, Disk, OS version, Hostname | `2 cores`, `3791.14 MB`, `CentOS 7.x` | Configured snapshot interval |
| Mount Point (262) | All mounted filesystems and their sources | `/dev/sda1` mounted on `/boot` | Configured snapshot interval |
| Mount Permission (263) | Read/write permissions for each mount | `rw` (read-write), `ro` (read-only) | Configured snapshot interval |
| TLS Details (1669) | TLS-enabled and TLS-disabled ports | `TLS_ENABLED_PORTS: 443`, `TLS_DISABLED_PORTS: 8080` | Configured security-scan interval |

### Component Level {#component-level}

| KPI | What It Collects | Example Values | Collected Every |
| --- | --- | --- | --: |
| Key Value (264) | Key-value pairs from auto-discovered startup scripts — collected automatically; to track additional property files, add them via [ConfigWatch Configuration](administration-configwatch-configuration.md) | Properties from `catalina.sh` | Configured snapshot interval |
| Component Properties (1011) | Application version and build info | Tomcat 8.5.27, Java 1.8.0\_221 | Configured snapshot interval |

---

## What Requires Configuration {#what-requires-configuration}

The following KPI requires setup through the HEAL Control Center before it starts collecting data:

| KPI | What It Does | Setup Guide |
| --- | --- | --- |
| File Watch (265) | Monitors specific files for changes (checksums) | [FileWatch Configuration](administration-filewatch-configuration.md) |
