---
title: "Configuring SAP Connector"
description: "Set up the SAP Connector's MySQL adapter database and certificate."
reading_time: 2
updated: "Oct 28, 2026"
updated_iso: "2026-10-28T10:42:42.533Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "d8cce7ff-e4a1-4bb7-baa2-d82f2b3f9a35"
---

Follow the steps below to configure the SAP Connector:

1\. MySQL Adapter Database Setup

Follow the steps below to set up the MySQL adapter database:

a. The SAP adapter uses the **dataadapter\_sap** database.

b. Execute on the MySQL server:

```
CREATE DATABASE dataadapter_sap;
CREATE USER IF NOT EXISTS 'appsone'@'%' IDENTIFIED WITH mysql_native_password BY 'password';
GRANT ALL PRIVILEGES ON dataadapter_sap.* TO 'appsone'@'%';
USE dataadapter_sap;
```

c. Then execute:

```
adapter.sql and sap-adapter-create.sql
```

2\. Navigate to the conf directory:

```
cd <SAP build>/conf/
```

3\. Import the HEAL certificate:

-   Generate the SSL certificate from the server using the following command.

```
echo -n | openssl s_client -connect '<SERVERIP>:<PORT>' | sed -ne '/-BEGIN CERTIFICATE-/,/-END CERTIFICATE-/p' > /tmp/<servicename>.crt
```

**&lt;SERVERIP&gt;:&lt;PORT&gt;:** Provide the IP address and port number of gRPC or HAPROXY.

-   Import the certificate into the Java cacerts keystore using the following command.

```
keytool -import -trustcacerts -keystore cacerts -storepass changeit -noprompt - alias <servicename> -file /tmp/<servicename>.crt
```

> **Note**:  
> This is needed to push KPI to HEAL over SSL

3\. Update the client values obtained in [Adapter Framework Tables (from adapter.sql)](sap-connector-prerequisites-client-information-required.md).

## Heal Instance Mapping {#heal-instance-mapping}

```
INSERT INTO a1_logscan_heal_instance_mapper VALUES
('SAP_Node1',
'69279e63-bc77-4ef7-8362-abd0930099fc',  -- Heal agent UUID
'16ea5052-847a-48c8-97da-f50b2d1ef5a1'); -- Heal instance UUID
```

The **logscan\_instance\_name** must match **sap\_instance.heal\_name**.

## Implementation Checklist {#implementation-checklist}

Before handing the adapter to operations, confirm the following:

-   **sap\_connection** contains one complete property set per **file\_name.**
-   **sap\_instance.file\_name** matches a valid connection **file\_name.**
-   Each required FM exists in the **functional\_module.**
-   Each FM is linked to the instance in **sap\_instance\_functional\_module\_mapping.**
-   Input, option, and field mappings exist for the enabled FMs.
-   KPI fields have **kpi = 1** in **sap\_field**.
-   Transaction fields have transaction = 1 in the **sap\_field.**
-   **sap\_kpis.kpi\_string** exactly matches the final extractor output key (case-sensitive).
-   Worker parameters include **file\_path** and **temp\_filePath.**
-   The transaction worker explicitly sets the **response** to the field used for transaction totals.
-   **libsapjco3.so** is on **LD\_LIBRARY\_PATH.**
-   **Network connectivity verified:** adapter host → SAP message server port → SAP app server RFC ports.
-   **a1\_logscan\_heal\_instance\_mapper** populated with correct Heal agent/instance UUIDs.The
-   The **heal\_kpis** and **domain\_to\_heal\_kpi\_mappings** tables are populated.
