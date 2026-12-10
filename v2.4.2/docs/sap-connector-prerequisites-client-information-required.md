---
title: "Client Information Required"
description: "Client Information Required in SAP Connector Prerequisites."
reading_time: 3
updated: "Aug 26, 2026"
updated_iso: "2026-08-26T11:10:02.618Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "bb12c8ed-4ca7-48a7-9963-36e7bbe3a678"
---

## Client Information Required {#client-information-required}

The following is the complete list of information that must be collected from the client before the adapter can be configured.

### SAP System Connection {#sap-system-connection}

| **Information Needed** | **Example** | **Notes** |
| --- | --- | --- |
| SAP System ID (SID) | DE1 | The SAP **r3name**; 3-character system identifier |
| SAP Client number | 800 | SAP logon client (Mandatory) |
| SAP Message Server hostname | sapsrv-01.example.local | Message server host for load-balanced logon |
| SAP Message Server port | 3611 | Typically 36NN, where NN = system number (e.g., 3600 for SYSN 00) |
| SAP System Number | 10 | 2-digit instance number (**sysnr**), e.g., 00, 10 |
| SAP Logon Group | HEAL\_APP10 | Logon group configured for monitoring the user |
| SAP RFC username | BASIS | User authorized to call RFC function modules |
| SAP RFC password | &lt;password&gt; | Will be Base64-encoded for config |
| SAP logon language | en | ISO language code |

**Connection method:** The adapter uses **message server logon** (group-based load balancing), not direct application server logon.

Provide **mshost**, **msserv**, **r3name**, and **group**. Not as **host** and **sysnr**.

### SAP Instance to Monitor {#sap-instance-to-monitor}

For every SAP instance (ECC, SolMAN, etc.) that should be monitored, the following information is required:

| **Information Needed** | **Example** | **Notes** |
| --- | --- | --- |
| Instance internal name | sapsrv-01 | Used as the **sap\_instance\_name:** typically **&lt;host&gt;\_&lt;SID&gt;\_&lt;SYS00&gt;** |
| Instance Heal name | SAP\_Node1 | How this instance appears in Heal (must match **heal\_name** and **a1\_logscan\_heal\_instance\_mapper**) |
| JCo destination file name | ABAP\_WITH\_POOL\_ECC | The **file\_name** used in the **sap\_connection** and **sap\_instance** tables |

### Heal Platform Registration {#heal-platform-registration}

| **Information Needed** | **Example** | **Notes** |
| --- | --- | --- |
| Heal agent UID | 69279e63-bc77-4ef7-8362-abd930099f0c | UUID from the Heal platform |
| Heal instance name / UUID | 16ea5052-847a-48c8-97da-f50b2d1ef5a1 | UUID of the Heal instance |
| Logscan instance name | SAP\_Node1 | Must match **sap\_instance.heal\_name** |

### SAP Authorization Requirements {#sap-authorization-requirements}

The RFC user (e.g., BASIS) must have authorizations to call the following function modules. Confirm with the customer’s BASIS team which modules are licensed and enabled on their system.

| **Function Module** | **Authorization Object** | **Notes** |
| --- | --- | --- |
| SWNC\_GET\_WORKLOAD\_SNAPSHOT | S\_RFC with FUNC=SWNC\_GET\_WORKLOAD\_SNAPSHOT | Core workload metrics |
| SWNC\_GET\_STATRECS\_FRAME | S\_RFC with FUNC=SWNC\_GET\_STATRECS\_FRAME | Transaction statistics |
| CNV\_MBT\_READ\_ST22\_DUMPS | S\_RFC, S\_DEVELOP, or Basis auth | ABAP dump count |
| /SDF/GPC\_GET\_TRFC\_ERRORS | S\_RFC | tRFC error count |
| /SDF/EWA\_GET\_UPDATE\_ERRORS | S\_RFC | Update error count |
| TRFC\_QOUT\_GET\_ERROR\_QUEUES | S\_RFC | qRFC outbound error queues |
| TRFC\_QIN\_GET\_ERROR\_QUEUES | S\_RFC | qRFC inbound error queues |
| TRFC\_QOUT\_GET\_CURRENT\_QUEUES | S\_RFC | qRFC outbound current queues |
| TRFC\_QIN\_GET\_CURRENT\_QUEUES | S\_RFC | qRFC inbound current queues |
| ENQUEUE\_READ | S\_RFC, S\_ENQ | Lock entry count |
| RFC\_READ\_TABLE | S\_RFC, S\_TABU\_DIS for TBTCO | Background job count |

The minimum requirements for basic monitoring are:

-   SWNC\_GET\_WORKLOAD\_SNAPSHOT,
-   SWNC\_GET\_STATRECS\_FRAME,
-   RFC\_READ\_TABLE.

Disable others in **sap\_instance\_functional\_module\_mapping** if not needed.

## Network Requirements {#network-requirements}

| **From** | **To** | **Port** | **Protocol** | **Purpose** |
| --- | --- | --- | --- | --- |
| Adapter host | SAP message server | 36NN (e.g., 3611) | TCP | Initial logon and dispatcher routing |
| Adapter host | SAP application servers | 33NN (e.g., 3310) | TCP | RFC calls after message server routing |
| Adapter host | MySQL host | 3306 | TCP | Reading adapter configuration |

> **Note:** Message server logon uses the message server port for initial contact, then RFC is routed to application server ports (33NN). Both must be open in firewalls.

## Platform Prerequisites {#platform-prerequisites}

### Java &amp; Libraries {#java-libraries}

| **Requirement** | **Value** |
| --- | --- |
| Java | Java 8 |
| SAP JCo JAR | sapjco3.jar (in sapadaptor/lib/) |
| SAP JCo native library | libsapjco3.so on LD\_LIBRARY\_PATH |
| Database | MySQL with SAP adapter tables populated |

```
# Required before starting the adapter:
export LD_LIBRARY_PATH=$LD_LIBRARY_PATH:/opt/heal/ext-system-adapter/sapadaptor/lib
```

### Required Files and Folders {#required-files-and-folders}

| **Path** | **Purpose** |
| --- | --- |
| /opt/heal/ext-system-adapter/sapadaptor/lib/sapjco3.jar | SAP JCo Java library |
| /opt/heal/ext-system-adapter/sapadaptor/lib/libsapjco3.so | SAP JCo native library |
| /opt/heal/ext-system-adapter/conf/ | Source .jcoDestination files |
| /opt/heal/ext-system-adapter/conf/enct/ | Temporary runtime copies used by JCo |
| /opt/heal/ext-system-adapter/conf/sapTaskType.properties | Optional task type labels for transaction step names |

### JCo Destination File {#jco-destination-file}

The adapter reads the source **.jcoDestination** file from **file-path**, decodes the **Base64** password, writes a temporary copy to **temp\_filePath**, uses that file for the SAP call, and deletes the temporary file afterward.  
Template (stored in **conf/** as **ABAP\_WITH\_POOL\_ECC.jcoDestination**):

```
jco.client.client=800
jco.client.user=YOUR_USER
jco.client.passwd=<password>
jco.client.lang=en
jco.client.mshost=YOUR_MESSAGE_SERVER
jco.client.r3name=YOUR_SID
jco.client.group=YOUR_LOGON_GROUP
jco.client.msserv=36NN
jco.client.sysnr=NN
jco.destination.pool_capacity=3
jco.destination.peak_limit=10
```

> **Note**: **jco.client.passwd** must be **Base64-encoded**. The adapter detects properties whose key contains \`**passwd**\` and decodes them at runtime.

## Adapter Framework Tables (from adapter.sql) {#adapter-framework-tables-from-adapter-sql}

Required by the framework are as follows:

| **Table** | **Purpose** |
| --- | --- |
| adapter\_chain\_config | Chain definitions (extractor class, sleep interval, thread pools) |
| adapter\_chain\_worker | Worker class registrations |
| adapter\_chain\_repository | MySQL connection pool config for repository beans |
| worker\_chain\_mapping | Worker-to-chain execution order |
| worker\_parameters | Runtime key-value parameters per worker |
| a1\_logscan\_heal\_instance\_mapper | Binds the adapter instance to the Heal agent/instance |
| a1\_adapter\_state | Internal state tracking |
| heal\_kpis | Maps internal KPI IDs to Heal platform KPI IDs |
| domain\_to\_heal\_kpi\_mappings | Domain-level mapping from sap\_kpis to heal\_kpis |

**heal\_kpis** and **domain\_to\_heal\_kpi\_mappings** are not mentioned in the previous documentation. They are required for KPI routing to the Heal platform.
