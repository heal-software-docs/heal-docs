---
title: "Azure Connector — Prerequisites"
description: "Create the Azure account, tenant, and resource group needed before connector setup."
reading_time: 2
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:22.354Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "130597eb-e356-414b-98d2-096e3df16c73"
---

Follow the below steps before setting up the Azure Connector:

1.  Create an Azure account, using the below link:
    
    ```
    https://azure.microsoft.com/en-in/free
    ```
    
    Azure internally creates an Active Directory while creating the account.
    
2.  Create an Azure tenant, using the below link:
    
    ```
    https://docs.microsoft.com/en-us/azure/active-
    directory/develop/quickstart-create-new-tenant#create-a-new-azure-
    ad-tenant
    ```
    
    This automatically creates a tenant\_id. A tenant is an account holder. Tenant performs operations like creation, deletion of VMs, etc.
    
3.  Create an Azure resource group by using the below link:
    
    ```
    https://docs.microsoft.com/en-us/azure/azure-resource-
    manager/management/manage-resource-groups-portal#create-resource-
    groups
    ```
    
4.  Create an Azure VM by using the below link:
    
    ```
    https://docs.microsoft.com/en-us/azure/virtual-machines/linux/quick-
    create-portal
    ```
    
5.  Create a new App Insight resource by using the below link:
    
    ```
    https://docs.microsoft.com/en-us/azure/azure-monitor/app/create-new-
    resource
    ```
    
    This generates the application ID automatically.
    
6.  Get the list of metrics by using the below link:
    
    ```
    https://docs.microsoft.com/en-us/azure/azure-monitor/app/standard-
    metrics
    ```
    
7.  Get the list of supported metrics by using the below link:
    
    ```
    https://docs.microsoft.com/en-us/azure/azure-
    monitor/essentials/metrics-supported
    ```
    
8.  Get application\_key and application\_id by using the below link:
    
    ```
    https://dev.applicationinsights.io/documentation/Authorization/API-
    key-and-App-ID
    ```
    
9.  Get the subscription\_id by using the below link:
    
    ```
    https://docs.microsoft.com/en-us/azure/media-services/latest/setup-
    azure-subscription-how-to?tabs=portal
    ```
    
10.  Get the client\_id and client\_secret keys by using the below link:
     
     ```
     https://portal.azure.com/#blade/Microsoft_AAD_RegisteredApps/Applica
     tionsListBlade
     ```
     
11.  Create an account using Control Center for a particular client or organization.
     
     Create applications, services, hosts, component instances, and agents for that account using Control Center.
     
12.  To enable Application Insights for a component, follow the steps below (optional):
     1.  Create an instance of Application Insights.
     2.  Deploy the Azure Monitor Application Insights Agent on Azure virtual machines and Azure virtual machine scale sets, by using the below link:
         
         Url
         
         ```
         https://docs.microsoft.com/en-us/azure/azure-monitor/app/azure-vm-
         vmss-apps?tabs=net
         ```
         
         In the case of standalone server applications, by using the below link:
         
         Url
         
         ```
         https://docs.microsoft.com/en-us/azure/azure-monitor/app/java-
         standalone-arguments
         ```
         
13.  To monitor custom metrics (if any) in addition to OOB metrics, create the metrics via the CC UI.
     
     To check the available metrics for HEAL, follow the steps below:
     
     1.  Login to Control Center (CC).
     2.  Navigate to Setup &gt; Topology &gt; Metrics. The list of all the metrics is displayed.
     3.  To filter Azure-specific metrics, click Filter, and on the Filters page, enter Azure App and Azure VM in the Component field.
         
         Then click Apply.
         
         The list of Azure metrics is displayed as shown below.
         
         ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_4dd99e96f7_65f112adcf82.png)
