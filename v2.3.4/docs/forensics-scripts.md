---
title: "Forensics Scripts"
description: "Reference for the scripts bundled with the Forensic Agent and what each one does."
reading_time: 4
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:21.995Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "964070b2-1ba6-47e1-bd97-992f56ce03c6"
---

These scripts are included in **&lt;path&gt;/agents/ForensicAgent/agentIdentifier** folder.

| Script Name | Description |
| --- | --- |
| forensic\_config.sh | This includes configuration parameters needed for forensic scripts. |
| forensic\_db\_mapper.sh | This contains the mapping for group KPI with KPIs. |
| forensic\_lib.sh | This file contains common functions used in forensic scripts. |
| forensic\_template.sh | This is a common template file following which custom forensic scripts can be developed. |
| fetch\_cpu\_util.sh | This provides details on system uptime, CPU utilization, process tree, pstack, truss (tracing system calls and signals) and JVM arguments of the top and CPU-consuming process. This provides additional information related to the CPU. This script will fetch the list of all the CPU processes and defunct processes. You can enable or disable agent filtering. |
| fetch\_mem\_util.sh | This provides details on system uptime, memory utilization, process tree, pstack, truss (tracing system calls and signals) and JVM arguments of the top and memory-consuming process. This provides additional information related to memory. You can enable or disable agent filtering. |
| fetch\_disk\_io.sh | This contains information on Disk IO and performance (sar -d output) |
| fetch\_network\_util.sh | To report detailed statistics by protocol and state of the interfaces. |
| fetch\_netstat.sh | To get detail on KPIs: ESTABLISHED, CLOSE\_WAIT, SYN\_SENT, SYN\_RCVD, TIME\_WAIT, FIN\_WAIT |
| DBWrapper.sh | This captures details on the DB group KPIs: DBDiskIO, DBTablescans, DBLocks, DBSequence, DBExecutions, DBSessions, DBtablespace, DBCPU, DBQueryPerformance |
| fetch\_defunct\_Process.sh | This captures the list of Defunct Processes. |
| fetch\_user\_load\_ms.sh | This script executes the queries in MSSQL for DB sessions. |
| hard\_parse\_count.sh | Top Queries undergoing hard parse, table stats for all the tables for KPI Category: DBHardParsing |
| physical\_reads.sh | Top Queries by Physical reads, table stats for all the tables for the KPI category: DBPhysicalReads |
| check\_ora\_error.sh | This script captures the details of the ORA error from the DB alert log. |
| ThreadDump\_Jstack.sh | To generate the thread dump (this script accepts a process name as an input parameter and generates a thread dump using the **Jstack** command). |

<div class="heal-table-scroll"><table><thead><tr><th colspan="2" style="text-align:center"><strong>OOB Forensic Script</strong></th></tr><tr><th>Script Name</th><th>Description</th></tr></thead><tbody><tr><td>Total_Port_Access_Count.bat</td><td>This tracks the forensic details for the Access Count parameter (the total number of HTTP requests) from a particular server.</td></tr></tbody></table></div>

## Executing Forensics Scripts {#executing-forensics-scripts}

  

<div class="heal-table-scroll"><table border="1" cellpadding="6" cellspacing="0" style="width:1018.47px;font-size:14px;letter-spacing:-0.17px"><tbody><tr><th style="width:60px">Sl. No.</th><th style="width:103.132px">Category</th><th style="width:118.153px">Platform</th><th style="width:150.146px">Scripts</th><th style="width:192.146px">Command</th><th style="width:159.597px">Example</th><th style="width:162.556px">Default Value/ Remarks</th><th style="width:71.6181px">Timeout (sec)</th></tr><tr><td rowspan="2" style="width:127.17px">1</td><td rowspan="2" style="width:127.17px">CPU</td><td style="width:127.17px">Linux/Unix</td><td style="width:127.17px">fetch_cpu_util.sh</td><td style="width:127.17px"><code>./fetch_cpu_util.sh record_count=&lt;value&gt; trace_duration=&lt;value&gt; exclude_agents=&lt;value&gt;</code></td><td style="width:124.601px"><code>./fetch_cpu_util.sh record_count=10 trace_duration=5 exclude_agents=0</code></td><td style="width:124.583px">record_count = 10<br>trace_duration = 10<br>exclude_agents = 0</td><td style="width:124.601px">120</td></tr><tr><td style="width:127.17px">Windows</td><td style="width:127.17px">fetch_cpu_util.ps1</td><td style="width:127.17px"><code>./fetch_cpu_util.ps1 record_count=&lt;value&gt;</code></td><td style="width:127.17px"><code>1 record_count=15</code></td><td style="width:127.17px"></td><td style="width:71.6146px"></td></tr><tr><td rowspan="2" style="width:127.17px">2</td><td rowspan="2" style="width:127.17px">Memory</td><td style="width:127.17px">Linux/Unix</td><td style="width:127.17px">fetch_mem_util.sh</td><td style="width:127.17px"><code>./fetch_mem_util.sh record_count=&lt;value&gt; trace_duration=&lt;value&gt;</code></td><td style="width:124.601px"><code>./fetch_mem_util.sh record_count=10 trace_duration=5 exclude_agents=0</code></td><td style="width:124.583px">record_count = 10<br>trace_duration = 10<br>exclude_agents = 0</td><td style="width:124.601px">120</td></tr><tr><td style="width:127.17px">Windows</td><td style="width:127.17px">fetch_mem_util.ps1</td><td style="width:127.17px"><code>./fetch_mem_util.ps1 record_count=&lt;value&gt;</code></td><td style="width:127.17px"><code>./fetch_mem_util.ps1 record_count=15</code></td><td style="width:127.17px"></td><td style="width:71.6146px"></td></tr><tr><td rowspan="2" style="width:127.17px">3</td><td rowspan="2" style="width:127.17px">Disk</td><td style="width:127.17px">Linux/Unix</td><td style="width:127.17px">fetch_disk_io.sh</td><td style="width:127.17px"><code>./fetch_disk_io.sh interval=&lt;value&gt; sample=&lt;value&gt;</code></td><td style="width:124.601px"><code>./fetch_disk_io.sh interval=3 sample=3</code></td><td style="width:124.583px">interval=5,<br>sample=5</td><td style="width:124.601px">60</td></tr><tr><td style="width:127.17px">Windows</td><td style="width:127.17px">fetch_disk_io.ps1</td><td style="width:127.17px"><code>./fetch_disk_io.ps1</code></td><td style="width:127.17px"><code>./fetch_disk_io.ps1</code></td><td style="width:127.17px">-</td><td style="width:71.6146px"></td></tr><tr><td rowspan="2" style="width:127.17px">4</td><td rowspan="2" style="width:127.17px">Network</td><td style="width:127.17px">Linux/Unix</td><td style="width:127.17px">fetch_network_util.sh</td><td style="width:127.17px"><code>./fetch_network_util.sh interval=&lt;value&gt; sample=&lt;value&gt;</code></td><td style="width:124.601px"><code>./fetch_network_util.sh interval=3 sample=3</code></td><td style="width:124.583px">interval=5,<br>sample=5</td><td style="width:124.601px">60</td></tr><tr><td style="width:127.17px">Windows</td><td style="width:127.17px">fetch_network_util.ps1</td><td style="width:127.17px"><code>./fetch_network_util.ps1</code></td><td style="width:127.17px"><code>./fetch_network_util.ps1</code></td><td style="width:127.17px">-</td><td style="width:71.6146px"></td></tr><tr><td style="width:127.17px">5</td><td style="width:127.17px">Network (Time wait and Sync)</td><td style="width:127.17px">Linux/Unix</td><td style="width:127.17px">fetch_netstat.sh</td><td style="width:127.17px"><code>./fetch_netstat.sh</code></td><td style="width:124.601px"><code>./fetch_netstat.sh</code></td><td style="width:124.583px">-</td><td style="width:124.601px">-</td></tr><tr><td style="width:127.17px">6</td><td style="width:127.17px">DB KPIs (Oracle)</td><td style="width:127.17px">Linux/Unix</td><td style="width:127.17px">DBWrapper.sh</td><td style="width:127.17px"><code>./DBWrapper.sh kpi_category="&lt;value&gt;" db_user="&lt;value&gt;" passcode="&lt;value&gt;" ipaddr="&lt;value&gt;" connect_port="&lt;value&gt;" db_name="&lt;value&gt;"</code></td><td style="width:124.601px"><code>./DBWrapper.sh kpi_category="DBExecutions" db_user="c##scott" passcode="&lt;encrypted-password&gt;" ipaddr="192.0.2.73" connect_port="1521" db_name="orcl24"</code></td><td style="width:124.583px">Possible values for kpi_category:<br>DBDiskIO,<br>DBTablescans,<br>DBLocks,<br>DBSequence,<br>DBExecutions,<br>DBSessions,<br>DBtablespace,<br>DBCPU,<br>DBQueryPerformance</td><td style="width:124.601px">-</td></tr><tr><td style="width:127.17px">7</td><td style="width:127.17px">Process</td><td style="width:127.17px">Linux/Unix</td><td style="width:127.17px">fetch_defunct_Process.sh</td><td style="width:127.17px"><code>./fetch_defunct_Process.sh</code></td><td style="width:124.601px"><code>./fetch_defunct_Process.sh</code></td><td style="width:124.583px">-</td><td style="width:124.601px">-</td></tr><tr><td style="width:127.17px">8</td><td style="width:127.17px">DB KPIs (MSSQL)</td><td style="width:127.17px">Linux/Unix</td><td style="width:127.17px">fetch_user_load_ms.sh</td><td style="width:127.17px"><code>./fetch_user_load_ms.sh ms_login_id="&lt;value&gt;" ms_passcode="&lt;value&gt;" ms_ipaddr="&lt;value&gt;" ms_connect_port="&lt;value&gt;"</code></td><td style="width:124.601px"><code>./fetch_user_load_ms.sh ms_login_id="monitor" ms_passcode="&lt;encrypted-password&gt;" ms_ipaddr="192.0.2.74" ms_connect_port="1433"</code></td><td style="width:124.583px">KPIs:<br>MSSQLDBSessions</td><td style="width:124.601px">-</td></tr><tr><td style="width:127.17px">9</td><td style="width:127.17px">DBHardParsing</td><td style="width:127.17px">Linux/Unix</td><td style="width:127.17px">hard_parse_count.sh</td><td style="width:127.17px"><code>./hard_parse_count.sh db_user="&lt;value&gt;" passcode="&lt;value&gt;" ipaddr="&lt;value&gt;" connect_port="&lt;value&gt;" db_name="&lt;value&gt;"</code></td><td style="width:124.601px"><code>./hard_parse_count.sh db_user="c##scott" passcode="&lt;encrypted-password&gt;" ipaddr="192.0.2.73" connect_port="1521" db_name="orcl24"</code></td><td style="width:124.583px">-</td><td style="width:124.601px">-</td></tr><tr><td style="width:127.17px">10</td><td style="width:127.17px">DBPhysicalReads</td><td style="width:127.17px">Linux/Unix</td><td style="width:127.17px">physical_reads.sh</td><td style="width:127.17px"><code>./physical_reads.sh db_user="&lt;value&gt;" passcode="&lt;value&gt;" ipaddr="&lt;value&gt;" connect_port="&lt;value&gt;" db_name="&lt;value&gt;"</code></td><td style="width:124.601px"><code>./physical_reads.sh db_user="c##scott" passcode="&lt;encrypted-password&gt;" ipaddr="192.0.2.73" connect_port="1521" db_name="orcl24"</code></td><td style="width:124.583px">-</td><td style="width:124.601px">-</td></tr><tr><td style="width:127.17px">11</td><td style="width:127.17px">Error Logs (Ora_Error_Logs)</td><td style="width:127.17px">Linux/Unix</td><td style="width:127.17px">check_ora_error.sh</td><td style="width:127.17px"><code>./check_ora_error.sh log_file="&lt;log file name with path&gt;"</code></td><td style="width:124.601px"><code>./check_ora_error.sh log_file="/home/appsone/DB_AlertLog_UBPERET1_45/DB_AlertLog_UBPERET1_45_For.out"</code></td><td style="width:124.583px">-</td><td style="width:124.601px">-</td></tr><tr><td colspan="8" style="text-align:center;font-weight:bold;width:1017.36px">OOB Forensic Script</td></tr><tr><td style="width:127.17px">12</td><td style="width:127.17px">Network</td><td style="width:127.17px">Windows</td><td style="width:127.17px">Total_Port_Access_Count.bat</td><td style="width:127.17px"><code>./Total_Port_Access_Count.bat</code></td><td style="width:124.601px"><code>./Total_Port_Access_Count.bat</code></td><td style="width:124.583px">-</td><td style="width:124.601px">-</td></tr></tbody></table></div>

### For example: {#for-example}

**1\. AIX Platform**

**a. Success scenario**

Execute the below command:

```bash
./fetch_cpu_util.sh record_count=3 trace_duration=3
```

**Expected output:**

```bash
Name: uptime#@#@#APPSONE_NEWLINE#@#@#Description: Info on how long the system has been running#@#@#APPSONE_NEWLINE#@#@#Start Time:
07-24-2019, 12:33:39#@#@#APPSONE_NEWLINE#@#@#End Time: 07-24-2019, 12:33:39#@#@#APPSONE_NEWLINE#@#@#Execute Status:
Success#@#@#APPSONE_NEWLINE#@#@#ReturnCode: 0#@#@#APPSONE_NEWLINE#@#@#KeyValueOutput: #@#@#APPSONE_NEWLINE#@#@#Output:
Uptime of the system is:
139 days 13:06 hour
#@#@#APPSONE_COMMAND_OUTPUT_SEPARATOR#@#@#
Name: ps#@#@#APPSONE_NEWLINE#@#@#Description: Reports currently running processes with CPU utilization
info#@#@#APPSONE_NEWLINE#@#@#Start Time: 07-24-2019, 12:33:39#@#@#APPSONE_NEWLINE#@#@#End Time: 07-24-2019,
12:33:40#@#@#APPSONE_NEWLINE#@#@#Execute Status: Success#@#@#APPSONE_NEWLINE#@#@#ReturnCode:
0#@#@#APPSONE_NEWLINE#@#@#KeyValueOutput: #@#@#APPSONE_NEWLINE#@#@#Output:
USER PID CPU% CMD
support 12648668 19.4 15498:57
root 1048608 7.2 57647:12
root 983070 7.2 57714:34
#@#@#APPSONE_COMMAND_OUTPUT_SEPARATOR#@#@#
```

**b. Failure scenario**

Execute the below command:

```bash
./fetch_cpu_util.sh record_count=3
```

**Expected output:**

```bash
Name: ps#@#@#APPSONE_NEWLINE#@#@#Description: Reports currently running processes with CPU utilization
info#@#@#APPSONE_NEWLINE#@#@#Start Time: 07-24-2019, 14:47:07
#@#@#APPSONE_NEWLINE#@#@#End Time: 07-24-2019, 14:47:07#@#@#APPSONE_NEWLINE#@#@#Execute Status:
Failed#@#@#APPSONE_NEWLINE#@#@#ReturnCode: E5001
#@#@#APPSONE_NEWLINE#@#@#KeyValueOutput: #@#@#APPSONE_NEWLINE#@#@#Output:
Error: Invalid number of arguments received
#@#@#APPSONE_COMMAND_OUTPUT_SEPARATOR#@#@#
```

**2\. Windows Platform**

Execute the below command:

```bash
.\fetch_cpu_util.ps1 record_count=10
```

**Expected Output:**

```bash
Name: Get-WmiObject win32_perfFormatteddata_perfproc_Process#@#@#APPSONE_NEWLINE#@#@#Description: Reports TOP N CPU
Ulitization details#@#@#APPSONE_NEWLINE#@#@#Start Time: 07-12-2019, 10:55:38#@#@#APPSONE_NEWLINE#@#@#End Time: 07-12-2019, 1
0:55:38#@#@#APPSONE_NEWLINE#@#@#Execute Status: Success#@#@#APPSONE_NEWLINE#@#@#ReturnCode: 0#@#@#APPSONE_NEWLINE#@#@#Ke
yValueOutput: #@#@#APPSONE_NEWLINE#@#@#Output:
Name PercentProcessorTime
---- ---------------------
VirtualBox#9 18
VirtualBox 0
rdpclip#1 0
jusched#1 0
dwm#1 0
explorer#1 0  
VirtualBox#1 0
VirtualBox#2 0
LSCNotify#1 0
VBoxSVC 0
#@#@#APPSONE_COMMAND_OUTPUT_SEPARATOR#@#@#
```

**3\. DB Script (Oracle)**

**Platform:** Linux

Execute the below command:

```bash
./DBWrapper.sh kpi_category="DbExecutions" db_user="c##scott" passcode="<encrypted-password>"
ipaddr="192.0.2.73" connect_port="1521" db_name="orcl24"
```

**Expected output:**

```bash
Name: DbExecutions#@#@#APPSONE_NEWLINE#@#@#Description: Connect to Db to fetch details #@#@#APPSONE_NEWLINE#@#@#Start Time: 06-12-
2020, 13:50:44#@#@#APPSONE_NEWLINE#@#@#End Time: 06-12-2020, 13:50:53#@#@#APPSONE_NEWLINE#@#@#Execute Status:
Success#@#@#APPSONE_NEWLINE#@#@#ReturnCode: 0#@#@#APPSONE_NEWLINE#@#@#KeyValueOutput: #@#@#APPSONE_NEWLINE#@#@#Output:
DB records for KPI: CURRENT_OPEN_CURSORS
DB URL: {jdbc:oracle:thin:@192.0.2.73:1521:orcl24}
Connection successful.
SID, USER_NAME, PROGRAM, SQL_ID, SQL_TEXT, OPEN_CURSORS, RNK
123, SYS, ORACLE.EXE (MMON), 772s25v1y0x8k, select shared_pool_size_for_estimate s, shared_pool, 1, 1
123, SYS, ORACLE.EXE (MMON), cuuh20gd15bwf, table_1_ff_29b_0_0_0, 1, 2
123, SYS, ORACLE.EXE (MMON), fzrshwabvtwc0, select max(FA#) from SYS_FBA_FA, 1, 3
123, SYS, ORACLE.EXE (MMON), 4acd3t101zpr6, select tab.rowid, tab.msgid, tab.corrid, tab.priority, tab., 1, 4
123, SYS, ORACLE.EXE (MMON), 8p447s6p0rv6b, select java_pool_size_for_estimate s, java_pool_si, 1, 5
DB records for KPI: CURRENT_LOGONS
DB URL: {jdbc:oracle:thin:@192.0.2.73:1521:orcl24}
Connection successful.
Active User, Inactive User, Inactive_User>48h
40, 1, 1
```

**4\. DB Script (MSSQL)**

**Platform:** Linux

Execute the below command:

```bash
./fetch_user_load_ms.sh ms_login_id="monitor" ms_passcode="<password>" ms_ipaddr="192.0.2.74" ms_connect_port="1433"
```

**Expected output:**

```bash
Name: USER_LOAD_MSSQL#@#@#APPSONE_NEWLINE#@#@#Description: Connect to MSSQL to fetch User Load data #@#@#APPSONE_NEWLINE#@#@#Start
Time: 05-13-2020, 16:55:31#@#@#APPSONE_NEWLINE#@#@#End Time: 05-13-2020, 16:55:31#@#@#APPSONE_NEWLINE#@#@#Execute Status:
Success#@#@#APPSONE_NEWLINE#@#@#ReturnCode: 0#@#@#APPSONE_NEWLINE#@#@#KeyValueOutput: #@#@#APPSONE_NEWLINE#@#@#Output:
DB records for KPI: USER_LOAD_MSSQL
ACTIVE_Sessions=23
INACTIVE_Sessions=0
Max_processes=0
Max_sessions=23
(4 rows affected)
#@#@#APPSONE_COMMAND_OUTPUT_SEPARATOR#@#@#  Asasacsc
Sxax
```

**5\. CPU Script:**

Execute the below command:

```bash
./fetch_cpu_util.sh record_count=10 trace_duration=10 exclude_agents=0
```

**Expected output:**

```bash
Name: ps#@#@#APPSONE_NEWLINE#@#@#Description: Reports currently running processes with CPU utilization
info#@#@#APPSONE_NEWLINE#@#@#Start Time: 03-17-2021, 10:27:02#@#@#APPSONE_NEWLINE#@#@#End Time: 03-17-2021,
10:27:04#@#@#APPSONE_NEWLINE#@#@#Execute Status: Success#@#@#APPSONE_NEWLINE#@#@#ReturnCode:
0#@#@#APPSONE_NEWLINE#@#@#KeyValueOutput: #@#@#APPSONE_NEWLINE#@#@#Output:
CPU Utilization: 8.04%
Number of CPU cores: 2
Note: Total CPU Utilization depends on the number of CPU cores and can be > 100%
-----
USER PID CPU% CMD
root 7068 3.9 /usr/bin/kubelet
root 4963 0.7 /usr/bin/dockerd
root 16212 0.4 /usr/bin/weave-npc
root 16078 0.2 /usr/local/bin/kube-proxy
root 5184 0.1 docker-containerd
root 4617 0.1 /usr/bin/vmtoolsd
root 30690 0.1 sshd:
root 30649 0.1 sshd:
root 17033 0.1 /home/user/weaver
rpc 4646 0.0 /sbin/rpcbind
#@#@#APPSONE_COMMAND_OUTPUT_SEPARATOR#@#@#
```
