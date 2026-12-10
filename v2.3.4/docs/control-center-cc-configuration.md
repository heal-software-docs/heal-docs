---
title: "Control Center CC Configuration"
description: "Configure the Azure Connector from the Control Center's Setup > Connectors page."
reading_time: 5
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:22.886Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "1263b24c-d543-47bb-900b-a85ee58866a4"
---

Follow the below steps to configure the HEAL Azure Connector using Control Center:

1.  Log in to the CC application by entering the Username and Password.
    
    ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_43e4b5260f_d3329307b08c.png)
    
2.  After successful login, the below dashboard is displayed.
    
    ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_654cf42abb_01f0c66d01e1.png)
    
3.  Choose the Account ID from the drop-down menu and then navigate to Setup &gt; Connectors.
    
    ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_3fd914e0e6_b2598c71cddf.png)
    
4.  The Manage Connector page displays detailed information on the connectors, such as Connector Name, Features Supported, and the Status of the connector, which indicates whether the connector is Configured or Not Configured.
    
    ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_a919bff680_a4d6b02247fb.png)
    
5.  To configure the connector, click the kebab menu ( ) in the Actions column of the respective connector, then click Download Template to download the UI template.
    
    ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_922e864501_3f9333c336b9.png)
    
    ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_66476f4144_5a9c3631561f.png)
    
    The Azure-Connector.xlsx file is downloaded and saved in your computer folder.
    
6.  Open the Azure-Connector.xlsx file, and update the following details in the Connector Settings tab.
    
    Refer to the following tables to update the UI template (Azure-Connector.xlsx).
    
    1.  Workers Parameters:

| DB Column | Description |
| --- | --- |
| AzureBaseURL | Application insights URL for Azure Application. |
| api-version | API Version mentioned in Azure (Put it in quotes). |
| AzureResourceBaseU RLPattern | Azure base URL according to resource monitored by Application Insights. |
| TokenExpiry | Token expiry time. |

1.  Azure Application Details (Components):

| DB Column | Description |
| --- | --- |
| Id | Unique identifier of a row in the table |
| Application Id | Azure App Insight Instance ID. Refer to Prerequisites. |
| Application Key | Azure App Insight Instance key. Refer to Prerequisites. |
| Application Instance Name | Mapping with Component KPIs Heal Identifier |
| Log Agent Identifier | Mapping with Transaction Logs with Heal Identifier |

1.  Azure KPI Details:
    
    Note: You need to fill this table if you wish to monitor any metrics other than the default HEAL metrics. If there are no new metrics to monitor, then do not update this table; leave it unchanged.
    
    To view the default/OOB metrics of HEAL, refer to the OOB Metrics tab of the UI template.
    

| DB Column | Description |
| --- | --- |
| Id | Unique identifier of a row in the table |
| Kpi Name | Name of a KPI |
| Kpi Domain | The domain of a KPI. Example: Azure. |
| Kpi Type | Core, LogAnalyzer, others |
| Kpi Aggregator | Value of a KPI post aggregation. Example: average(avg)/sum. In the case of the Network In Network Out metric, it is a sum of the values of a KPI per minute (a minute is a collection frequency. It can vary). |
| Heal Kpi Id | This contains a value from the kpi\_id column from the heal\_kpis table. |
| Kpi Name | Name of a KPI |
| Kpi Identifier | Unique identifier of a KPI |
| Is Group Kpi | This indicates whether a KPI belongs to a group KPI. (1: True, 0: False) |
| Group Name | If a KPI belongs to a group, this indicates the name of the group KPI; otherwise, put a space. |

Note: You can also retrieve the values for HEAL KPI Identifier and HEAL KPI Name from CC for custom metrics.

1.  Azure Token Details:

| DB Column | Description |
| --- | --- |
| Id | Unique identifier of a row in the table. |
| Tenant Id | Identifier of a tenant in which resource is created. Refer to Prerequisites. |
| Grant Type | This should be “client\_credentials.” |
| Client Id | App registration client id. Refer to Prerequisites. |
| Client Secret | App registration client secret. Refer to Prerequisites. |
| Resource Name | Resource from token needs to be generated. This should be “https://management.azure.com.” |

1.  Azure Resource Details (Hosts):

| DB Column | Description |
| --- | --- |
| Id | Unique identifier of a row in the table |
| Resource Name | Application Insights resource name or VM name in Azure portal. |
| Resource Group Name | Resource Group name under which application insights instance is created or VM resource group name in Azure portal. |
| Subscription ID | Subscription Id of the tenant. Refer to Prerequisites. |
| Token Id | This is a foreign key referring to the Id of the Azure Token Details table. |
| Heal Instance Identifier | This foreign key refers to Heal Instance Identifier of Mapping between Heal Instance and Azure Instance table. Map to Host Identifier. |

1.  Mapping Between Heal Instance and Azure Instance:

| DB Column | Description |
| --- | --- |
| Azure Instance Identifier | Unique identifier of an Azure instance. |
| Heal Agent Identifier | Log Agent Identifier created in HEAL SDM. |
| Heal Instance Identifier | Instance identifier created in HEAL SDM. (Component / Host) |

1.  If you want to make advance changes to the default settings, update the following details In the Advance Settings tab.
    
    Note: If no advanced settings are required, do not update the tables below; leave them unchanged.
    
    1.  Worker Parameters:

| DB Column | Description |
| --- | --- |
| Heal-Retry- Interval | If the connection to Azure cannot be established, the retry interval (in seconds) for establishing the connection should be increased. |
| Heal-Max- Retry- Attempts | The maximum number of attempts that should be made to connect to Azure. |
| Reload- Configuration | If you need to reload the configuration from the database. |
| KPI\_MAPPIN G\_BY\_IDENT IFIER | Always keep it TRUE. (Do not modify.) |

1.  Adapter Chain Config:

| DB Column | Description |
| --- | --- |
| Chain | Name of chains (KPI and transactions) |
| Sleep Interval | The sleep interval (in seconds) for each chain to function. |
| Pull Historical Data | Set the value as per your requirement. (0 = False, and 1 = True) |
| Historical Start Date | The start date from which you want to extract the historical data. |
| Historical End Date | The end date for which you want to extract the historical data. |
| Historical Interval | The Interval at which you want the data to be retrieved during the specified time frame (In Minutes). |
| Disable Chain | To disable the data collection of the respective chain. (0 = False, and 1 = True) |

1.  Once the template is filled, click the kebab menu ( ) in the Actions column of the respective connector, then click Upload Configuration to upload the UI template.
    
    ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_c3269ded34_af1f6c79e065.png)
    
    ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_0434948933_fe41cefa21e0.png)
    
2.  On the Upload Azure Connector Configuration page, you can either Drag and Drop the template file or click Browse and then navigate to the local folder where you saved the template file. Then, after selecting the file, click Open to upload it.
    
    ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_a747cc7286_8f331c07da7b.png)
    
3.  Once the template is successfully uploaded, the message “File uploaded successfully” appears, and the Status of Connector changes to Configured, as shown on the screen below.
    
    ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_3b81ce0635_08a9fb458a2e.png)
    
4.  You can select Download Configuration Details to review your uploaded configurations.
    
    ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_f1c95b4f2f_04e19ac8ffdf.png)
    
5.  The data collection process for the HEAL Azure connector has now started.
    
    You can monitor the collected KPIs in the HEAL interface.
