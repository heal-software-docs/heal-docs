---
title: "BMC — Whitelisting Applications, Services, and KPIs"
description: "Whitelist applications, services, and KPIs for BMC."
reading_time: 4
updated: "Dec 4, 2026"
updated_iso: "2026-12-04T07:07:06.568Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "a3b1d6e4-8adf-453e-a14a-018eb0cee948"
---

Whitelisting happens at three levels:

-   Application
-   Service
-   KPIs

## Whitelisting Applications {#whitelisting-applications}

To whitelist applications, do the following:

1.  To get the Keycloak authentication token, run the following command. Replace `<keycloak_ip>` and `<keycloak_port>` with the Keycloak IP address and port.
    
    ```bash
    export signature=`curl -s -k -X POST \
      -d "client_id=admin-cli" \
      -d "username=appsoneadmin" \
      -d "password=<password>" \
      -d "grant_type=password" \
      https://<keycloak_ip>:<keycloak_port>/auth/realms/master/protocol/openid-connect/token \
      | jq '.access_token' | cut -d '"' -f 2`
    ```
    
2.  To whitelist the applications, run the following command:
    
    ```bash
    curl -k -H "Content-Type: application/json" \
      -H "Authorization:$signature" \
      -X POST -d @application.json \
      https://<controlcenterip>:<controlcenterport>/heal-controlcenter/v2.0/api/accounts/<accountidentifier>/whitelist
    ```
    
    1.  Before you whitelist the applications, create a sample JSON file that contains the names of all applications that need to be whitelisted, and then specify the file path in the whitelist command. For example, the file `application.json` should be as follows:
        
        ```json
        [
          {
            "applicationName": "App-Service-02-DR",
            "applicationSuppressionInterval": 25
          },
          {
            "applicationName": "CBC-DC",
            "applicationSuppressionInterval": 25
          }
        ]
        ```
        
        <div class="admonition info"><p class="admonition-title">Note</p><p>To get the application names from Percona, go to the Percona database, select the <code>appsone</code> schema, and run the following query to get all the applications:</p><pre><code class="language-sql">Select * from controller where controller_type_id=191</code></pre></div>
        
3.  The URL contains the following values:
    -   `<controlcenterip>`: IP address or hostname of the server where HEAL is installed.
    -   `<controlcenterport>`: Port number of the server where HEAL is running.
    -   `<accountidentifier>`: Identifier of the account being monitored. The account identifier is available on the Manage Accounts screen of the HEAL Control Center UI.
4.  The result is stored in the Percona database. In the `controller` table, check the values of the following columns:
    -   `plugin_supr_interval`
    -   `plugin_whitelist_status`

## Whitelisting Services {#whitelisting-services}

To whitelist services, do the following:

1.  To get the Keycloak authentication token, run the following command. Replace `<keycloak_ip>` and `<keycloak_port>` with the Keycloak IP address and port.
    
    ```bash
    export signature=`curl -s -k -X POST \
      -d "client_id=admin-cli" \
      -d "username=appsoneadmin" \
      -d "password=<password>" \
      -d "grant_type=password" \
      https://<keycloak_ip>:<keycloak_port>/auth/realms/master/protocol/openid-connect/token \
      | jq '.access_token' | cut -d '"' -f 2`
    ```
    
2.  To whitelist the services, run the following command:
    
    ```bash
    curl -k -H "Content-Type: application/json" \
      -H "Authorization:$signature" \
      -X POST -d @service.json \
      https://<controlcenterip>:<controlcenterport>/heal-controlcenter/v2.0/api/accounts/<accountidentifier>/applications/<application-id>/whitelist
    ```
    
3.  Retrieve the application ID by running the following query:
    
    ```sql
    SELECT application_id
    FROM view_application_service_mapping
    WHERE application_name = '<Name_of_application>';
    ```
    
    1.  Before you whitelist the services, create a sample JSON file that contains the names of all services that need to be whitelisted, and then specify the file path in the whitelist command. For example, the file `service.json` should be as follows:
        
        ```json
        [
          {
            "serviceName": "Web-Service-02-DR",
            "serviceSuppressionInterval": 12
          },
          {
            "serviceName": "OnlineBanking-Service-DR",
            "serviceSuppressionInterval": 12
          }
        ]
        ```
        
        <div class="admonition info"><p class="admonition-title">Note</p><p>To get the service names from Percona, go to the Percona database, select the <code>appsone</code> schema, and run the following query to get all the services:</p><pre><code class="language-sql">Select * from controller where controller_type_id=192</code></pre><p>You can add multiple services that belong to the application.</p></div>
        
4.  The URL contains the following values:
    -   `<controlcenterip>`: IP address or hostname of the server where HEAL is installed.
    -   `<controlcenterport>`: Port number of the server where HEAL is running.
    -   `<accountidentifier>`: Identifier of the account being monitored. The account identifier is available on the Manage Accounts screen of the HEAL Control Center UI.

## Whitelisting KPIs {#whitelisting-kpis}

To whitelist KPIs, do the following:

1.  To get the Keycloak authentication token, run the following command. Replace `<keycloak_ip>` and `<keycloak_port>` with the Keycloak IP address and port.
    
    ```bash
    export signature=`curl -s -k -X POST \
      -d "client_id=admin-cli" \
      -d "username=appsoneadmin" \
      -d "password=<password>" \
      -d "grant_type=password" \
      https://<keycloak_ip>:<keycloak_port>/auth/realms/master/protocol/openid-connect/token \
      | jq '.access_token' | cut -d '"' -f 2`
    ```
    
2.  To whitelist the KPIs, run the following command:
    
    ```bash
    curl -k -H "Content-Type: application/json" \
      -H "Authorization:$signature" \
      -X POST -d @KPI.json \
      https://<controlcenterip>:<controlcenterport>/heal-controlcenter/v2.0/api/accounts/<accountidentifier>/applications/<application-id>/service/<service-id>/whitelist
    ```
    
3.  Retrieve the service ID by running the following query:
    
    ```sql
    SELECT service_id
    FROM view_application_service_mapping
    WHERE service_name = '<Name_of_service>';
    ```
    
    1.  Before you whitelist the KPIs, create a sample JSON file that contains the names of all KPIs that need to be whitelisted for the services and applications, and then specify the file path in the whitelist command. For example, the file `KPI.json` should be as follows:
        
        ```json
        [
          "Ping Status",
          "Established Status",
          "Listen Status",
          "Process Running"
        ]
        ```
        
        <div class="admonition info"><p class="admonition-title">Note</p><p>Run the following query to get all the KPIs:</p><pre><code class="language-sql">select * from mst_kpi_details</code></pre></div>
        
4.  The URL contains the following values:
    -   `<controlcenterip>`: IP address or hostname of the server where HEAL is installed.
    -   `<controlcenterport>`: Port number of the server where HEAL is running.
    -   `<accountidentifier>`: Identifier of the account being monitored. The account identifier is available on the Manage Accounts screen of the HEAL Control Center UI.
    -   `<service-id>`: Identifier assigned to a specific service within the application in the HEAL Control Center.

## Whitelisted Status {#whitelisted-status}

Run the following command to get the status of the whitelisted applications, services, and KPIs:

```bash
curl -k -H "Authorization:$signature" -X GET \
  https://<controlcenterip>:<controlcenterport>/heal-controlcenter/v2.0/api/accounts/<accountidentifier>/whitelist
```

Example input (request URL):

```text
http://192.0.2.2:8082/heal-controlcenter/v2.0/api/accounts/qa-d681ef13-d690-4917-9f3a-6c79b-1/whitelist
```

Example output (response):

```json
{
  "message": "SUCCESS",
  "responseStatus": "SUCCESS",
  "data": {
    "whitelistActive": true,
    "whiteList": [
      {
        "applicationName": "OnlineBanking-DR",
        "applicationSuppressionInterval": 0,
        "serviceWhitelist": [
          {
            "serviceName": "DB-Service-01-DR",
            "kpiWhitelist": [
              "CPU Util",
              "Memory Util",
              "Listen Status",
              "Established Status",
              "Ping Status"
            ],
            "serviceSuppressionInterval": 0
          }
        ]
      },
      {
        "applicationName": "Dot_Net",
        "applicationSuppressionInterval": 0,
        "serviceWhitelist": [
          {
            "serviceName": "DontNet-App-Service",
            "kpiWhitelist": [],
            "serviceSuppressionInterval": 5
          }
        ]
      }
    ]
  }
}
```
