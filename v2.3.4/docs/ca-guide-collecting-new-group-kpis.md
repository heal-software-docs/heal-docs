---
title: "Collecting New Group KPIs"
description: "Collect new group KPIs like NicCardUtilization for existing instances on Windows and AIX."
reading_time: 2
updated: "Aug 5, 2026"
updated_iso: "2026-08-05T13:06:12.715Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "caed5c5c-cc8f-4fdb-9f08-0bebbad5c04a"
---

The following section denotes collecting new group KPIs on Windows and AIX.

> **Note:**  
> The following sections apply to existing component instances only. Use Config Generator Tool for new instances.

## NicCardUtilization on Windows {#niccardutilization-on-windows}

Follow the below steps to collect the **NicCardUtilization** group KPI for existing component instances on Windows.

**1.** Execute the following command to fetch the KPI attribute for the **NicCardUtilization** group KPI.

```
Get-WmiObject Win32_PerfrawData_TCPIP_NetworkInterface | Select Name
```

**2.** Replace "\[" with "@@@" and "\]" with "###" characters in the KPI attribute fetched using step #1.

**For example:**

Say the KPI attribute fetched is Intel\[R\] PRO\_1000 MT Network Connection.

Change it to Intel@@@R### PRO\_1000 MT Network Connection.

**3.** Execute the following queries for the respective IDs:

i. ID 3167

```
INSERT INTO appsone.comp_instance_kpi_group_details values
('<autoIncrementnumber>','<kpiattributevalue>','1',utc_timestamp(),utc_timestamp(),7640123a-fbde-4fe5-9812-581cd1e3a9c1,
<comp_instance_id>,3167,60,28,0,NicCardUtilization,5,188);
```

ii. ID 3095

```
INSERT INTO appsone.comp_instance_kpi_group_details values
('<autoIncrementnumber>','<kpiattributevalue>','1',utc_timestamp(),utc_timestamp(),7640123a-fbde-4fe5-9812-581cd1e3a9c1,
<comp_instance_id>,3095,60,29,0,NicCardUtilization,5,188);
```

iii. ID 3155

```
INSERT INTO appsone.comp_instance_kpi_group_details values
('<autoIncrementnumber>','<kpiattributevalues>','1',utc_timestamp(),utc_timestamp(),7640123a-fbde-4fe5-9812-581cd1e3a9c1,
<comp_instance_id>,3155,60,26,0,NicCardUtilization,5,188);
```

iv. ID 3161

```
INSERT INTO appsone.comp_instance_kpi_group_details values
('<autoIncrementnumber>','<kpiattributevalue>','1',utc_timestamp(),utc_timestamp(),7640123a-fbde-4fe5-9812-581cd1e3a9c1,
<comp_instance_id>,3161,60,27,0,NicCardUtilization,5,188);
```

v. ID 3089

```
INSERT INTO appsone.comp_instance_kpi_group_details values
('<autoIncrementnumber>','<kpiattributevalue>','1',utc_timestamp(),utc_timestamp(),7640123a-fbde-4fe5-9812-581cd1e3a9c1,
<comp_instance_id>,3089,60,30,0,NicCardUtilization,5,188);
```

## NicCardUtilization on AIX {#niccardutilization-on-aix}

Follow the below steps to collect the NicCardUtilization group KPI for existing component instances on AIX.

**1.** Execute the following command to fetch the KPI attribute for the NicCardUtilization group KPI:

```
ifconfig -a
```

**2.** Execute the following queries:

i. ID 86

```
INSERT INTO appsone.comp_instance_kpi_group_details values
('<autoIncrementnumber>','<kpiattributevalue>','1',utc_timestamp(),utc_timestamp(),7640123a-fbde-4fe5-9812-581cd1e3a9c1,
<comp_instance_id>,86,120,27,0,NicCardUtilization,5,14);
```

ii. ID 87

```
INSERT INTO appsone.comp_instance_kpi_group_details values
('<autoIncrementnumber>','<kpiattributevalue>','1',utc_timestamp(),utc_timestamp(),7640123a-fbde-4fe5-9812-581cd1e3a9c1,
<comp_instance_id>,87,120,28,0,NicCardUtilization,5,14);
```

iii. ID 88

```
INSERT INTO appsone.comp_instance_kpi_group_details values
('<autoIncrementnumber>','<kpiattributevalue>','1',utc_timestamp(),utc_timestamp(),7640123a-fbde-4fe5-9812-581cd1e3a9c1,
<comp_instance_id>,88,120,29,0,NicCardUtilization,5,14);
```

iv. ID 89

```
INSERT INTO appsone.comp_instance_kpi_group_details values
('<autoIncrementnumber>','<kpiattributevalue>','1',utc_timestamp(),utc_timestamp(),7640123a-fbde-4fe5-9812-581cd1e3a9c1,
<comp_instance_id>,89,120,30,0,NicCardUtilization,5,14);
```

v. ID 85

```
INSERT INTO appsone.comp_instance_kpi_group_details values
('<autoIncrementnumber>','<kpiattributevalue>','1',utc_timestamp(),utc_timestamp(),7640123a-fbde-4fe5-9812-581cd1e3a9c1,
<comp_instance_id>,85,120,26,0,NicCardUtilization,5,14);
```

## Process Utilization on Windows {#process-utilization-on-windows}

Execute the following queries to collect process utilisation group KPIs for existing component instances on Windows.

Provide the name of the process for &lt;kpiattributevalue&gt;

i. Component instance ID 2907:

```
INSERT INTO appsone.comp_instance_kpi_group_details values
('<autoIncrementnumber>','<kpiattributevalue>','1',utc_timestamp(),utc_timestamp(),7640123a-fbde-4fe5- 9812-581cd1e3a9c1,
<comp_instance_id>,2907,60,34,0,ProcessUtilization,4,178);
```

ii. Component instance ID 2908:

```
INSERT INTO appsone.comp_instance_kpi_group_details values
('<autoIncrementnumber>','<kpiattributevalue>','1',utc_timestamp(),utc_timestamp(),7640123a-fbde-4fe5-9812-581cd1e3a9c1,
<comp_instance_id>,2908,60,35,0,ProcessUtilization,4,178);
```

iii. Component instance ID 2909:

```
INSERT INTO appsone.comp_instance_kpi_group_details values
('<autoIncrementnumber>','<kpiattributevalue>','1',utc_timestamp(),utc_timestamp(),7640123a-fbde-4fe5-9812-581cd1e3a9c1,
<comp_instance_id>,2909,60,36,0,ProcessUtilization,4,178);
```

iv. Component instance ID 2905:

```
INSERT INTO appsone.comp_instance_kpi_group_details values
('<autoIncrementnumber>','<kpiattributevalue>','1',utc_timestamp(),utc_timestamp(),7640123a-fbde-4fe5-9812-581cd1e3a9c1,
<comp_instance_id>,2905,60,32,0,ProcessUtilization,4,178);
```

v. Component instance ID 2906:

```
INSERT INTO appsone.comp_instance_kpi_group_details values
('<autoIncrementnumber>','<kpiattributevalue>','1',utc_timestamp(),utc_timestamp(),7640123a-fbde-4fe5-9812-581cd1e3a9c1,
<comp_instance_id>,2906,60,33,0,ProcessUtilization,4,178);
```

## Port Utilization on Windows {#port-utilization-on-windows}

Execute the following queries to collect Port Utilization group KPIs for existing component instances on Windows.

Provide the port number for **&lt;kpiattributevalue&gt;**:

-   ID: 3119

```
INSERT INTO appsone.comp_instance_kpi_group_details values
('<autoIncrementnumber>','<kpiattributevalue>','1',utc_timestamp(),utc_timestamp(),7640123a-fbde-4fe5-9812-581cd1e3a9c1,
<comp_instance_id>,3119,60,43,0,PortUtilization,1,189);
```

-   ID: 3125

```
INSERT INTO appsone.comp_instance_kpi_group_details values
('<autoIncrementnumber>','<kpiattributevalue>','1',utc_timestamp(),utc_timestamp(),7640123a-fbde-4fe5-9812-581cd1e3a9c1,
<comp_instance_id>,3125,60,45,0,PortUtilization,1,189);
```

-   ID: 3101

```
INSERT INTO appsone.comp_instance_kpi_group_details values
('<autoIncrementnumber>','<kpiattributevalue>','1',utc_timestamp(),utc_timestamp(),7640123a-fbde-4fe5-9812-581cd1e3a9c1,
<comp_instance_id>,3101,60,447,0,PortUtilization,1,189);
```

-   ID: 3131

```
INSERT INTO appsone.comp_instance_kpi_group_details values
('<autoIncrementnumber>','<kpiattributevalue>','1',utc_timestamp(),utc_timestamp(),7640123a-fbde-4fe5-9812-581cd1e3a9c1,
<comp_instance_id>,3131,60,349,0,PortUtilization,1,189);
```

-   ID: 3107

```
INSERT INTO appsone.comp_instance_kpi_group_details values
('<autoIncrementnumber>','<kpiattributevalue>','1',utc_timestamp(),utc_timestamp(),7640123a-fbde-4fe5-9812-581cd1e3a9c1,
<comp_instance_id>,3107,60,44,0,PortUtilization,1,189);
```

-   ID: 3113

```
INSERT INTO appsone.comp_instance_kpi_group_details values
('<autoIncrementnumber>','<kpiattributevalue>','1',utc_timestamp(),utc_timestamp(),7640123a-fbde-4fe5-9812-581cd1e3a9c1,
<comp_instance_id>,3113,60,46,0,PortUtilization,1,189);
```
