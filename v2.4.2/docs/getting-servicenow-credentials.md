---
title: "Getting ServiceNow Credentials"
description: "Create OAuth, orchestration, or password credentials in ServiceNow."
reading_time: 2
updated: "Dec 4, 2026"
updated_iso: "2026-12-04T07:07:06.757Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "a859b7e7-86f9-45f7-b72c-71880277da93"
---

Credentials are used to obtain an access token from the ServiceNow authorization server. Log in to your ServiceNow instance, and then create the credentials in one of the following ways:

-   System OAuth Application Registry
-   Orchestration Credentials
-   User Name and Password

## System OAuth Application Registry {#system-oauth-application-registry}

Create an OAuth application endpoint for external client applications to access the ServiceNow instance:

1.  Navigate to **System OAuth &gt; Application Registry**.
2.  Click **New**.
    
    ![Application Registries list opened from System OAuth > Application Registry, with New highlighted](https://docs.healsoftware.ai/v2.4.2/assets/media/id_e5bc732592_8ddcde6fdad4.png)
    
3.  On the interceptor page, click **Create an OAuth API endpoint for external clients**.
    
    ![OAuth application type page with Create an OAuth API endpoint for external clients highlighted](https://docs.healsoftware.ai/v2.4.2/assets/media/id_80c5f45733_85a3893b5270.png)
    
4.  Fill in the following details:
    
    -   **Name**: A unique name that identifies the application that you require OAuth access for.
    -   **Client ID**: Read-only. The auto-generated unique ID of the application. The instance uses the client ID when requesting an access token.
    -   **Client Secret**: The instance uses the client secret when requesting an access token. Leave this field blank to have the instance auto-generate a client secret.
    
    ![New OAuth application registry form with Name, Client ID and Client Secret highlighted](https://docs.healsoftware.ai/v2.4.2/assets/media/id_f8527224a6_b5005b312e39.png)
    
5.  Click **Submit** to save the API client ID and client secret.

## Orchestration Credentials {#orchestration-credentials}

Create Orchestration credentials to access the ServiceNow instance:

1.  Navigate to **Orchestration &gt; Credentials**.
2.  Click **New**.
    
    ![Credentials list opened from Orchestration - Credentials, with the New button highlighted](https://docs.healsoftware.ai/v2.4.2/assets/media/id_d596bed35e_d16ee801ed0c.png)
    
3.  On the interceptor page, choose the type of credential that you want to create.
    
    ![Credential type selection page with API Key Credentials and Basic Auth Credentials highlighted](https://docs.healsoftware.ai/v2.4.2/assets/media/id_07f4550691_ef3d2c029f79.png)
    

### API Key Credentials {#api-key-credentials}

1.  In the list of credential types, click the **API Key Credentials** link.
2.  Configure the **Name** and **API Key** for the credential.
    
    ![New API Key Credentials form with the Name and API Key fields highlighted](https://docs.healsoftware.ai/v2.4.2/assets/media/id_05a25cb5d7_c0df024d18e4.png)
    
    -   **Name**: The name of the credential. Use a descriptive name that clearly identifies the API.
    -   **API Key**: The access token or API key provided by the API. The value should match the documented value to pass to the Authorization header.

### Basic Auth Credentials {#basic-auth-credentials}

1.  In the list of credential types, click the **Basic Auth Credentials** link.
2.  Configure the **Name**, **User name** and **Password** for the credential.
    
    ![New Basic Auth Credentials form with Name, User name and Password highlighted](https://docs.healsoftware.ai/v2.4.2/assets/media/id_ba8d910a26_c69651ddfae7.png)
    
    -   **Name**: The name of the credential. Use a descriptive name that identifies the API.
    -   **User name**: The user name for the account to access the API.
    -   **Password**: The password for the account to access the API.

## User Name and Password {#user-name-and-password}

Follow these steps to create a dedicated integration user.

1.  Log in to your ServiceNow instance.
2.  In the ServiceNow application navigator, search for **Organization &gt; Users**.
3.  Click **New** to create a new user account for HEAL.
    
    ![ServiceNow Users list opened from Organization > Users, with the New button highlighted](https://docs.healsoftware.ai/v2.4.2/assets/media/id_16874f6ef2_02d1008027d2-r1.png)
    
4.  Enter the following details for the user in the corresponding text boxes. You can set any user name and password.
    
    -   **User ID**
    -   **First name**
    -   **Last name**
    -   **Password**
    -   **Email**
    
    ![New user form with User ID, First name, Last name, Password and Email highlighted](https://docs.healsoftware.ai/v2.4.2/assets/media/id_2c4fa410db_e90cbf92b8cb.png)
    
5.  On the **Roles** tab, click **Edit**.
    
    ![Saved user record with the Roles tab and its Edit button highlighted](https://docs.healsoftware.ai/v2.4.2/assets/media/id_1e7277340c_9dae4b81f990.png)
    
6.  Assign the `x_appsy_heal.utp_integration` role to the user.
7.  Click **Save** to return to the User form.
    
    ![Edit Members page with the x_appsy_heal.utp_integration role in the Roles List and Save highlighted](https://docs.healsoftware.ai/v2.4.2/assets/media/id_ab80aa134c_7faded8fa895.png)
