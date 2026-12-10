---
title: "Operating System (Host) Prerequisites"
description: "Prepare Linux and Unix hosts for KPI collection with SSH access and tools like iostat and sar."
reading_time: 3
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:23.665Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "0e18b1a9-0a89-453d-a991-0e08075a0605"
---

Before changing any of the target component’s configuration files, take a backup of the current configuration by copying the original configuration files into a separate location.

## Component Prerequisites {#component-prerequisites}

<div class="heal-table-scroll"><table style="border-collapse: collapse; width: 100%"><thead><tr><th style="border: 1px solid #ddd; padding: 8px; text-align: left">Component</th><th style="border: 1px solid #ddd; padding: 8px; text-align: left">Prerequisites</th></tr></thead><tbody><tr><td style="border: 1px solid #ddd; padding: 8px; vertical-align: top"><strong>Unix and Linux distributions</strong> (CentOS, Fedora, RHEL, AIX, Solaris, and HP-UX)</td><td style="border: 1px solid #ddd; padding: 8px"><ul><li>To enable KPI data collection on a Linux or a Unix host, a remote shell is utilized. Secure Shell (SSH) is the most used remote shell. It offers full access to the Linux shell, and it is generally considered secure. Ensure that SSH service is active on the host.</li><li>Ensure that <strong>iostat</strong>, <strong>sar</strong>, <strong>vmstat</strong>, and <strong>uptime</strong> utilities are installed. One way to get these utilities is to install the <strong>sysstat</strong> package.</li><li>Create a user account for HEAL and ensure that the user has access to <strong>iostat</strong>, <strong>sar</strong>, <strong>vmstat</strong>, and <strong>uptime</strong> commands.</li><li>Provide Execute permission to the user account for HEAL to fetch the load average details from the following path <code>/var/adm/utmpx</code>.</li></ul></td></tr><tr><td style="border: 1px solid #ddd; padding: 8px; vertical-align: top"><strong>AIX</strong></td><td style="border: 1px solid #ddd; padding: 8px">Ensure that the HEAL user has Execute permission on folder <code>/usr/lib/sa</code> and its contents. To check, run the command <code>sar -u 1</code> on the AIX computer. If this command results in an error, you need to grant Execute permissions as mentioned above.</td></tr><tr><td style="border: 1px solid #ddd; padding: 8px; vertical-align: top"><strong>Windows</strong></td><td style="border: 1px solid #ddd; padding: 8px">Ensure that the WMI Agent has been enabled. If the default WMI ports are used by other services, configure the WMI Agent to use other ports.<p>Ensure the following are satisfied:</p><ul><li>The target Windows host should have Domain access.</li><li>The target Windows host should be associated with a Domain user.</li><li>The Domain user should have privileges under the <strong>Performance Monitor users</strong> and <strong>Distributed COM Users</strong> with permissions for <strong>Execute Methods</strong>, <strong>Enable Account</strong>, <strong>Remote Enable</strong>, and <strong>Read Security</strong> privileges.</li></ul><p><strong>Note:</strong> To validate your configuration, execute the following query from another host. The query should return the Hostname of the Windows Host that is configured. The Windows Host should respond to a WMIC query call made remotely:</p><pre><code>wmic -U &lt;DOMAIN_NAME&gt;/&lt;Domain_USER_NAME&gt; %&lt;PASSWORD&gt; //&lt;IP_ADDRESS&gt; "Select Name from Win32_ComputerSystem"</code></pre></td></tr></tbody></table></div>

**IMPORTANT:** If you are running any antivirus or malware software on your system, whitelist the following agent services associated with HEAL. This will prevent these services from being incorrectly flagged or blocked by your security software.

Below is a list of the agent services that need to be whitelisted:

-   HEAL Auto discovery Agent
-   HEAL Supervisor Agent
-   HEAL Forensic Agent
-   HEAL Component Agent
-   HEAL Log Forwarder Agent
-   HEAL JIM Agent
-   HEAL PS Agent
-   HEAL Filebeat
-   HEAL Rsyslog

## Target Host Producer Script Prerequisites: OS Utilities {#target-host-producer-script-prerequisites-os-utilities}

The following OS utilities should be available for the non-root HEAL user on the target host for the producer scripts to work:

| Host OS | List of OS Utilities |
| --- | --- |
| **Linux** | `awk, bc, cat, cut, df, egrep, free, grep, ifconfig, iostat, lsblk, lsof, mount, ps, sar, sed, sort, tail, top, tr, uptime, vmstat, pstree, cat /proc/${1}/stack, wc, date` |
| **Solaris** | `awk, bc, df, egrep, iostat, ifconfig, mount, mpstat, nawk, pagesize, prtconf, prtdiag, ps, sar, sed, swap, uname, uptime, zpool, ptree, pstack, /usr/bin/truss, date, wc` |
| **HP-UX** | `awk, bc, df, egrep, free, ifconfig, getconf, iostat, machinfo, ps, sar, sed, swapinfo, tail, uptime, vmstat, netstat, uptime, vmstat, top, /usr/bin/ptree, /usr/ccs/bin/pstack, wc, date` |
| **AIX** | `awk, bc, df, egrep, iostat, ifconfig, lparstat, lsattr, lscfg, lsps, lssrc, mount, mpstat, netstat, ps, sar, sed, svmon, swap, tail, topasout, topasrec, uptime, proctree, procstack, /usr/bin/truss, date, wc` |
| **RHEL/CentOS** | `awk, bc, cat, cut, df, egrep, free, grep, ifconfig, iostat, lsblk, lsof, mount, ps, sar, sed, sort, tail, top, tr, uptime, vmstat, pstree, cat /proc/${1}/stack, wc, date` |
