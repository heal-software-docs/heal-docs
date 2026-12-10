---
title: "Configuration of SAP connector using Control Center"
description: "Deploy the SAP connector template from Setup > Connectors in Control Center."
reading_time: 3
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:23.651Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "753818ee-ee5c-4755-9cbb-f95a2350ed4e"
---

Follow the below steps to configure the HEAL SAP Connector using Control Center.

1.  Login to the **CC** application by entering the **Username** and **Password** you received in your email.

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_ad34e9ef11_7c31fcfbf7bc.png)

2.  After successful login, the below dashboard

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_6ebfcf5774_e7add5147eb3.png)

3.  Choose the **Account** **ID** from the drop-down menu and then navigate to **Setup** **&gt; Connectors**.

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_e38525a41a_0b7fa75f9271.png)

4.  The **Manage Connector** page displays detailed information on the connectors, such as Connector Name, Features Supported, and the Status of the connector, which indicates whether the connector is **Configured** or **Not Configured**.

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_112e8ea80d_dbcc4aaaeece.png)

5.  To configure the connector, click the kebab menu () in the **Actions** column of the respective connector, then click **Download** **Template** to download the UI

The **SAP-****Connector.xlsx** file is downloaded and saved in your computer folder.

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_2d26d69e05_93123f074a43.png)

6.  Open the SAP-Connector.xlsx file, and update the following details in the **Connector Settings**

The following tables are part of the **UI template** (SAP-Connector.xlsx).

### a) SAP Connection Details {#a-sap-connection-details}

| **Attribute** | **Description** |
| --- | --- |
| jco.client.group | SAP Application Host Name (Cluster Hostname). SAP can have multiple applications running. These applications can be on multiple hosts. Value for this log on group host, along with the system number. **Note**: Create a naming convention for this parameter, such as &lt;log group name&gt;&lt;system number&gt;.<br>For example: HEAL\_APP10 |
| jco.client.r3name | SAP System Identification (SID) of the SAP message server. |
| jco.client.mshost | Host name or IP address of SAP message server. |
| jco.client.msserv | Port number of the SAP message server. |
| jco.client.client | Client ID of the SAP server. SAP servers can have multiple clients. The connector extracts data for the specified client ID. If no ID is specified, the connector fetches data for all the clients. |
| jco.client.user | Username to connect to the Jco connector. |
| jco.client.passwd | Password to connect to the Jco connector. |
| jco.client.lang | User language for the SAP Jco connector. Data is available in this language. HEAL displays data in the UI in this language. |
| jco.destination.poolcapacity | JVM capacity size. Default heap memory for JVM. |
| jco.destination.peaklimit | Maximum connection limit for the Jco connector. |

### b) SAP Instance Details {#b-sap-instance-details}

| **Attribute** | **Description** |
| --- | --- |
| Name | Name of the SAP instance in the SAP server. |
| Heal Instance Name | Name of the SAP instance in HEAL. |
| File Name | Specify the file name containing the mappings between SAP instances and servers. |

### c) Mapping Between Heal Instance and SAP Instance {#c-mapping-between-heal-instance-and-sap-instance}

| **Attribute** | **Description** |
| --- | --- |
| SAP Instance Name | Name of the SAP instance in the SAP server. |
| Heal Agent Name | Agent ID mapped to the SAP instance in the HEAL server. |
| Heal Instance Name | Name of the SAP instance in HEAL. |

1.  **SAP Custom Metrics to HEAL Metrics Mapping Details:** Provide the mapping of SAP custom metrics to HEAL

Contact [ProductSupportTeam@healsoftware.ai](mailto:ProductSupportTeam@healsoftware.ai) if you need to monitor SAP custom metrics that are other than the OOB metrics listed in the ‘OOB Metrics’ tab.

7.  Once the template is filled, click the kebab menu () in the **Actions** column of the respective connector, then select **Upload** **Configuration** to upload the UI

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_3b64878741_49903a970ce8.png)

8.  On the **Upload** **SAP Connector Configuration** page, you can either **drag** **and drop** the template file or click **Browse** and then navigate to the local folder where you saved the template file. Then, after selecting the file, click Open to upload it.
9.  Once the template is successfully uploaded, the message **File** **uploaded successfully** appears, and the Status of the connector changes to **Configured**, as shown on the screen below.

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_975323093a_123133674dad.png)

10.  You can select **Download** **Configuration** **Details** to review your uploaded

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_a9a9febb83_3f2d9308ab62.png)

11.  The data collection process for the SAP connector has now started. You can observe the collected KPIs in the HEAL interface.
