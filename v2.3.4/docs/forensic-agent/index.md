---
title: "Forensic Agent"
description: "Collect diagnostic KPIs, run forensic scripts, and investigate errors."
heal_count: 7
---

The Forensic Agent is an important tool designed to investigate the HEAL data. The collected data is precise and ensures all the respective parameters are listed in the forensic report. Its capabilities include the retrieval of HEAL's critical information, metadata analysis, and the identification of artifacts essential for forensic examinations.

## Forensic Agent Architecture {#forensic-agent-architecture}

## <figure class="fd-image-figure my-4"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_mppbxt3i_rgz9apjxf.png" alt=""><figcaption class="fd-image-caption" data-qb-tmp-id="lt-732051" data-gramm="false">Forensic Agent Architecture</figcaption></figure> Prerequisites {#prerequisites}

This section provides the list of prerequisites required to execute forensic scripts on the **target server**.

### Linux/Unix {#linux-unix}

**1.** The **forensic\_lib.sh** file must be available in the below directory:

```bash
<working_dir>/lib
```

**2.** In each working directory, the user must have permission to create the files.

### Solaris {#solaris}

**1.** Ensure the **ifconfig** &amp; **perl** commands are enabled.

**2.** Ensure the **lsof** command is enabled.

### Windows {#windows}

**1.** The PowerShell version must be 2+. The user should have access to **Powershell.exe**.

**2.** **forensic\_lib.ps1** file must be available in the below directory:

```bash
<working_dir>/lib
```

## Configuration Modifications {#configuration-modifications}

### Linux/Unix {#linux-unix-2}

**1.** "FIELD\_SEPARATOR" and "CMD\_OP\_SEPARATOR" values need to be exported before executing the scripts.

***Example:***

```bash
export FIELD_SEPARATOR="#@#@#APPSONE_NEWLINE#@#@#"
export CMD_OP_SEPARATOR="#@#@#APPSONE_COMMAND_OUTPUT_SEPARATOR#@#@#"
```

**2.** Navigate to the ***&lt;working\_dir&gt;/config*** folder.

Edit the **forensic\_config.sh** file as follows:

| Attribute | Description |
| --- | --- |
| LOCAL\_JAVA\_HOME | Provide Java path. |
| PSTACK\_TIMEOUT | This is the time duration in seconds for which forensic script waits for pstack to complete the execution. If the pstack process doesn't complete the execution within this interval, the forensic script stops pstack. The default value is 30 seconds. |
| ORA\_DB\_TIMEOUT | This is the time duration in seconds for which the forensic script waits for a response from the Oracle DB. The default value is 30 seconds. |
| MSSQL\_DB\_TIMEOUT | This is the time duration in seconds for which the forensic script waits for a response from the MSSQL DB. The default value is 30 seconds. |
| HPC\_SQL\_ID\_COUNT | Provide the SQL IDs limit for DB hard passing. An SQL ID is a reference for the records you get from the DB. Details from DB are captured for these SQL IDs. The default value for this attribute is 5. |
| HPC\_TABLE\_STATS\_COUNT | For each SQL ID, records of table stats are received. Specify the HPC stats count in this attribute. |
| PHY\_READ\_SQL\_ID\_COUNT | Physical reads for reading the KPI categories. Provide the SQL IDs limit for physical reads. |
| PHY\_READ\_TABLE\_STATS\_COUNT | For each SQL ID, records of table stats are received. Specify the physical read stats count in this attribute. |

**3.** In the target server, the user must have the privilege to execute the following commands:

| OS | Utilities |
| --- | --- |
| AIX 7.1 | ps, proctree, procstack, truss, uptime, sar, vmstat, netstat, sqlcmd, java |
| Linux | ps, pstree, pstack, strace, uptime, sar, vmstat, netstat, sqlcmd, java |
| Solaris | ps, ptree, pstack, truss, uptime, sar, vmstat, netstat, sqlcmd, java |
| HP-UX | ps, pstree, pstack, tusc, uptime, sar, vmstat, netstat, sqlcmd, java |

### Windows {#windows-2}

**1.** **FIELD\_SEPARATOR** and **CMD\_OP\_SEPARATOR** values need to be exported before executing the scripts.

***For example:***

```bash
$ENV:FIELD_SEPARATOR="#@#@#APPSONE_NEWLINE#@#@#"
$ENV:CMD_OP_SEPARATOR="#@#@#APPSONE_COMMAND_OUTPUT_SEPARATOR#@#@#"
```

**2.** In Windows PowerShell, set **Set-ExecutionPolicy** to RemoteSigned or Unrestricted.

***Set-ExecutionPolicy RemoteSigned (or) Set-ExecutionPolicy Unrestricted***

**3.** The user must have the privilege to execute the following commands:

| KPI Category | Commands |
| --- | --- |
| CPU | Get-WmiObject win32\_perfFormatteddata\_perfproc\_Process |
| Memory | Get-WmiObject win32\_physicalmemory<br>Get-WmiObject win32\_perfFormatteddata\_perfproc\_Process |
| Disk | Get-WmiObject Win32\_PerfRawData\_PerfDisk\_PhysicalDisk |
| Network | NetStat |

Configure a Forensics Agent for the Account.


<nav class="heal-category-sections" aria-label="In this section" data-search-exclude><section class="heal-category-section"><div class="heal-category-section-title"><div class="heal-category-section-name">In this section</div><span>7 articles</span></div><div class="heal-category-links"><a href="../forensic-agent-kpi-details/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Forensic Agent KPI Details</span></a><a href="../forensics-scripts/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Forensics Scripts</span></a><a href="../forensic-scripts-usage/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Forensic Scripts Usage</span></a><a href="../forensic-agent-error-codes/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Forensic Agent Error Codes</span></a><a href="../remote-forensics/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Remote Forensics</span></a><a href="../weblogic-forensics/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>WebLogic Forensics</span></a><a href="../just-in-time-forensics/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Just-in-Time Forensics Installation &amp; Configuration</span></a></div></section></nav>
