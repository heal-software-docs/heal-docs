---
title: "Getting ServiceNow Credentials"
description: "Create ServiceNow credentials via OAuth registry, orchestration, or password."
reading_time: 2
updated: "Dec 4, 2026"
updated_iso: "2026-12-04T08:04:47.210Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "e9a4ef62-e19f-467b-a81d-a6c95674cb67"
---

Credentials are used to obtain an access token from the ServiceNow authorization server. Login to your **ServiceNow** instance. Below are the choices for creating credentials.

1.  System OAuth-Application Registry.
2.  Orchestration Credentials.
3.  Username and Password.
    
    **System OAuth-Application Registry**
    
    Create an OAuth application endpoint for external client applications to access the ServiceNow instance, by the following steps:
    
4.  Navigate to **System OAuth &gt; Application Registry** and then click **New**.
    
    ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_e5bc732592_8ddcde6fdad4.png)
    
5.  On the interceptor page, click **Create an OAuth API endpoint for external clients**.
    
    ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_80c5f45733_85a3893b5270.png)
    
    Fill in the details below:
    
    -   **Name**: A unique name that identifies the application that you require OAuth access for.
        
    -   **Client ID**: \[Read-Only\] The auto-generated unique ID of the application. The instance uses the client ID when requesting an access token.
        
    -   **Client Secret**: The instance uses the client secret when requesting an access token. Leave this field blank to have the instance auto-generate a client secret.
        
        ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_f8527224a6_b5005b312e39.png)
        
6.  Click **Submit** to save the API Client ID and Client Secret.
    
    **Orchestration-Credentials**
    
    Create an Orchestration-Credentials to access the ServiceNow instance, by the following steps:
    
7.  Navigate to Orchestration-Credentials and then click New.
    
    ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_d596bed35e_d16ee801ed0c.png)
    
8.  On the interceptor page, choose the application you want to create.
    
    ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_07f4550691_ef3d2c029f79.png)
    
    **API Key Credentials**
    
    In the list of credential types,
    
    1.Select the API Key Credentials link. 2.Configure the Name and API Key for the Credential.
    
    ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_05a25cb5d7_c0df024d18e4.png)
    
    -   **Name**: The name of the Credential. Use a descriptive name that cslearly identifies the API.
        
    -   **API Key**: The access token or API key provided by the API. The value should match the documented value to pass to the Authorization header.
        
        **Basic Auth Credentials**
        
        In the list of credential types,
        
        1.Click the Basic Auth Credentials link. 2.Configure the Name, Username, and Password for the Credential.
        
        ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_ba8d910a26_c69651ddfae7.png)
        
    -   **Name**: The name of the Credential. Use a descriptive name that identifies the API.
        
    -   **User name:** The user name for the account to access the API.
        
    -   **Password**: The password for the account to access the API.
        
        **User Name and Password**
        
        Follow the steps below to create a dedicated integration user.
        
9.  Log in to your ServiceNow instance.
    
    In the ServiceNow application navigator, search **Organization-&gt;Users** and click **New** to create a new user account for HEAL.
    
    ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_16874f6ef2_02d1008027d2-r1.png)
    
10.  Enter the below details in the corresponding text boxes for the user (set any desired username and password).
     -   User ID,
         
     -   First name/Last name,
         
     -   Password and
         
     -   Email
         
         ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_2c4fa410db_e90cbf92b8cb.png)
         
11.  Under the **Roles** tab, click **Edit**.
     
     ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_1e7277340c_9dae4b81f990.png)
     
12.  Assign to the user the following role: **x\_appsy\_heal.utp\_integration**.
     
     Click Save to return to the User form.
     
     ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_ab80aa134c_7faded8fa895.png)
